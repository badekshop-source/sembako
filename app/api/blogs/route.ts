import { NextResponse } from 'next/server';
import { db } from '@/lib/db/drizzle';
import { blogs, blogCategories, profiles } from '@/lib/db/schema';
import { eq, desc, sql, and } from 'drizzle-orm';

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1');
    const limit = parseInt(url.searchParams.get('limit') || '12');
    const category = url.searchParams.get('category');

    const conditions = [eq(blogs.status, 'published')];
    if (category) {
      conditions.push(eq(blogCategories.slug, category));
    }

    const offset = (page - 1) * limit;

    const blogList = await db
      .select({
        id: blogs.id,
        title: blogs.title,
        slug: blogs.slug,
        excerpt: blogs.excerpt,
        coverImage: blogs.coverImage,
        views: blogs.views,
        publishedAt: blogs.publishedAt,
        createdAt: blogs.createdAt,
        category: {
          id: blogCategories.id,
          name: blogCategories.name,
          slug: blogCategories.slug,
        },
        author: {
          id: profiles.id,
          name: profiles.name,
          avatar: profiles.avatar,
        },
      })
      .from(blogs)
      .leftJoin(blogCategories, eq(blogs.categoryId, blogCategories.id))
      .leftJoin(profiles, eq(blogs.authorId, profiles.id))
      .where(and(...conditions))
      .orderBy(desc(blogs.publishedAt))
      .limit(limit)
      .offset(offset);

    const countResult = await db
      .select({ count: sql<number>`count(*)` })
      .from(blogs)
      .where(eq(blogs.status, 'published'));

    const total = countResult[0]?.count || 0;

    // Get categories for filter
    const categoriesList = await db.select().from(blogCategories);

    return NextResponse.json({
      blogs: blogList,
      categories: categoriesList,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching blogs:', error);
    return NextResponse.json({ error: 'Failed to fetch blogs' }, { status: 500 });
  }
}
