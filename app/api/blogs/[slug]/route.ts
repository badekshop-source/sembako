import { NextResponse } from 'next/server';
import { db } from '@/lib/db/drizzle';
import { blogs, blogCategories, profiles } from '@/lib/db/schema';
import { eq, sql } from 'drizzle-orm';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    const blogList = await db
      .select({
        id: blogs.id,
        title: blogs.title,
        slug: blogs.slug,
        excerpt: blogs.excerpt,
        content: blogs.content,
        coverImage: blogs.coverImage,
        views: blogs.views,
        publishedAt: blogs.publishedAt,
        createdAt: blogs.createdAt,
        metaTitle: blogs.metaTitle,
        metaDescription: blogs.metaDescription,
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
      .where(eq(blogs.slug, slug))
      .limit(1);

    if (blogList.length === 0) {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    }

    // Increment views
    await db
      .update(blogs)
      .set({ views: sql`${blogs.views} + 1` })
      .where(eq(blogs.slug, slug));

    return NextResponse.json({ blog: blogList[0] });
  } catch (error) {
    console.error('Error fetching blog:', error);
    return NextResponse.json({ error: 'Failed to fetch blog' }, { status: 500 });
  }
}
