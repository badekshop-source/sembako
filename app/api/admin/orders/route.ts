import { NextResponse } from "next/server";
import { db, orders, orderItems, products } from "@/lib/db/drizzle";
import { eq, desc, sql, and, ilike } from "drizzle-orm";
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
    const page = parseInt(url.searchParams.get("page") || "1");
    const limit = parseInt(url.searchParams.get("limit") || "20");

    const conditions = [];
    if (search) {
      conditions.push(
        sql`(${orders.orderNumber} ILIKE ${"%" + search + "%"} OR ${orders.customerName} ILIKE ${"%" + search + "%"} OR ${orders.customerEmail} ILIKE ${"%" + search + "%"})`,
      );
    }
    if (status) {
      conditions.push(sql`${orders.status} = ${status}`);
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
    const offset = (page - 1) * limit;

    const orderList = await db
      .select()
      .from(orders)
      .where(whereClause)
      .orderBy(desc(orders.createdAt))
      .limit(limit)
      .offset(offset);

    const countResult = await db
      .select({ count: sql<number>`count(*)` })
      .from(orders)
      .where(whereClause);
    const total = Number(countResult[0]?.count || 0);

    return NextResponse.json({
      orders: orderList,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error("Admin orders GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 },
    );
  }
}
