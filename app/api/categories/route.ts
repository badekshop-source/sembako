import { NextResponse } from 'next/server';
import { db, categories } from '@/lib/db/drizzle';
import { eq, desc } from 'drizzle-orm';

/**
 * Categories API Route
 *
 * GET /api/categories - List all active categories
 * POST /api/categories - Create new category (admin only)
 */

export async function GET() {
  try {
    const categoryList = await db
      .select()
      .from(categories)
      .where(eq(categories.isActive, true))
      .orderBy(categories.order, categories.name);

    return NextResponse.json({
      categories: categoryList,
    });
  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    // TODO: Add admin authentication check
    const body = await request.json();

    const newCategory = await db.insert(categories).values({
      name: body.name,
      slug: body.slug,
      description: body.description,
      image: body.image,
      parentId: body.parentId,
      order: body.order || 0,
      isActive: body.isActive ?? true,
    }).returning();

    return NextResponse.json({ category: newCategory[0] }, { status: 201 });
  } catch (error) {
    console.error('Error creating category:', error);
    return NextResponse.json(
      { error: 'Failed to create category' },
      { status: 500 }
    );
  }
}
