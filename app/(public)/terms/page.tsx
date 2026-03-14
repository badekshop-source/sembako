import { FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="text-center mb-12">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
          <FileText className="h-7 w-7 text-primary" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Syarat & Ketentuan</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Terakhir diperbarui: 1 Maret 2026
        </p>
      </div>

      <Card>
        <CardContent className="prose prose-sm prose-neutral dark:prose-invert max-w-none p-8">
          <h2>1. Ketentuan Umum</h2>
          <p>
            Dengan mengakses dan menggunakan website sembakositubondo.com, Anda menyetujui
            untuk terikat oleh syarat dan ketentuan berikut. Jika Anda tidak menyetujui
            syarat ini, mohon untuk tidak menggunakan layanan kami.
          </p>

          <h2>2. Akun Pengguna</h2>
          <p>
            Anda bertanggung jawab untuk menjaga kerahasiaan akun dan password Anda.
            Segala aktivitas yang dilakukan melalui akun Anda menjadi tanggung jawab Anda.
            Anda wajib memberikan informasi yang akurat dan terkini saat mendaftar.
          </p>

          <h2>3. Pemesanan & Pembayaran</h2>
          <p>
            Semua harga yang tertera di website dalam mata uang Rupiah (IDR) dan sudah
            termasuk pajak. Harga dapat berubah sewaktu-waktu tanpa pemberitahuan sebelumnya.
            Pesanan yang sudah dibayar tidak dapat dibatalkan kecuali memenuhi syarat pengembalian.
          </p>

          <h2>4. Pengiriman</h2>
          <p>
            Kami berusaha mengirim pesanan sesuai estimasi waktu yang diberikan. Namun,
            keterlambatan dapat terjadi karena faktor di luar kendali kami. Risiko atas
            barang beralih kepada pembeli setelah barang diterima.
          </p>

          <h2>5. Pengembalian & Refund</h2>
          <p>
            Kebijakan pengembalian kami berlaku sesuai dengan yang tertera di halaman
            Kebijakan Pengembalian. Refund akan diproses dalam 3-5 hari kerja setelah
            pengajuan disetujui.
          </p>

          <h2>6. Hak Kekayaan Intelektual</h2>
          <p>
            Seluruh konten di website ini termasuk logo, teks, gambar, dan desain adalah
            milik Pusat Sembako Situbondo dan dilindungi oleh hukum hak cipta Indonesia.
          </p>

          <h2>7. Batasan Tanggung Jawab</h2>
          <p>
            Kami tidak bertanggung jawab atas kerugian tidak langsung yang timbul dari
            penggunaan layanan kami. Tanggung jawab maksimal kami terbatas pada nilai
            transaksi yang bersangkutan.
          </p>

          <h2>8. Perubahan Ketentuan</h2>
          <p>
            Kami berhak mengubah syarat dan ketentuan ini sewaktu-waktu. Perubahan akan
            berlaku segera setelah dipublikasikan di halaman ini.
          </p>

          <h2>9. Hukum yang Berlaku</h2>
          <p>
            Syarat dan ketentuan ini tunduk pada hukum Republik Indonesia. Segala
            sengketa akan diselesaikan melalui musyawarah, dan jika tidak tercapai,
            melalui Pengadilan Negeri Situbondo.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
