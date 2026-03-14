import { NextResponse } from "next/server";
import { db, orders, products, profiles, orderItems } from "@/lib/db/drizzle";
import { eq, sql, desc, and, lt } from "drizzle-orm";
import { getSession } from "@/lib/auth/auth-helpers";

export async function GET() {
  try {
    const session = await getSession();
    if (
      !session ||
      (session.role !== "admin" && session.role !== "superadmin")
    ) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Total revenue
    const revenueResult = await db
      .select({ total: sql<number>`COALESCE(SUM(${orders.total}), 0)` })
      .from(orders)
      .where(eq(orders.paymentStatus, "paid"));
    const totalRevenue = revenueResult[0]?.total || 0;

    // Total orders
    const orderCountResult = await db
      .select({ count: sql<number>`count(*)` })
      .from(orders);
    const totalOrders = Number(orderCountResult[0]?.count || 0);

    // Total customers
    const customerCountResult = await db
      .select({ count: sql<number>`count(*)` })
      .from(profiles)
      .where(eq(profiles.role, "customer"));
    const totalCustomers = Number(customerCountResult[0]?.count || 0);

    // Total products
    const productCountResult = await db
      .select({ count: sql<number>`count(*)` })
      .from(products)
      .where(eq(products.isActive, true));
    const totalProducts = Number(productCountResult[0]?.count || 0);

    // Recent orders (5)
    const recentOrders = await db
      .select({
        id: orders.id,
        orderNumber: orders.orderNumber,
        customerName: orders.customerName,
        total: orders.total,
        status: orders.status,
        paymentStatus: orders.paymentStatus,
        createdAt: orders.createdAt,
      })
      .from(orders)
      .orderBy(desc(orders.createdAt))
      .limit(5);

    // Low stock products (stock < 10)
    const lowStockProducts = await db
      .select({
        id: products.id,
        name: products.name,
        stock: products.stock,
      })
      .from(products)
      .where(and(eq(products.isActive, true), lt(products.stock, 10)))
      .orderBy(products.stock)
      .limit(10);

    return NextResponse.json({
      stats: {
        totalRevenue,
        totalOrders,
        totalCustomers,
        totalProducts,
      },
      recentOrders,
      lowStockProducts,
    });
  } catch (error) {
    console.error("Dashboard API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard data" },
      { status: 500 },
    );
  }
}
