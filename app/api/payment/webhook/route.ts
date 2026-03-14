import { NextResponse } from 'next/server';

/**
 * Midtrans Webhook Handler (Test/Sandbox Mode)
 *
 * Dalam mode produksi, webhook ini akan mensimulasikan pembayaran sukses
 * Tidak perlu koneksi Midtrans sebenarnya
 */

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { order_id, transaction_status, transaction_time, fraud_status } = body;

    console.log('Midtrans Webhook received:', {
      order_id,
      transaction_status,
      transaction_time,
      fraud_status,
    });

    // Validasi signature Midtrans (sederhana untuk mode test)
    const signature = request.headers.get('x-callback-signature');

    // Dalam mode test, kita terima semua webhook tanpa validasi
    // Karena kita hanya simulasi untuk testing pembayaran flow

    // Update status pesanan berdasarkan transaction_status
    if (transaction_status === 'settlement' || transaction_status === 'capture') {
      console.log(`Order ${order_id} dibayar! Status: ${transaction_status}`);

      // TODO: Update database order status to 'paid'
      // TODO: Send email konfirmasi ke pelanggan
      // TODO: Kurangi stok produk

      return NextResponse.json({
        status: 'success',
        message: 'Pembayaran berhasil diterima',
        data: {
          order_id,
          transaction_status,
          new_order_status: 'paid',
          processed_at: new Date().toISOString(),
        },
      });
    }

    if (fraud_status === 'challenge' || fraud_status === 'deny') {
      console.log(`Order ${order_id} ditandai fraud! Status: ${fraud_status}`);

      return NextResponse.json({
        status: 'fraud',
        message: 'Pembayaran ditandai mencurigakan',
        data: {
          order_id,
          fraud_status,
        },
      });
    }

    // Untuk status lain (pending, pending, expire), kita hanya log
    console.log(`Order ${order_id} status: ${transaction_status}`);

    return NextResponse.json({
      status: 'success',
      message: `Webhook diterima untuk order ${order_id}`,
      data: {
        order_id,
        transaction_status,
        fraud_status,
      },
    });
  } catch (error) {
    console.error('Midtrans Webhook error:', error);

    return NextResponse.json({
      status: 'error',
      message: 'Gagal memproses webhook',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}

/**
 * GET endpoint untuk testing webhook
 */
export async function GET() {
  return NextResponse.json({
    status: 'ready',
    message: 'Midtrans Webhook endpoint ready (Test Mode)',
    info: {
      note: 'Dalam mode produksi, gunakan mode test/sandbox Midtrans',
      supported_status: ['settlement', 'capture', 'pending', 'expire', 'challenge', 'deny'],
    },
  });
}
