import { Truck, Clock, MapPin, Package } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function PengirimanPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tight">Informasi Pengiriman</h1>
        <p className="mt-3 text-muted-foreground">
          Ketahui lebih lanjut tentang layanan pengiriman kami
        </p>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-lg">Area Pengiriman</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <p>Kami melayani pengiriman ke seluruh area Kabupaten Situbondo, Jawa Timur, meliputi:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Situbondo Kota, Panji, Panarukan</li>
              <li>Besuki, Suboh, Kendit</li>
              <li>Asembagus, Jatibanteng, Banyuputih</li>
              <li>Dan kecamatan lainnya di Kabupaten Situbondo</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-lg">Waktu Pengiriman</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <ul className="space-y-2">
              <li><strong>Pesan sebelum 14:00 WIB:</strong> Dikirim hari yang sama (same-day delivery)</li>
              <li><strong>Pesan setelah 14:00 WIB:</strong> Dikirim keesokan harinya</li>
              <li><strong>Hari libur nasional:</strong> Pengiriman tetap beroperasi (jam terbatas)</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Truck className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-lg">Biaya Pengiriman</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <ul className="space-y-2">
              <li><strong>Gratis ongkir:</strong> Untuk pembelian minimal Rp 150.000</li>
              <li><strong>Area Situbondo Kota:</strong> Rp 5.000 - Rp 10.000</li>
              <li><strong>Area kecamatan lain:</strong> Rp 10.000 - Rp 25.000</li>
            </ul>
            <p className="pt-2">Biaya pengiriman dihitung otomatis saat checkout berdasarkan lokasi Anda.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Package className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-lg">Ambil di Toko</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <p>Anda juga dapat memilih opsi &quot;Ambil di Toko&quot; saat checkout:</p>
            <ul className="space-y-1">
              <li>• Gratis biaya pengiriman</li>
              <li>• Pesanan disiapkan dalam 1-2 jam</li>
              <li>• Ambil di: Jl. Basuki Rahmat No. 123, Situbondo</li>
              <li>• Jam operasional: 08:00 - 21:00 WIB</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
