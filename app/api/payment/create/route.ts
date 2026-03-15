import { NextResponse } from 'next/server';
import midtransClient from 'midtrans-client';

const MIDTRANS_SERVER_KEY = process.env.MIDTRANS_SERVER_KEY || '';
const MIDTRANS_CLIENT_KEY = process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || '';
const MIDTRANS_IS_PRODUCTION = process.env.NEXT_PUBLIC_MIDTRANS_IS_PRODUCTION === 'true';

const snap = new midtransClient.Snap({
  isProduction: MIDTRANS_IS_PRODUCTION,
  serverKey: MIDTRANS_SERVER_KEY,
  clientKey: MIDTRANS_CLIENT_KEY,
});

function generateMockSnapToken(orderNumber: string, amount: number): string {
  const timestamp = Date.now();
  const signature = btoa(`${orderNumber}-${amount}-${timestamp}`);
  return `MOCK-${signature}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { orderNumber, amount, customerName, customerEmail, items } = body;

    // Validasi input
    if (!orderNumber || !amount || amount <= 0) {
      return NextResponse.json({
        status: 'error',
        message: 'Order number dan amount harus diisi',
      });
    }

    // Buat transaksi Midtrans
    const transaction = await snap.createTransaction({
      transaction_details: {
        order_id: orderNumber,
        gross_amount: amount,
      },
      item_details: items?.map((item: any) => ({
        id: item.productId,
        price: item.price,
        quantity: item.quantity,
        name: item.productName,
      })),
    } as any);

    return NextResponse.json({
      snapToken: transaction.token,
      redirectUrl: transaction.redirect_url,
    });
  } catch (error) {
    const err = error as Error;
    return NextResponse.json({ status: 'error', message: err?.message || 'Payment error' }, { status: 500 });
  }
}

/**
 * GET endpoint untuk mendapatkan informasi pembayaran test
 */
export async function GET() {
  return NextResponse.json({
    status: 'ready',
    message: 'Midtrans Payment API (Test/Sandbox Mode)',
    info: {
      note: 'Dalam mode test, Snap Token yang dikembalikan adalah palsu',
      instructions: [
        '1. Klik tombol "Bayar" pada halaman checkout',
        '2. Pesanan akan otomatis berubah menjadi "Paid" dalam 15 detik',
        '3. Webhook test akan mensimulasikan pembayaran sukses',
        '4. Status "Paid" akan persist di database',
        '5. Untuk produksi, gunakan mode test dengan Midtrans sebenarnya',
      ],
    },
  });
}
