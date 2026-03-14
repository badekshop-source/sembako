'use client';

import { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

const faqs = [
  {
    category: 'Pemesanan',
    questions: [
      {
        q: 'Bagaimana cara memesan produk?',
        a: 'Pilih produk yang diinginkan, tambahkan ke keranjang, lalu lanjutkan ke checkout. Isi data pengiriman dan pilih metode pembayaran. Setelah pembayaran berhasil, pesanan akan segera diproses.',
      },
      {
        q: 'Apakah ada minimal pembelian?',
        a: 'Tidak ada minimal pembelian. Anda bebas memesan berapapun jumlahnya. Namun, untuk mendapatkan gratis ongkos kirim, minimal belanja Rp 150.000.',
      },
      {
        q: 'Bagaimana cara membatalkan pesanan?',
        a: 'Anda dapat membatalkan pesanan selama status masih "Menunggu Pembayaran". Setelah pembayaran dikonfirmasi, hubungi customer service kami untuk proses pembatalan.',
      },
    ],
  },
  {
    category: 'Pengiriman',
    questions: [
      {
        q: 'Berapa lama waktu pengiriman?',
        a: 'Untuk area Situbondo, pengiriman dilakukan di hari yang sama jika pemesanan dilakukan sebelum jam 14:00 WIB. Pemesanan setelah jam 14:00 akan dikirim keesokan harinya.',
      },
      {
        q: 'Apakah bisa ambil sendiri di toko?',
        a: 'Ya! Kami menyediakan opsi "Ambil di Toko" saat checkout. Pesanan Anda akan disiapkan dan bisa diambil di toko kami di Jl. Basuki Rahmat No. 123, Situbondo.',
      },
      {
        q: 'Berapa ongkos kirim?',
        a: 'Ongkos kirim bervariasi tergantung lokasi. Gratis ongkir untuk pembelian minimal Rp 150.000 di area Situbondo.',
      },
    ],
  },
  {
    category: 'Pembayaran',
    questions: [
      {
        q: 'Metode pembayaran apa saja yang tersedia?',
        a: 'Kami menerima pembayaran via transfer bank (BCA, BRI, Mandiri, BNI), e-wallet (GoPay, OVO, DANA), dan kartu kredit/debit melalui Midtrans.',
      },
      {
        q: 'Apakah pembayaran aman?',
        a: 'Ya, semua pembayaran diproses melalui Midtrans yang sudah bersertifikasi PCI DSS. Data pembayaran Anda terlindungi dengan enkripsi SSL.',
      },
    ],
  },
  {
    category: 'Akun & Member',
    questions: [
      {
        q: 'Apa keuntungan menjadi member?',
        a: 'Member mendapatkan harga khusus (diskon member) di semua produk, akses promo eksklusif, dan tracking pesanan lebih mudah.',
      },
      {
        q: 'Bagaimana cara mendaftar?',
        a: 'Klik tombol "Daftar" di pojok kanan atas, isi nama, email, dan password. Verifikasi email Anda dan akun siap digunakan.',
      },
    ],
  },
  {
    category: 'Pengembalian',
    questions: [
      {
        q: 'Bagaimana kebijakan pengembalian barang?',
        a: 'Jika produk yang Anda terima rusak, cacat, atau tidak sesuai, hubungi kami dalam 24 jam setelah penerimaan. Kami akan mengganti atau mengembalikan dana Anda.',
      },
      {
        q: 'Berapa lama proses refund?',
        a: 'Proses refund memakan waktu 3-5 hari kerja setelah pengajuan disetujui. Dana akan dikembalikan ke metode pembayaran yang sama.',
      },
    ],
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-4 text-left text-sm font-medium hover:text-primary transition-colors"
      >
        <span>{q}</span>
        <ChevronDown
          className={`h-4 w-4 text-muted-foreground flex-shrink-0 ml-4 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      {isOpen && (
        <p className="pb-4 text-sm text-muted-foreground leading-relaxed">{a}</p>
      )}
    </div>
  );
}

export default function FAQPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
          <HelpCircle className="h-7 w-7 text-primary" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Pertanyaan Umum (FAQ)</h1>
        <p className="mt-3 text-muted-foreground">
          Temukan jawaban untuk pertanyaan yang sering diajukan
        </p>
      </div>

      {/* FAQ Sections */}
      <div className="space-y-6">
        {faqs.map((section) => (
          <Card key={section.category}>
            <CardContent className="p-6">
              <h2 className="font-semibold text-lg mb-2">{section.category}</h2>
              <div>
                {section.questions.map((faq) => (
                  <FAQItem key={faq.q} q={faq.q} a={faq.a} />
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Contact CTA */}
      <Card className="mt-10 border-none bg-muted/50">
        <CardContent className="flex flex-col items-center text-center p-8">
          <MessageCircle className="h-10 w-10 text-primary mb-4" />
          <h3 className="font-semibold text-lg mb-2">Masih ada pertanyaan?</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Hubungi tim customer service kami untuk bantuan lebih lanjut.
          </p>
          <Link href="/contact">
            <Button className="gap-2">
              <MessageCircle className="h-4 w-4" />
              Hubungi Kami
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
