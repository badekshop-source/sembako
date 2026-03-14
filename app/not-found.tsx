import Link from 'next/link';
import { Store, SearchX } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <div className="mx-auto max-w-md">
        <div className="mb-6 flex items-center justify-center">
          <div className="relative">
            <SearchX className="h-24 w-24 text-muted-foreground/40" />
          </div>
        </div>

        <h1 className="text-6xl font-extrabold tracking-tight text-primary">404</h1>
        <h2 className="mt-4 text-2xl font-bold">Halaman Tidak Ditemukan</h2>
        <p className="mt-3 text-muted-foreground">
          Maaf, halaman yang Anda cari tidak tersedia atau sudah dipindahkan.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/">
            <Button size="lg" className="gap-2">
              <Store className="h-4 w-4" />
              Kembali ke Beranda
            </Button>
          </Link>
          <Link href="/produk">
            <Button size="lg" variant="outline">
              Lihat Produk
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
