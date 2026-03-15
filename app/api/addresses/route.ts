import { NextResponse } from 'next/server';
import { db, addresses } from '@/lib/db/drizzle';
import { getCurrentAuthUser } from '@/lib/auth/auth-helpers';
import { eq } from 'drizzle-orm';

// GET: List all addresses for current user
export async function GET() {
  const user = await getCurrentAuthUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const userAddresses = await db.select().from(addresses).where(eq(addresses.userId, user.id));
  return NextResponse.json(userAddresses);
}

// POST: Add new address
export async function POST(request: Request) {
  const user = await getCurrentAuthUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const userId = user.id;

  const body = await request.json();
  const newAddress = await db.insert(addresses).values({
    userId,
    label: body.label,
    recipientName: body.recipientName,
    phone: body.phone,
    address: body.address,
    province: body.province,
    city: body.city,
    district: body.district,
    postalCode: body.postalCode,
    isDefault: body.isDefault ?? false,
  }).returning();
  return NextResponse.json(newAddress[0]);
}
