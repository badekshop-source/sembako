import { NextResponse } from "next/server";
import { db, profiles, orders } from "@/lib/db/drizzle";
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

    const conditions = [eq(profiles.role, "customer")];
    if (search) {
      conditions.push(
        sql`(${profiles.name} ILIKE ${"%" + search + "%"} OR ${profiles.email} ILIKE ${"%" + search + "%"} OR ${profiles.phone} ILIKE ${"%" + search + "%"})`,
      );
    }

    const customerList = await db
      .select({
        id: profiles.id,
        name: profiles.name,
        email: profiles.email,
        phone: profiles.phone,
        role: profiles.role,
        createdAt: profiles.createdAt,
        orderCount: sql<number>`COALESCE((SELECT count(*) FROM orders WHERE orders.user_id = ${profiles.id}), 0)`,
        totalSpent: sql<number>`COALESCE((SELECT SUM(total) FROM orders WHERE orders.user_id = ${profiles.id} AND orders.payment_status = 'paid'), 0)`,
      })
      .from(profiles)
      .where(and(...conditions))
      .orderBy(desc(profiles.createdAt));

    return NextResponse.json({ customers: customerList });
  } catch (error) {
    console.error("Admin customers GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch customers" },
      { status: 500 },
    );
  }
}
