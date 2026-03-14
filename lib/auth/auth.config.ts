/**
 * Auth Configuration (Simplified)
 *
 * For now, this is a simplified version.
 * Full better-auth integration will be done later.
 */
import { cookies } from 'next/headers';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'customer' | 'admin' | 'superadmin';
}

export async function getSession(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get('session');

  if (!sessionCookie) {
    return null;
  }

  try {
    const session = JSON.parse(sessionCookie.value);
    return session.user;
  } catch {
    return null;
  }
}
