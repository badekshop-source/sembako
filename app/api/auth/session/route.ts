import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth/auth-helpers';

/**
 * Get current session endpoint
 *
 * GET /api/auth/session
 *
 * Returns the current user session if authenticated
 */
export async function GET() {
  try {
    const user = await getSession();

    return NextResponse.json({
      user,
      session: user ? { authenticated: true } : null,
    });
  } catch (error) {
    console.error('Session fetch error:', error);
    return NextResponse.json(
      { user: null, session: null },
      { status: 200 }
    );
  }
}
