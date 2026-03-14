import { NextResponse } from 'next/server';

/**
 * Midtrans Create Payment (Test/Sandbox Mode)
 *
 * Dalam mode test, ini endpoint akan menghasilkan Snap Token palsu
 * Frontend akan menampilkan pembayaran Midtrans palsu
 * Webhook akan menerima notifikasi dan mengupdate status otomatis
 */

/**
 * Simulasi Snap Token response dari Midtrans
 */
function generateMockSnapToken(orderNumber: string, amount: number) {
  // Generate pseudo Snap Token untuk testing
  // Dalam mode produksi, token ini tidak valid untuk Midtrans
  const timestamp = Date.now();
  return `VT-TEST-${timestamp}-${orderNumber}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { orderNumber, amount, customerName, customerEmail, items } = body;

    console.log('Payment create request:', {
      orderNumber,
      amount,
      customerName,
      customerEmail,
      items: items?.length || 0,
    });

    // Validasi input
    if (!orderNumber || !amount || amount <= 0) {
      return NextResponse.json({
        status: 'error',
        message: 'Order number dan amount harus diisi',
      });
    }

    // Generate mock Snap Token
    const snapToken = generateMockSnapToken(orderNumber, amount);
    const redirectUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/admin/pesanan`;

    return NextResponse.json({
      status: 'success',
      data: {
        order_number: orderNumber,
        snap_token: snapToken,
        redirect_url: redirectUrl,
        mock_payment: true, // Flag untuk menandai ini adalah mode test
        amount,
        currency: 'IDR',
        customer_name: customerName,
        customer_email: customerEmail,
        items_count: items?.length || 0,
      },
    });
  } catch (error) {
    console.error('Payment create error:', error);

    return NextResponse.json({
      status: 'error',
      message: 'Gagal membuat pembayaran',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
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
