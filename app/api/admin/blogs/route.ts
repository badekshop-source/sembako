import { NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { blogs, blogCategories, profiles } from "@/lib/db/schema";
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

    const url = new URL(request.url);
    const search = url.searchParams.get("search") || "";
    const status = url.searchParams.get("status") || "";

    const conditions = [];
    if (search) {
      conditions.push(sql`${blogs.title} ILIKE ${"%" + search + "%"}`);
    }
    if (status) {
      conditions.push(sql`${blogs.status} = ${status}`);
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const blogList = await db
      .select({
        id: blogs.id,
        title: blogs.title,
        slug: blogs.slug,
        excerpt: blogs.excerpt,
        status: blogs.status,
        views: blogs.views,
        publishedAt: blogs.publishedAt,
        createdAt: blogs.createdAt,
        categoryName: blogCategories.name,
        categoryId: blogs.categoryId,
        authorName: profiles.name,
        authorId: blogs.authorId,
      })
      .from(blogs)
      .leftJoin(blogCategories, eq(blogs.categoryId, blogCategories.id))
      .leftJoin(profiles, eq(blogs.authorId, profiles.id))
      .where(whereClause)
      .orderBy(desc(blogs.createdAt));

    // Also fetch blog categories for the form
    const categoriesList = await db.select().from(blogCategories);

    return NextResponse.json({ blogs: blogList, categories: categoriesList });
  } catch (error) {
    console.error("Admin blogs GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch blogs" },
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

    const newBlog = await db
      .insert(blogs)
      .values({
        title: body.title,
        slug: body.slug,
        excerpt: body.excerpt || "",
        content: body.content || "",
        coverImage: body.coverImage || null,
        categoryId: body.categoryId || null,
        authorId: session.id,
        status: body.status || "draft",
        publishedAt: body.status === "published" ? new Date() : null,
      })
      .returning();

    return NextResponse.json({ blog: newBlog[0] }, { status: 201 });
  } catch (error) {
    console.error("Admin blogs POST error:", error);
    return NextResponse.json(
      { error: "Failed to create blog" },
      { status: 500 },
    );
  }
}
