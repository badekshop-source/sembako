/**
 * Payment Service (Test/Sandbox Mode)
 *
 * Menangani operasi pembayaran dengan mode test/sandbox
 * Untuk produksi, gunakan Midtrans sebenarnya dengan kredensial
 */

import { db, orders } from '@/lib/db/drizzle';
import { eq, desc } from 'drizzle-orm';
import type { CartItem } from '@/types';

/**
 * Konfigurasi Test/Sandbox Mode
 */
const TEST_MODE = process.env.TEST_MODE === 'true';

/**
 * Simulasi Snap Token Response
 * Dalam mode test, generate Snap Token palsu
 */
function generateMockSnapToken(orderNumber: string, amount: number): string {
  const timestamp = Date.now();
  return `VT-TEST-${timestamp}-${orderNumber}`;
}

/**
 * Buat pesanan baru di database
 */
export async function createOrderInDb(orderData: {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryType: 'delivery' | 'pickup';
  deliveryAddress?: string;
  paymentMethod: 'midtrans' | 'cod';
  items: CartItem[];
  subtotal: number;
  deliveryCost: number;
  total: number;
}) {
  // Generate order number jika belum ada
  const orderNumber = `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  // Insert ke database
  const [newOrder] = await db.insert(orders).values({
    orderNumber,
    userId: null,
    customerName: orderData.customerName,
    customerEmail: orderData.customerEmail,
    customerPhone: orderData.customerPhone,
    deliveryType: orderData.deliveryType,
    deliveryAddress: orderData.deliveryAddress,
    subtotal: orderData.subtotal,
    deliveryCost: orderData.deliveryCost,
    total: orderData.total,
    status: 'paid',
    paymentMethod: orderData.paymentMethod,
    paymentStatus: 'paid',
  }).returning();

  return newOrder;
}

/**
 * Update status pesanan ke 'Paid' setelah pembayaran sukses
 */
export async function updateOrderStatus(orderId: string) {
  await db.update(orders)
    .set({ status: 'paid', updatedAt: new Date() })
    .where(eq(orders.id, orderId));

  console.log(`Order ${orderId} status updated to 'paid'`);
}

/**
 * Cek status pesanan untuk simulasi
 */
export async function getOrderStatus(orderId: string): Promise<'paid' | 'pending' | 'not_found'> {
  try {
    const result = await db
      .select()
      .from(orders)
      .where(eq(orders.id, orderId))
      .limit(1);

    if (result.length === 0) {
      return 'not_found';
    }

    return result[0].status as any;
  } catch (error) {
    console.error('Error getting order status:', error);
    return 'pending';
  }
}

/**
 * Hitung total pembayaran
 */
export function calculateTotal(items: CartItem[], deliveryType: 'delivery' | 'pickup'): number {
  const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);

  // Biaya pengiriman (simulasi - dalam mode test gratis)
  let deliveryCost = 0;
  if (deliveryType === 'delivery') {
    deliveryCost = 15000; // Rp 15.000
  } else {
    deliveryCost = 0; // Ambil di toko gratis
  }

  return Math.max(0, subtotal + deliveryCost);
}
