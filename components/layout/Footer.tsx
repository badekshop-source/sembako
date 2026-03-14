"use client";

import Link from "next/link";
import {
  Store,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useStoreInfo } from "@/hooks/useStoreInfo";

export function Footer() {
  const { storeName, storeAddress, storePhone, storeEmail, storeDescription } =
    useStoreInfo();

  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Store className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold">{storeName}</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {storeDescription ||
                "Toko sembako terpercaya. Kami menyediakan berbagai kebutuhan pokok dengan harga terjangkau dan kualitas terbaik."}
            </p>
            <div className="flex space-x-4">
              <Link
                href="#"
                className="text-muted-foreground hover:text-primary"
              >
                <Facebook className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="text-muted-foreground hover:text-primary"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="text-muted-foreground hover:text-primary"
              >
                <Youtube className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Tautan Cepat</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/produk"
                  className="text-muted-foreground hover:text-primary"
                >
                  Produk
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground hover:text-primary"
                >
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-muted-foreground hover:text-primary"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-muted-foreground hover:text-primary"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-semibold mb-4">Layanan Pelanggan</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/keranjang"
                  className="text-muted-foreground hover:text-primary"
                >
                  Keranjang
                </Link>
              </li>
              <li>
                <Link
                  href="/pesanan"
                  className="text-muted-foreground hover:text-primary"
                >
                  Pesanan Saya
                </Link>
              </li>
              <li>
                <Link
                  href="/cara-pemesanan"
                  className="text-muted-foreground hover:text-primary"
                >
                  Cara Pemesanan
                </Link>
              </li>
              <li>
                <Link
                  href="/pengiriman"
                  className="text-muted-foreground hover:text-primary"
                >
                  Informasi Pengiriman
                </Link>
              </li>
              <li>
                <Link
                  href="/returns"
                  className="text-muted-foreground hover:text-primary"
                >
                  Kebijakan Pengembalian
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold mb-4">Hubungi Kami</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">
                  {storeAddress ||
                    "Jl. Basuki Rahmat No. 123, Situbondo, Jawa Timur 68312"}
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                <span className="text-muted-foreground">
                  {storePhone || "0338-123456"}
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                <span className="text-muted-foreground">
                  {storeEmail || "info@sembakositubondo.com"}
                </span>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="pt-4">
              <p className="text-sm font-medium mb-2">Newsletter</p>
              <p className="text-xs text-muted-foreground mb-3">
                Dapatkan promo dan info terbaru
              </p>
              <form className="flex space-x-2">
                <Input
                  type="email"
                  placeholder="Email Anda"
                  className="flex-1 h-9 text-sm"
                />
                <Button type="submit" size="sm" className="h-9">
                  Daftar
                </Button>
              </form>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {storeName}. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <Link
              href="/terms"
              className="text-muted-foreground hover:text-primary"
            >
              Syarat & Ketentuan
            </Link>
            <Link
              href="/privacy"
              className="text-muted-foreground hover:text-primary"
            >
              Kebijakan Privasi
            </Link>
            <Link
              href="/cookies"
              className="text-muted-foreground hover:text-primary"
            >
              Kebijakan Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
