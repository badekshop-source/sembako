import { NextResponse } from "next/server";
import { db } from "@/lib/db/drizzle";
import { reviews, products, profiles } from "@/lib/db/schema";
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
    const visibility = url.searchParams.get("visibility") || "";

    const conditions = [];
    if (search) {
      conditions.push(
        sql`(${products.name} ILIKE ${"%" + search + "%"} OR ${profiles.name} ILIKE ${"%" + search + "%"} OR ${reviews.comment} ILIKE ${"%" + search + "%"})`,
      );
    }
    if (visibility === "visible") {
      conditions.push(eq(reviews.isVisible, true));
    } else if (visibility === "hidden") {
      conditions.push(eq(reviews.isVisible, false));
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const reviewList = await db
      .select({
        id: reviews.id,
        rating: reviews.rating,
        comment: reviews.comment,
        isVerified: reviews.isVerified,
        isVisible: reviews.isVisible,
        createdAt: reviews.createdAt,
        productId: reviews.productId,
        productName: products.name,
        userId: reviews.userId,
        customerName: profiles.name,
      })
      .from(reviews)
      .leftJoin(products, eq(reviews.productId, products.id))
      .leftJoin(profiles, eq(reviews.userId, profiles.id))
      .where(whereClause)
      .orderBy(desc(reviews.createdAt));

    return NextResponse.json({ reviews: reviewList });
  } catch (error) {
    console.error("Admin reviews GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch reviews" },
      { status: 500 },
    );
  }
}
