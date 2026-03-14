import { NextResponse } from 'next/server';
import { db, products, categories } from '@/lib/db/drizzle';
import { eq, and, sql, desc, asc } from 'drizzle-orm';

/**
 * Products API Route
 *
 * GET /api/products - List products with optional filters
 * POST /api/products - Create new product (admin only)
 */

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const searchParams = url.searchParams;

    // Get filter parameters
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    const categorySlug = searchParams.get('category') || undefined;
    const minPrice = searchParams.get('minPrice') ? parseInt(searchParams.get('minPrice')!) : undefined;
    const maxPrice = searchParams.get('maxPrice') ? parseInt(searchParams.get('maxPrice')!) : undefined;
    const search = searchParams.get('search') || undefined;
    const sortBy = searchParams.get('sortBy') || 'newest';
    const featured = searchParams.get('featured') === 'true';

    // Build query conditions
    const conditions = [eq(products.isActive, true)];

    if (categorySlug) {
      const category = await db.select().from(categories).where(eq(categories.slug, categorySlug)).limit(1);
      if (category.length > 0) {
        conditions.push(eq(products.categoryId, category[0].id));
      }
    }

    if (minPrice !== undefined) {
      conditions.push(sql`${products.price} >= ${minPrice}`);
    }

    if (maxPrice !== undefined) {
      conditions.push(sql`${products.price} <= ${maxPrice}`);
    }

    if (search) {
      conditions.push(sql`${products.name} ILIKE ${'%' + search + '%'}`);
    }

    if (featured) {
      conditions.push(eq(products.isFeatured, true));
    }

    // Apply sorting
    let orderBy;
    switch (sortBy) {
      case 'price_asc':
        orderBy = asc(products.price);
        break;
      case 'price_desc':
        orderBy = desc(products.price);
        break;
      case 'name':
        orderBy = asc(products.name);
        break;
      case 'newest':
      default:
        orderBy = desc(products.createdAt);
        break;
    }

    // Execute query with pagination
    const offset = (page - 1) * limit;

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
      .where(conditions.length > 1 ? and(...conditions) : conditions[0])
      .orderBy(orderBy)
      .limit(limit)
      .offset(offset);

    // Get total count
    const countResult = await db
      .select({ count: sql<number>`count(*)` })
      .from(products)
      .where(conditions.length > 1 ? and(...conditions) : conditions[0]);

    const total = countResult[0]?.count || 0;

    return NextResponse.json({
      products: productList,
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
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    // TODO: Add admin authentication check
    const body = await request.json();

    const newProduct = await db.insert(products).values({
      categoryId: body.categoryId,
      name: body.name,
      slug: body.slug,
      description: body.description,
      price: body.price,
      basePrice: body.basePrice,
      originalPrice: body.originalPrice,
      memberDiscount: body.memberDiscount || 0,
      isDynamicPrice: body.isDynamicPrice || false,
      promoPrice: body.promoPrice,
      promoFrom: body.promoFrom ? new Date(body.promoFrom) : null,
      promoTo: body.promoTo ? new Date(body.promoTo) : null,
      promoPriority: body.promoPriority || 0,
      stock: body.stock || 0,
      minOrderQuantity: body.minOrderQuantity || 1,
      unit: body.unit,
      images: body.images || [],
      isFeatured: body.isFeatured || false,
      isActive: body.isActive ?? true,
      weight: body.weight,
    }).returning();

    return NextResponse.json({ product: newProduct[0] }, { status: 201 });
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    );
  }
}
