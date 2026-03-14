import { ShoppingCart, CreditCard, Truck, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const steps = [
  {
    icon: ShoppingCart,
    step: 1,
    title: 'Pilih Produk',
    description: 'Jelajahi katalog produk kami, pilih produk yang Anda butuhkan, tentukan jumlah, lalu tambahkan ke keranjang belanja.',
  },
  {
    icon: CreditCard,
    step: 2,
    title: 'Checkout & Bayar',
    description: 'Isi data pengiriman, pilih metode pengiriman (antar atau ambil di toko), lalu pilih metode pembayaran dan selesaikan transaksi.',
  },
  {
    icon: Truck,
    step: 3,
    title: 'Pesanan Dikirim',
    description: 'Tim kami akan menyiapkan pesanan Anda dan mengirimkannya ke alamat tujuan. Lacak status pesanan melalui halaman Pesanan Saya.',
  },
  {
    icon: CheckCircle,
    step: 4,
    title: 'Terima & Nikmati',
    description: 'Terima pesanan di rumah Anda. Pastikan produk sesuai pesanan. Jika ada kendala, hubungi customer service kami.',
  },
];

export default function CaraPemesananPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tight">Cara Pemesanan</h1>
        <p className="mt-3 text-muted-foreground">
          Belanja di Sembako Situbondo sangat mudah! Ikuti 4 langkah sederhana berikut.
        </p>
      </div>

      <div className="space-y-6">
        {steps.map((s) => (
          <Card key={s.step}>
            <CardContent className="flex items-start gap-6 p-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 flex-shrink-0">
                <s.icon className="h-7 w-7 text-primary" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                    Langkah {s.step}
                  </span>
                </div>
                <h3 className="font-semibold text-lg">{s.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{s.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-10 bg-muted/50 border-none">
        <CardContent className="text-center p-8">
          <h3 className="font-semibold mb-2">Tips Belanja</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Pesan sebelum jam 14:00 WIB untuk pengiriman hari yang sama</li>
            <li>• Belanja minimal Rp 150.000 untuk gratis ongkir</li>
            <li>• Daftar sebagai member untuk mendapatkan harga khusus</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
