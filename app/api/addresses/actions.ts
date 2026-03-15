import { NextResponse } from 'next/server';
import { db, addresses } from '@/lib/db/drizzle';
import { getCurrentAuthUser } from '@/lib/auth/auth-helpers';
import { eq } from 'drizzle-orm';

// PATCH: Edit address
export async function PATCH(request: Request) {
  const user = await getCurrentAuthUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const userId = user.id;

  const body = await request.json();
  const { id, ...updateData } = body;
  if (!id) return NextResponse.json({ error: 'Missing address id' }, { status: 400 });

  const updated = await db.update(addresses)
    .set(updateData)
    .where(eq(addresses.id, id)).returning();
  return NextResponse.json(updated[0]);
}

// DELETE: Delete address
export async function DELETE(request: Request) {
  const user = await getCurrentAuthUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const userId = user.id;

  const body = await request.json();
  const { id } = body;
  if (!id) return NextResponse.json({ error: 'Missing address id' }, { status: 400 });

  await db.delete(addresses).where(eq(addresses.id, id));
  return NextResponse.json({ success: true });
}
