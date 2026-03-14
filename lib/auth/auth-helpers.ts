/**
 * Authentication Helpers
 *
 * Helper functions for authentication operations
 */

import { cookies } from 'next/headers';
import { db, profiles } from '@/lib/db/drizzle';
import { eq } from 'drizzle-orm';
import crypto from 'crypto';

export interface AuthUser {
  id: string;
  email: string;
  phone?: string;
  name: string;
  avatar?: string;
  role: 'customer' | 'admin' | 'superadmin';
  isEmailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthSession {
  user: AuthUser;
  token: string;
  expiresAt: Date;
}

/**
 * Hash password using SHA-256 with salt
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.createHash('sha256').update(salt + password).digest('hex');
  return `${salt}:${hash}`;
}

/**
 * Verify password against stored hash
 */
export async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
  const [salt, hash] = storedHash.split(':');
  if (!salt || !hash) return false;
  const computed = crypto.createHash('sha256').update(salt + password).digest('hex');
  return computed === hash;
}

/**
 * Generate session token
 */
export function generateSessionToken(): string {
  return crypto.randomUUID();
}

/**
 * Generate email verification token
 */
export function generateVerificationToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

/**
 * Set session cookie
 */
export async function setSessionCookie(session: AuthSession) {
  const cookieStore = await cookies();
  const cookieValue = JSON.stringify({
    userId: session.user.id,
    token: session.token,
    expiresAt: session.expiresAt.toISOString(),
  });

  cookieStore.set('session', cookieValue, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  });
}

/**
 * Clear session cookie
 */
export async function clearSessionCookie() {
  const cookieStore = await cookies();

  // Set session cookie to expired date to effectively clear it
  const expiredDate = new Date(Date.now() - 86400000); // 24 hours ago

  cookieStore.set('session', JSON.stringify({
    userId: '',
    token: '',
    expiresAt: expiredDate.toISOString(),
  }), {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 1, // 1 second to immediately expire
    path: '/',
  });
}

/**
 * Get current session from cookie
 */
export async function getSession(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get('session');

  if (!sessionCookie) {
    return null;
  }

  try {
    const sessionData = JSON.parse(sessionCookie.value);
    const expiresAt = new Date(sessionData.expiresAt);

    if (expiresAt < new Date()) {
      await clearSessionCookie();
      return null;
    }

    // Get user from database
    const users = await db
      .select()
      .from(profiles)
      .where(eq(profiles.id, sessionData.userId))
      .limit(1);

    if (users.length === 0) {
      await clearSessionCookie();
      return null;
    }

    const user = users[0];

    return {
      id: user.id,
      email: user.email,
      phone: user.phone ?? undefined,
      name: user.name,
      avatar: user.avatar ?? undefined,
      role: user.role,
      isEmailVerified: user.isEmailVerified,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  } catch {
    await clearSessionCookie();
    return null;
  }
}

/**
 * Check if user is authenticated
 */
export async function isAuthenticated(): Promise<boolean> {
  const session = await getSession();
  return session !== null;
}

/**
 * Check if user has admin role
 */
export async function isAdmin(): Promise<boolean> {
  const session = await getSession();
  return session?.role === 'admin' || session?.role === 'superadmin';
}

/**
 * Require authentication - returns user or throws error
 */
export async function requireAuth(): Promise<AuthUser> {
  const session = await getSession();
  if (!session) {
    throw new Error('Unauthorized');
  }
  return session;
}

/**
 * Require admin role - returns user or throws error
 */
export async function requireAdmin(): Promise<AuthUser> {
  const session = await getSession();
  if (!session || (session.role !== 'admin' && session.role !== 'superadmin')) {
    throw new Error('Forbidden');
  }
  return session;
}

/**
 * Get current user from session
 */
export async function getCurrentAuthUser() {
  return await getSession();
}

/**
 * Sign in with email and password
 */
export async function signInEmailPassword(email: string, password: string) {
  try {
    const users = await db
      .select()
      .from(profiles)
      .where(eq(profiles.email, email))
      .limit(1);

    if (users.length === 0) {
      return { success: false, error: 'Invalid credentials' };
    }

    const user = users[0];

    // Verify password
    if (!user.passwordHash) {
      return { success: false, error: 'Account has no password set. Please contact admin.' };
    }

    const passwordValid = await verifyPassword(password, user.passwordHash);
    if (!passwordValid) {
      return { success: false, error: 'Invalid credentials' };
    }

    // Create session
    const session: AuthSession = {
      user: {
        id: user.id,
        email: user.email,
        phone: user.phone ?? undefined,
        name: user.name,
        avatar: user.avatar ?? undefined,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
      token: generateSessionToken(),
      expiresAt: new Date(Date.now() + 60 * 60 * 24 * 7 * 1000), // 7 days
    };

    await setSessionCookie(session);

    return { success: true, user: session.user };
  } catch (error) {
    console.error('Sign in error:', error);
    return { success: false, error: 'Sign in failed' };
  }
}

/**
 * Sign up a new user
 */
export async function signUpUser(data: {
  name: string;
  email: string;
  password: string;
  phone?: string;
}) {
  try {
    // Check if user already exists
    const existing = await db
      .select()
      .from(profiles)
      .where(eq(profiles.email, data.email))
      .limit(1);

    if (existing.length > 0) {
      return { success: false, error: 'Email already registered' };
    }

    // Hash password and create user
    const passwordHash = await hashPassword(data.password);

    const newUser = await db.insert(profiles).values({
      email: data.email,
      phone: data.phone,
      name: data.name,
      passwordHash,
      role: 'customer',
      isEmailVerified: false,
    }).returning();

    const user = newUser[0];

    // Create session
    const session: AuthSession = {
      user: {
        id: user.id,
        email: user.email,
        phone: user.phone ?? undefined,
        name: user.name,
        avatar: user.avatar ?? undefined,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
      token: generateSessionToken(),
      expiresAt: new Date(Date.now() + 60 * 60 * 24 * 7 * 1000), // 7 days
    };

    await setSessionCookie(session);

    // TODO: Send verification email

    return { success: true, user: session.user };
  } catch (error) {
    console.error('Sign up error:', error);
    return { success: false, error: 'Sign up failed' };
  }
}

/**
 * Sign out current user
 */
export async function signOutUser() {
  try {
    await clearSessionCookie();
    return { success: true };
  } catch (error) {
    console.error('Sign out error:', error);
    return { success: false, error: 'Sign out failed' };
  }
}

/**
 * Change password
 */
export async function changePassword(currentPassword: string, newPassword: string) {
  // TODO: Implement password change - requires password field in database
  return null;
}

/**
 * Reset password
 */
export async function resetPassword(email: string) {
  // TODO: Implement password reset - requires password field and email service
  return null;
}

/**
 * Verify email
 */
export async function verifyEmail(token: string) {
  // TODO: Implement email verification
  return null;
}

/**
 * Social sign in
 */
export async function socialSignIn(provider: 'google' | 'facebook') {
  // TODO: Implement social sign in with OAuth
  return '';
}
