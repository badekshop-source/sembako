import { NextResponse } from 'next/server';
import { signOutUser } from '@/lib/auth/auth-helpers';

/**
 * Logout endpoint
 *
 * POST /api/auth/logout
 *
 * Logs out the current user
 */
export async function POST(request: Request) {
  try {
    await signOutUser();

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { error: 'Logout failed' },
      { status: 500 }
    );
  }
}
