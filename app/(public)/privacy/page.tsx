import { Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="text-center mb-12">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
          <Shield className="h-7 w-7 text-primary" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Kebijakan Privasi</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Terakhir diperbarui: 1 Maret 2026
        </p>
      </div>

      <Card>
        <CardContent className="prose prose-sm prose-neutral dark:prose-invert max-w-none p-8">
          <h2>1. Informasi yang Kami Kumpulkan</h2>
          <p>Kami mengumpulkan informasi berikut saat Anda menggunakan layanan kami:</p>
          <ul>
            <li><strong>Data pribadi:</strong> Nama, email, nomor telepon, alamat pengiriman</li>
            <li><strong>Data transaksi:</strong> Riwayat pesanan, metode pembayaran (tanpa detail kartu)</li>
            <li><strong>Data teknis:</strong> Alamat IP, jenis browser, halaman yang dikunjungi</li>
          </ul>

          <h2>2. Penggunaan Informasi</h2>
          <p>Informasi Anda digunakan untuk:</p>
          <ul>
            <li>Memproses dan mengirimkan pesanan</li>
            <li>Mengirimkan notifikasi status pesanan</li>
            <li>Memberikan dukungan pelanggan</li>
            <li>Mengirimkan informasi promo (dengan persetujuan Anda)</li>
            <li>Meningkatkan layanan dan pengalaman pengguna</li>
          </ul>

          <h2>3. Perlindungan Data</h2>
          <p>
            Kami menggunakan standar keamanan industri untuk melindungi data Anda,
            termasuk enkripsi SSL untuk semua transaksi dan akses terbatas ke data pribadi.
          </p>

          <h2>4. Pembagian Informasi</h2>
          <p>Kami tidak menjual data pribadi Anda. Informasi hanya dibagikan kepada:</p>
          <ul>
            <li>Penyedia layanan pembayaran (Midtrans) untuk memproses transaksi</li>
            <li>Pihak pengiriman untuk mengantarkan pesanan</li>
            <li>Otoritas hukum jika diwajibkan oleh peraturan perundang-undangan</li>
          </ul>

          <h2>5. Hak Pengguna</h2>
          <p>Anda berhak untuk:</p>
          <ul>
            <li>Mengakses dan mengubah data pribadi Anda</li>
            <li>Meminta penghapusan akun dan data</li>
            <li>Membatalkan langganan email/newsletter</li>
            <li>Menolak penggunaan data untuk tujuan pemasaran</li>
          </ul>

          <h2>6. Cookies</h2>
          <p>
            Kami menggunakan cookies untuk meningkatkan pengalaman pengguna. Lihat
            Kebijakan Cookies kami untuk informasi lebih lengkap.
          </p>

          <h2>7. Perubahan Kebijakan</h2>
          <p>
            Kebijakan ini dapat diperbarui sewaktu-waktu. Perubahan signifikan akan
            diberitahukan melalui email atau notifikasi di website.
          </p>

          <h2>8. Kontak</h2>
          <p>
            Untuk pertanyaan terkait privasi, hubungi kami di:
            <br />
            Email: info@sembakositubondo.com
            <br />
            Telepon: 0338-123456
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
