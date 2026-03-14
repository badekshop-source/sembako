import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Pusat Sembako Situbondo - Belanja Sembako Online Mudah & Murah",
  description:
    "Toko sembako online terpercaya di Situbondo. Belanja beras, minyak, gula, dan kebutuhan pokok lainnya dengan harga terjangkau. Pengiriman cepat dan aman.",
  keywords: [
    "sembako",
    "situbondo",
    "belanja online",
    "beras",
    "minyak",
    "gula",
    "kebutuhan pokok",
  ],
  openGraph: {
    title: "Pusat Sembako Situbondo",
    description:
      "Belanja sembako online mudah, murah, dan terpercaya di Situbondo",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
