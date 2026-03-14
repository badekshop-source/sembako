import { NextResponse } from 'next/server';
import { db, discounts } from '@/lib/db/drizzle';
import { eq, and } from 'drizzle-orm';

/**
 * Discounts API Route
 *
 * GET /api/discounts - List all active discounts
 * GET /api/discounts?code=XXX - Get discount by code
 * POST /api/discounts - Create new discount (admin only)
 */

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const searchParams = url.searchParams;
    const code = searchParams.get('code');

    if (code) {
      // Get specific discount by code
      const now = new Date();

      const discountList = await db
        .select()
        .from(discounts)
        .where(
          and(
            eq(discounts.code, code),
            eq(discounts.isActive, true)
          )
        )
        .limit(1);

      if (discountList.length === 0) {
        return NextResponse.json(
          { error: 'Discount code not found or expired' },
          { status: 404 }
        );
      }

      const discount = discountList[0];

      // Check if discount is still valid
      if (discount.validFrom > now || discount.validTo < now) {
        return NextResponse.json(
          { error: 'Discount code has expired' },
          { status: 400 }
        );
      }

      // Check if usage limit reached
      if (discount.usageLimit && discount.usedCount >= discount.usageLimit) {
        return NextResponse.json(
          { error: 'Discount code usage limit reached' },
          { status: 400 }
        );
      }

      return NextResponse.json({
        discount,
      });
    }

    // Get all active discounts
    const discountList = await db
      .select()
      .from(discounts)
      .where(eq(discounts.isActive, true));

    return NextResponse.json({
      discounts: discountList,
    });
  } catch (error) {
    console.error('Error fetching discounts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch discounts' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    // TODO: Add admin authentication check
    const body = await request.json();

    const newDiscount = await db.insert(discounts).values({
      code: body.code,
      type: body.type,
      value: body.value,
      minOrderAmount: body.minOrderAmount,
      maxDiscountAmount: body.maxDiscountAmount,
      usageLimit: body.usageLimit,
      usedCount: 0,
      validFrom: new Date(body.validFrom),
      validTo: new Date(body.validTo),
      isActive: body.isActive ?? true,
      description: body.description,
    }).returning();

    return NextResponse.json({ discount: newDiscount[0] }, { status: 201 });
  } catch (error) {
    console.error('Error creating discount:', error);
    return NextResponse.json(
      { error: 'Failed to create discount' },
      { status: 500 }
    );
  }
}
