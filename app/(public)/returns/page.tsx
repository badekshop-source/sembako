import { RotateCcw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ReturnsPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="text-center mb-12">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
          <RotateCcw className="h-7 w-7 text-primary" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Kebijakan Pengembalian</h1>
        <p className="mt-3 text-muted-foreground">
          Kepuasan Anda adalah prioritas kami
        </p>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Syarat Pengembalian</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-3">
            <p>Kami menerima pengembalian barang dengan ketentuan:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Produk rusak atau cacat saat diterima</li>
              <li>Produk tidak sesuai dengan pesanan</li>
              <li>Produk kedaluwarsa saat diterima</li>
              <li>Jumlah produk tidak sesuai faktur pembelian</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Batas Waktu Pengajuan</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <p>Pengajuan pengembalian harus dilakukan <strong>dalam 24 jam</strong> setelah pesanan diterima.</p>
            <p>Sertakan foto/video produk yang bermasalah sebagai bukti saat menghubungi customer service kami.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Proses Pengembalian</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <ol className="list-decimal pl-5 space-y-2">
              <li>Hubungi customer service via WhatsApp atau email</li>
              <li>Sertakan nomor pesanan dan foto/video bukti</li>
              <li>Tim kami akan memverifikasi dalam 1x24 jam</li>
              <li>Jika disetujui, produk pengganti akan dikirim atau dana dikembalikan</li>
              <li>Proses refund memakan waktu 3-5 hari kerja</li>
            </ol>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Barang yang Tidak Dapat Dikembalikan</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <ul className="list-disc pl-5 space-y-1">
              <li>Produk yang sudah dibuka kemasannya (kecuali cacat produksi)</li>
              <li>Pengajuan melebihi batas waktu 24 jam</li>
              <li>Kerusakan akibat kelalaian pelanggan</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
