import {
  Store,
  MapPin,
  Clock,
  ShieldCheck,
  Truck,
  Users,
  Heart,
  Star,
  Package,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const values = [
  {
    icon: ShieldCheck,
    title: 'Kualitas Terjamin',
    description: 'Semua produk kami langsung dari distributor resmi dengan jaminan keaslian 100%.',
  },
  {
    icon: Heart,
    title: 'Pelayanan Terbaik',
    description: 'Kami mengutamakan kepuasan pelanggan dengan layanan yang ramah dan responsif.',
  },
  {
    icon: Truck,
    title: 'Pengiriman Cepat',
    description: 'Pesan sebelum jam 14:00 WIB, pesanan Anda akan dikirim di hari yang sama.',
  },
  {
    icon: Star,
    title: 'Harga Bersaing',
    description: 'Jaminan harga paling terjangkau untuk kebutuhan pokok di Situbondo.',
  },
];

const milestones = [
  { year: '2020', title: 'Toko Dibuka', description: 'Memulai perjalanan sebagai toko sembako di Situbondo.' },
  { year: '2022', title: 'Go Online', description: 'Meluncurkan platform online untuk mempermudah pelanggan.' },
  { year: '2024', title: '1000+ Pelanggan', description: 'Dipercaya lebih dari 1000 pelanggan setia.' },
  { year: '2025', title: 'Ekspansi Produk', description: 'Memperluas katalog ke 500+ produk kebutuhan harian.' },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-linear-to-br from-primary/5 via-background to-orange-50/50 dark:from-background dark:to-background py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <Store className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Tentang <span className="text-primary">Pusat Sembako Situbondo</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Toko sembako terpercaya yang melayani kebutuhan pokok masyarakat Situbondo
              dengan harga terjangkau dan pelayanan terbaik sejak 2020.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl space-y-6 text-center">
            <h2 className="text-2xl font-bold">Cerita Kami</h2>
            <p className="text-muted-foreground leading-relaxed">
              Pusat Sembako Situbondo bermula dari semangat sederhana: menyediakan kebutuhan pokok
              berkualitas dengan harga yang adil untuk semua kalangan. Berawal dari toko kecil
              di Situbondo, kami terus bertumbuh berkat kepercayaan pelanggan setia kami.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Kini, kami hadir secara online untuk memberikan kemudahan berbelanja. Anda bisa
              memesan beras, minyak goreng, gula, tepung, dan ratusan kebutuhan pokok lainnya
              dari rumah. Kami antar langsung ke pintu rumah Anda di area Situbondo.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-muted/30 py-20 border-y">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-12">Nilai-Nilai Kami</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <Card key={v.title} className="border-none shadow-sm text-center">
                <CardContent className="flex flex-col items-center p-8">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                    <v.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground">{v.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 text-center">
            <div>
              <Package className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-3xl font-bold">500+</p>
              <p className="text-sm text-muted-foreground">Produk Tersedia</p>
            </div>
            <div>
              <Users className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-3xl font-bold">2.000+</p>
              <p className="text-sm text-muted-foreground">Pelanggan</p>
            </div>
            <div>
              <Star className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-3xl font-bold">4.9</p>
              <p className="text-sm text-muted-foreground">Rating</p>
            </div>
            <div>
              <Truck className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-3xl font-bold">5.000+</p>
              <p className="text-sm text-muted-foreground">Pesanan Terkirim</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-muted/30 py-20 border-y">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-12">Perjalanan Kami</h2>
          <div className="mx-auto max-w-2xl space-y-8">
            {milestones.map((m, i) => (
              <div key={m.year} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                    {i + 1}
                  </div>
                  {i < milestones.length - 1 && <div className="flex-1 w-px bg-border mt-2" />}
                </div>
                <div className="pb-8">
                  <span className="text-sm font-medium text-primary">{m.year}</span>
                  <h3 className="font-semibold mt-1">{m.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{m.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">Lokasi Toko</h2>
          <div className="flex items-center justify-center gap-2 text-muted-foreground mb-8">
            <MapPin className="h-5 w-5" />
            <span>Jl. Basuki Rahmat No. 123, Situbondo, Jawa Timur 68312</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Clock className="h-5 w-5" />
            <span>Buka Setiap Hari: 08:00 – 21:00 WIB</span>
          </div>
        </div>
      </section>
    </div>
  );
}
