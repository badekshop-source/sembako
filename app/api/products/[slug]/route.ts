import { NextResponse } from 'next/server';
import { db, products, categories } from '@/lib/db/drizzle';
import { eq } from 'drizzle-orm';

/**
 * Product Detail API Route
 *
 * GET /api/products/[slug] - Get single product by slug
 */

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    const productList = await db
      .select({
        id: products.id,
        categoryId: products.categoryId,
        name: products.name,
        slug: products.slug,
        description: products.description,
        price: products.price,
        basePrice: products.basePrice,
        originalPrice: products.originalPrice,
        memberDiscount: products.memberDiscount,
        isDynamicPrice: products.isDynamicPrice,
        promoPrice: products.promoPrice,
        promoFrom: products.promoFrom,
        promoTo: products.promoTo,
        promoPriority: products.promoPriority,
        stock: products.stock,
        minOrderQuantity: products.minOrderQuantity,
        unit: products.unit,
        images: products.images,
        isFeatured: products.isFeatured,
        isActive: products.isActive,
        weight: products.weight,
        createdAt: products.createdAt,
        updatedAt: products.updatedAt,
        category: {
          id: categories.id,
          name: categories.name,
          slug: categories.slug,
          description: categories.description,
          image: categories.image,
        },
      })
      .from(products)
      .leftJoin(categories, eq(products.categoryId, categories.id))
      .where(eq(products.slug, slug))
      .limit(1);

    if (productList.length === 0) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      product: productList[0],
    });
  } catch (error) {
    console.error('Error fetching product:', error);
    return NextResponse.json(
      { error: 'Failed to fetch product' },
      { status: 500 }
    );
  }
}
