import { NextResponse } from 'next/server';
import { db, orders, orderItems, addresses } from '@/lib/db/drizzle';
import { eq } from 'drizzle-orm';
import type { CartItem, CheckoutData } from '@/types';

/**
 * Checkout API Route
 *
 * POST /api/checkout - Create new order from checkout data
 */

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Support both flat fields and nested customerInfo from frontend
    const customerName = body.customerName || body.customerInfo?.name;
    const customerEmail = body.customerEmail || body.customerInfo?.email;
    const customerPhone = body.customerPhone || body.customerInfo?.phone;

    // Validate required fields
    if (!customerName || !customerEmail || !customerPhone) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (!body.items || body.items.length === 0) {
      return NextResponse.json(
        { error: 'Cart is empty' },
        { status: 400 }
      );
    }

    // Generate order number
    const orderNumber = `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    // Cek jika addressId dikirim dari frontend
    let addressId = body.addressId || null;
    let deliveryAddress = '';
    if (addressId) {
      // Ambil alamat dari tabel addresses
      const addressData = await db.select().from(addresses).where(eq(addresses.id, addressId)).limit(1);
      if (addressData.length > 0) {
        const addr = addressData[0];
        deliveryAddress = `${addr.address}, ${addr.district}, ${addr.city}, ${addr.province} ${addr.postalCode}`;
      }
    } else {
      // fallback: gunakan string dari frontend
      deliveryAddress = body.deliveryAddress?.address || body.deliveryAddress;
    }

    const newOrder = await db.insert(orders).values({
      orderNumber,
      userId: null, // Will be set jika user login
      customerName,
      customerEmail,
      customerPhone,
      deliveryAddress,
      deliveryType: body.deliveryType,
      deliveryCost: body.deliveryCost,
      subtotal: body.subtotal,
      discount: body.discount || 0,
      total: body.total,
      status: 'pending',
      paymentMethod: 'midtrans',
      paymentStatus: 'pending',
      // Tambahkan addressId jika ingin simpan referensi
      // addressId,
    }).returning();

    const order = newOrder[0];

    // Create order items
    const orderItemsData = body.items.map((item: CartItem) => ({
      orderId: order.id,
      productId: item.productId,
      productName: item.productName,
      productImage: item.productImage,
      price: item.price,
      quantity: item.quantity,
      totalPrice: item.totalPrice,
    }));

    await db.insert(orderItems).values(orderItemsData);

    // In a real implementation, you would also:
    // 1. Create Midtrans transaction
    // 2. Return the Snap token
    // 3. Send confirmation email

    return NextResponse.json({
      orderId: order.id,
      orderNumber: order.orderNumber,
      total: order.total,
      // snapToken: '...', // Will be added with Midtrans integration
      // redirectUrl: '...', // Will be added with Midtrans integration
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    );
  }
}
