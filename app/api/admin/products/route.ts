import { NextResponse } from "next/server";
import { db, products, categories } from "@/lib/db/drizzle";
import { eq, sql, desc, and } from "drizzle-orm";
import { getSession } from "@/lib/auth/auth-helpers";

/**
 * Admin Products API
 * GET  /api/admin/products - List ALL products (including inactive)
 */
export async function GET(request: Request) {
  try {
    const session = await getSession();
    if (
      !session ||
      (session.role !== "admin" && session.role !== "superadmin")
    ) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const url = new URL(request.url);
    const search = url.searchParams.get("search") || "";
    const categoryId = url.searchParams.get("categoryId") || "";

    const conditions = [];
    if (search) {
      conditions.push(sql`${products.name} ILIKE ${"%" + search + "%"}`);
    }
    if (categoryId) {
      conditions.push(eq(products.categoryId, categoryId));
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const productList = await db
      .select({
        id: products.id,
        categoryId: products.categoryId,
        name: products.name,
        slug: products.slug,
        description: products.description,
        price: products.price,
        originalPrice: products.originalPrice,
        promoPrice: products.promoPrice,
        stock: products.stock,
        unit: products.unit,
        images: products.images,
        isFeatured: products.isFeatured,
        isActive: products.isActive,
        weight: products.weight,
        createdAt: products.createdAt,
        categoryName: categories.name,
      })
      .from(products)
      .leftJoin(categories, eq(products.categoryId, categories.id))
      .where(whereClause)
      .orderBy(desc(products.createdAt));

    return NextResponse.json({ products: productList });
  } catch (error) {
    console.error("Admin products GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 },
    );
  }
}
