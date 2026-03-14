"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Truck,
  ShieldCheck,
  Clock,
  Tag,
  ArrowRight,
  Star,
  Package,
  MapPin,
  Percent,
  Users,
  Sparkles,
  Store,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ProductCard } from "@/components/products/ProductCard";
import type { Product, Category } from "@/types";
import { useStoreInfo } from "@/hooks/useStoreInfo";

/* ------------------------------------------------------------------ */
/*  Static Data                                                        */
/* ------------------------------------------------------------------ */

const features = [
  {
    icon: Truck,
    title: "Pengiriman Cepat",
    description: "Pesan sebelum jam 14:00, dikirim hari yang sama.",
    color: "bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400",
  },
  {
    icon: ShieldCheck,
    title: "Produk Berkualitas",
    description: "100% original langsung dari distributor resmi.",
    color: "bg-green-50 text-green-600 dark:bg-green-950 dark:text-green-400",
  },
  {
    icon: Clock,
    title: "Buka Setiap Hari",
    description: "Layanan 08:00 – 21:00 WIB, termasuk hari libur.",
    color:
      "bg-purple-50 text-purple-600 dark:bg-purple-950 dark:text-purple-400",
  },
  {
    icon: Tag,
    title: "Harga Terjangkau",
    description: "Jaminan harga paling bersaing di Situbondo.",
    color:
      "bg-orange-50 text-orange-600 dark:bg-orange-950 dark:text-orange-400",
  },
];

const stats = [
  { value: "500+", label: "Produk Tersedia", icon: Package },
  { value: "2.000+", label: "Pelanggan Puas", icon: Users },
  { value: "4.9", label: "Rating Pelanggan", icon: Star },
  { value: "Rp 0", label: "Ongkir ≥ Rp 150rb", icon: Truck },
];

const testimonials = [
  {
    name: "Siti Aminah",
    location: "Panji, Situbondo",
    rating: 5,
    comment:
      "Belanja sembako jadi gampang banget! Tinggal pesan, langsung diantar ke rumah. Harganya juga lebih murah dari toko sebelah.",
  },
  {
    name: "Hasan Basri",
    location: "Panarukan, Situbondo",
    rating: 5,
    comment:
      "Saya pelanggan tetap sudah 6 bulan. Kualitas produknya selalu bagus dan pengiriman tepat waktu. Recommended!",
  },
  {
    name: "Dewi Rahayu",
    location: "Situbondo Kota",
    rating: 5,
    comment:
      "Gratis ongkir untuk belanja di atas Rp 150rb itu mantap! Apalagi ada diskon member, jadi makin hemat.",
  },
];

const promoHighlights = [
  {
    icon: Percent,
    title: "Diskon Member",
    description: "Daftar akun & nikmati harga khusus member di setiap belanja.",
    cta: "Daftar Sekarang",
    href: "/register",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: Truck,
    title: "Gratis Ongkir",
    description:
      "Belanja minimal Rp 150.000, ongkos kirim GRATIS ke area Situbondo.",
    cta: "Mulai Belanja",
    href: "/produk",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: Sparkles,
    title: "Diskon Pembelian Pertama",
    description:
      "Belum pernah belanja? Dapatkan diskon 5% untuk pesanan pertama Anda.",
    cta: "Belanja Sekarang",
    href: "/produk",
    gradient: "from-violet-500 to-purple-500",
  },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function ProductSkeleton() {
  return (
    <Card className="overflow-hidden">
      <Skeleton className="aspect-square w-full" />
      <CardContent className="space-y-3 p-4">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-8 w-full" />
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Component                                                     */
/* ------------------------------------------------------------------ */

export default function LandingPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { storeName } = useStoreInfo();

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      try {
        const [catRes, prodRes] = await Promise.all([
          fetch("/api/categories?active=true").then((r) => r.json()),
          fetch("/api/products?featured=true&limit=8").then((r) => r.json()),
        ]);
        setCategories(catRes.categories ?? []);
        setProducts(prodRes.products ?? []);
      } catch {
        // fail silently – sections will show empty state
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  return (
    <>
      {/* ============================================================ */}
      {/*  HERO                                                        */}
      {/* ============================================================ */}
      <section className="relative isolate overflow-hidden bg-linear-to-br from-orange-50 via-white to-green-50 dark:from-background dark:via-background dark:to-background">
        {/* decorative blobs */}
        <div className="pointer-events-none absolute -top-40 right-0 h-125 w-125 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-0 h-100 w-100 rounded-full bg-secondary/15 blur-3xl" />

        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <Badge
              variant="secondary"
              className="mb-6 gap-1.5 px-4 py-1.5 text-sm font-medium"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Gratis Ongkir untuk pembelian ≥ Rp 150.000
            </Badge>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Belanja{" "}
              <span className="bg-linear-to-r from-primary to-orange-500 bg-clip-text text-transparent">
                Sembako
              </span>{" "}
              Online, <br className="hidden sm:block" />
              Mudah &amp; Terjangkau
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
              {storeName} menyediakan beras, minyak, gula, dan ratusan kebutuhan
              pokok lainnya. Pesan dari rumah, kami antar ke pintu Anda.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link href="/produk">
                <Button
                  size="lg"
                  className="gap-2 text-base shadow-lg shadow-primary/25 transition-shadow hover:shadow-xl hover:shadow-primary/30"
                >
                  Mulai Belanja
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/register">
                <Button size="lg" variant="outline" className="gap-2 text-base">
                  Daftar &amp; Dapat Diskon
                </Button>
              </Link>
            </div>

            {/* Trust bar */}
            <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col items-center gap-1">
                  <s.icon className="mb-1 h-5 w-5 text-primary" />
                  <span className="text-2xl font-bold">{s.value}</span>
                  <span className="text-xs text-muted-foreground">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  FEATURES                                                    */}
      {/* ============================================================ */}
      <section className="border-y bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              Kenapa Belanja di{" "}
              <span className="text-primary">{storeName}</span>?
            </h2>
            <p className="mt-3 text-muted-foreground">
              Kami mengutamakan kualitas, kecepatan, dan harga terbaik untuk
              Anda.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <Card
                key={f.title}
                className="group border-none shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <CardContent className="flex flex-col items-center p-8 text-center">
                  <div
                    className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${f.color} transition-transform group-hover:scale-110`}
                  >
                    <f.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {f.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CATEGORIES                                                  */}
      {/* ============================================================ */}
      {categories.length > 0 && (
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="mb-10 flex items-end justify-between">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">
                  Kategori Produk
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Temukan kebutuhan pokok harian Anda
                </p>
              </div>
              <Link
                href="/produk"
                className="hidden items-center gap-1 text-sm font-medium text-primary hover:underline sm:flex"
              >
                Lihat Semua <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {categories.slice(0, 6).map((cat) => (
                <Link key={cat.id} href={`/produk?category=${cat.slug}`}>
                  <Card className="group cursor-pointer overflow-hidden border transition-all hover:-translate-y-1 hover:shadow-md">
                    <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Store className="h-7 w-7" />
                      </div>
                      <span className="text-sm font-medium">{cat.name}</span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            <div className="mt-6 text-center sm:hidden">
              <Link href="/produk">
                <Button variant="outline" size="sm" className="gap-1">
                  Lihat Semua Kategori <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================ */}
      {/*  PROMO HIGHLIGHTS                                            */}
      {/* ============================================================ */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              Promo &amp; Keuntungan
            </h2>
            <p className="mt-3 text-muted-foreground">
              Nikmati berbagai penawaran menarik setiap hari
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {promoHighlights.map((promo) => (
              <Card
                key={promo.title}
                className="group relative overflow-hidden border-none shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className={`absolute inset-0 bg-linear-to-br ${promo.gradient} opacity-[0.06] transition-opacity group-hover:opacity-[0.10]`}
                />
                <CardContent className="relative flex flex-col items-start gap-4 p-8">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br ${promo.gradient} text-white shadow-lg`}
                  >
                    <promo.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="mb-1 text-lg font-semibold">
                      {promo.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {promo.description}
                    </p>
                  </div>
                  <Link href={promo.href}>
                    <Button
                      variant="link"
                      className="h-auto gap-1 p-0 text-sm font-medium"
                    >
                      {promo.cta} <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  FEATURED PRODUCTS                                           */}
      {/* ============================================================ */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">
                Produk Unggulan
              </h2>
              <p className="mt-2 text-muted-foreground">
                Pilihan terbaik minggu ini dari toko kami
              </p>
            </div>
            <Link
              href="/produk"
              className="hidden items-center gap-1 text-sm font-medium text-primary hover:underline sm:flex"
            >
              Lihat Semua Produk <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <ProductSkeleton key={i} />
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <Package className="mb-4 h-12 w-12 text-muted-foreground/50" />
                <h3 className="mb-1 text-lg font-medium">
                  Belum Ada Produk Unggulan
                </h3>
                <p className="text-sm text-muted-foreground">
                  Produk unggulan akan segera ditampilkan di sini.
                </p>
              </CardContent>
            </Card>
          )}

          <div className="mt-8 text-center sm:hidden">
            <Link href="/produk">
              <Button variant="outline" className="gap-1">
                Lihat Semua Produk <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  TESTIMONIALS                                                */}
      {/* ============================================================ */}
      <section className="border-y bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              Apa Kata Pelanggan Kami?
            </h2>
            <p className="mt-3 text-muted-foreground">
              Ribuan pelanggan sudah merasakan kemudahan belanja bersama kami
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <Card key={t.name} className="border-none shadow-sm">
                <CardContent className="flex flex-col gap-4 p-8">
                  {/* Stars */}
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>

                  <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                    &ldquo;{t.comment}&rdquo;
                  </p>

                  <div className="flex items-center gap-3 pt-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{t.name}</p>
                      <p className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" /> {t.location}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CTA                                                         */}
      {/* ============================================================ */}
      <section className="relative isolate overflow-hidden bg-primary py-20 text-primary-foreground">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="container relative mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Siap Belanja Lebih Hemat?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/80">
            Daftar sekarang dan nikmati harga khusus member, gratis ongkir,
            serta promo-promo menarik setiap minggunya.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/produk">
              <Button
                size="lg"
                variant="secondary"
                className="gap-2 text-base shadow-lg"
              >
                Mulai Belanja
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/register">
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-primary-foreground/30 text-base text-primary-foreground hover:bg-primary-foreground/10"
              >
                Buat Akun Gratis
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
