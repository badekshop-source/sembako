import { NextResponse } from "next/server";
import { db, discounts } from "@/lib/db/drizzle";
import { eq, desc, sql, and } from "drizzle-orm";
import { getSession } from "@/lib/auth/auth-helpers";

export async function GET(request: Request) {
  try {
    const session = await getSession();
    if (
      !session ||
      (session.role !== "admin" && session.role !== "superadmin")
    ) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const discountList = await db
      .select()
      .from(discounts)
      .orderBy(desc(discounts.createdAt));

    return NextResponse.json({ discounts: discountList });
  } catch (error) {
    console.error("Admin discounts GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch discounts" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await getSession();
    if (
      !session ||
      (session.role !== "admin" && session.role !== "superadmin")
    ) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();

    const newDiscount = await db
      .insert(discounts)
      .values({
        code: body.code.toUpperCase(),
        type: body.type,
        value: body.value,
        minOrderAmount: body.minOrderAmount || null,
        maxDiscountAmount: body.maxDiscountAmount || null,
        usageLimit: body.usageLimit || null,
        validFrom: new Date(body.validFrom),
        validTo: new Date(body.validTo),
        isActive: body.isActive ?? true,
        description: body.description || null,
      })
      .returning();

    return NextResponse.json({ discount: newDiscount[0] }, { status: 201 });
  } catch (error) {
    console.error("Admin discounts POST error:", error);
    return NextResponse.json(
      { error: "Failed to create discount" },
      { status: 500 },
    );
  }
}
