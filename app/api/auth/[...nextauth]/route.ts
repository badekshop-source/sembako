import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth/auth-helpers';

/**
 * Auth API Route Handler
 *
 * This is a catch-all route for auth operations.
 * Specific auth endpoints are handled by their own routes.
 */
export async function GET() {
  const user = await getSession();

  return NextResponse.json({
    user,
    session: user ? { authenticated: true } : null,
  });
}

export async function POST() {
  const user = await getSession();

  return NextResponse.json({
    user,
    session: user ? { authenticated: true } : null,
  });
}
