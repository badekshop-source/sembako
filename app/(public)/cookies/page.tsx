import { Cookie } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function CookiesPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="text-center mb-12">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
          <Cookie className="h-7 w-7 text-primary" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Kebijakan Cookies</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Terakhir diperbarui: 1 Maret 2026
        </p>
      </div>

      <Card>
        <CardContent className="prose prose-sm prose-neutral dark:prose-invert max-w-none p-8">
          <h2>Apa itu Cookies?</h2>
          <p>
            Cookies adalah file kecil yang disimpan di perangkat Anda saat mengunjungi website kami.
            Cookies membantu kami memberikan pengalaman yang lebih baik saat Anda menjelajah website.
          </p>

          <h2>Jenis Cookies yang Kami Gunakan</h2>

          <h3>1. Cookies Esensial</h3>
          <p>
            Diperlukan agar website berfungsi dengan baik. Termasuk cookies untuk login,
            keranjang belanja, dan keamanan. Cookies ini tidak dapat dinonaktifkan.
          </p>

          <h3>2. Cookies Fungsional</h3>
          <p>
            Mengingat preferensi Anda seperti bahasa, lokasi, dan pengaturan tampilan
            untuk memberikan pengalaman yang lebih personal.
          </p>

          <h3>3. Cookies Analitik</h3>
          <p>
            Membantu kami memahami bagaimana pengunjung berinteraksi dengan website,
            halaman mana yang paling sering dikunjungi, dan bagaimana kami dapat
            meningkatkan layanan.
          </p>

          <h2>Mengelola Cookies</h2>
          <p>
            Anda dapat mengontrol dan menghapus cookies melalui pengaturan browser Anda.
            Perlu diingat bahwa menonaktifkan cookies tertentu dapat mempengaruhi
            fungsionalitas website.
          </p>

          <h2>Kontak</h2>
          <p>
            Jika ada pertanyaan tentang kebijakan cookies kami, hubungi:
            <br />
            Email: info@sembakositubondo.com
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
