import { NextResponse } from 'next/server';
import { db, orders, orderItems, products } from '@/lib/db/drizzle';
import { eq } from 'drizzle-orm';

/**
 * Order Detail API Route
 *
 * GET /api/orders/[id] - Get single order by ID
 */

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const orderList = await db
      .select()
      .from(orders)
      .where(eq(orders.id, id))
      .limit(1);

    if (orderList.length === 0) {
      return NextResponse.json(
        { error: 'Order not found' },
        { status: 404 }
      );
    }

    const order = orderList[0];

    // Get order items
    const items = await db
      .select({
        id: orderItems.id,
        orderId: orderItems.orderId,
        productId: orderItems.productId,
        productName: orderItems.productName,
        productImage: orderItems.productImage,
        price: orderItems.price,
        quantity: orderItems.quantity,
        totalPrice: orderItems.totalPrice,
        product: {
          id: products.id,
          name: products.name,
          slug: products.slug,
          images: products.images,
        },
      })
      .from(orderItems)
      .leftJoin(products, eq(orderItems.productId, products.id))
      .where(eq(orderItems.orderId, id));

    return NextResponse.json({
      order: {
        ...order,
        items,
      },
    });
  } catch (error) {
    console.error('Error fetching order:', error);
    return NextResponse.json(
      { error: 'Failed to fetch order' },
      { status: 500 }
    );
  }
}
