import { NextResponse } from "next/server";
import { db, discounts } from "@/lib/db/drizzle";
import { eq } from "drizzle-orm";
import { getSession } from "@/lib/auth/auth-helpers";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const session = await getSession();
    if (
      !session ||
      (session.role !== "admin" && session.role !== "superadmin")
    ) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();

    const updated = await db
      .update(discounts)
      .set({
        code: body.code?.toUpperCase(),
        type: body.type,
        value: body.value,
        minOrderAmount: body.minOrderAmount || null,
        maxDiscountAmount: body.maxDiscountAmount || null,
        usageLimit: body.usageLimit || null,
        validFrom: body.validFrom ? new Date(body.validFrom) : undefined,
        validTo: body.validTo ? new Date(body.validTo) : undefined,
        isActive: body.isActive,
        description: body.description || null,
      })
      .where(eq(discounts.id, id))
      .returning();

    if (updated.length === 0) {
      return NextResponse.json(
        { error: "Discount not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({ discount: updated[0] });
  } catch (error) {
    console.error("Admin discount PUT error:", error);
    return NextResponse.json(
      { error: "Failed to update discount" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const session = await getSession();
    if (
      !session ||
      (session.role !== "admin" && session.role !== "superadmin")
    ) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const deleted = await db
      .delete(discounts)
      .where(eq(discounts.id, id))
      .returning();

    if (deleted.length === 0) {
      return NextResponse.json(
        { error: "Discount not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin discount DELETE error:", error);
    return NextResponse.json(
      { error: "Failed to delete discount" },
      { status: 500 },
    );
  }
}
