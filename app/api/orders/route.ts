import { NextResponse } from 'next/server';
import { db, orders } from '@/lib/db/drizzle';
import { eq, desc, sql } from 'drizzle-orm';
import type { OrderStatus } from '@/types';

/**
 * Orders API Route
 *
 * GET /api/orders - List orders (for logged in user)
 * POST /api/orders - Create new order
 */

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const searchParams = url.searchParams;

    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const status = searchParams.get('status') as OrderStatus | undefined;

    // TODO: Add user authentication check
    // For now, return all orders (in production, filter by userId)

    // Build query conditions
    const conditions: any[] = [];

    if (status) {
      conditions.push(sql`${orders.status} = ${status}`);
    }

    // Execute query with pagination
    const offset = (page - 1) * limit;

    const orderList = await db
      .select()
      .from(orders)
      .where(conditions.length > 0 ? conditions[0] : undefined)
      .orderBy(desc(orders.createdAt))
      .limit(limit)
      .offset(offset);

    // Get total count
    const countResult = await db
      .select({ count: sql<number>`count(*)` })
      .from(orders);

    const total = countResult[0]?.count || 0;

    return NextResponse.json({
      orders: orderList,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1,
      },
    });
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}
