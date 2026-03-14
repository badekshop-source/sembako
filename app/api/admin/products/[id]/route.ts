import { NextResponse } from "next/server";
import { db, products } from "@/lib/db/drizzle";
import { eq } from "drizzle-orm";
import { getSession } from "@/lib/auth/auth-helpers";

/**
 * Admin Product Detail API
 * PUT    /api/admin/products/[id] - Update product
 * DELETE /api/admin/products/[id] - Delete product
 */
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
      .update(products)
      .set({
        categoryId: body.categoryId,
        name: body.name,
        slug: body.slug,
        description: body.description,
        price: body.price,
        originalPrice: body.originalPrice,
        promoPrice: body.promoPrice || null,
        promoFrom: body.promoFrom ? new Date(body.promoFrom) : null,
        promoTo: body.promoTo ? new Date(body.promoTo) : null,
        stock: body.stock,
        minOrderQuantity: body.minOrderQuantity || 1,
        unit: body.unit,
        images: body.images || [],
        isFeatured: body.isFeatured ?? false,
        isActive: body.isActive ?? true,
        weight: body.weight || null,
        updatedAt: new Date(),
      })
      .where(eq(products.id, id))
      .returning();

    if (updated.length === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ product: updated[0] });
  } catch (error) {
    console.error("Admin product PUT error:", error);
    return NextResponse.json(
      { error: "Failed to update product" },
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
      .delete(products)
      .where(eq(products.id, id))
      .returning();

    if (deleted.length === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin product DELETE error:", error);
    return NextResponse.json(
      { error: "Failed to delete product" },
      { status: 500 },
    );
  }
}
