"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ShoppingCart,
  Minus,
  Plus,
  Star,
  Share2,
  Truck,
  Shield,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";
import {
  calculatePriceDetails,
  formatPrice,
} from "@/lib/pricing/calculate-price";
import type { Product, Review } from "@/types";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductGrid } from "@/components/products/ProductGrid";
import { toast } from "sonner";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  const { addItem } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    fetchProduct();
  }, [slug]);

  const fetchProduct = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/products/${slug}`);
      if (!response.ok) {
        throw new Error("Product not found");
      }
      const data = await response.json();
      setProduct(data.product);
      setRelatedProducts(data.relatedProducts || []);
      setReviews(data.reviews || []);
    } catch (error) {
      console.error("Failed to fetch product:", error);
      setProduct(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!product) return;
    if (product.stock <= 0) {
      toast.error("Produk stok habis");
      return;
    }

    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    toast.success(`${quantity}x ${product.name} ditambahkan ke keranjang`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    window.location.href = "/checkout";
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product?.name,
          url: window.location.href,
        });
      } catch (error) {
        console.error("Failed to share:", error);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link disalin ke clipboard");
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-1/2">
            <div className="aspect-square bg-muted rounded-lg animate-pulse" />
          </div>
          <div className="lg:w-1/2 space-y-4">
            <div className="h-8 bg-muted rounded animate-pulse" />
            <div className="h-24 bg-muted rounded animate-pulse" />
            <div className="h-12 bg-muted rounded animate-pulse" />
            <div className="h-16 bg-muted rounded animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Produk tidak ditemukan</h1>
        <Link href="/produk">
          <Button>Kembali ke Produk</Button>
        </Link>
      </div>
    );
  }

  const pricing = calculatePriceDetails(product, user);
  const { images, name, description, stock, unit, category, minOrderQuantity } =
    product;
  const rawImage = images?.[selectedImageIndex];
  const imageUrl =
    !rawImage || rawImage.startsWith("/placeholder-")
      ? "/placeholder-product.svg"
      : rawImage;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <Link href="/">Beranda</Link>
        <span>/</span>
        <Link href="/produk">Produk</Link>
        <span>/</span>
        {category && (
          <>
            <Link href={`/produk?category=${category.id}`}>
              {category.name}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="text-foreground">{name}</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-8 mb-12">
        {/* Product Images */}
        <div className="lg:w-1/2 space-y-4">
          {/* Main Image */}
          <div className="relative aspect-square bg-muted rounded-lg overflow-hidden">
            <Image
              src={imageUrl}
              alt={name}
              fill
              unoptimized={imageUrl.endsWith(".svg")}
              className="object-cover"
              priority
            />
            {pricing.badges.length > 0 && (
              <div className="absolute top-4 left-4 flex flex-col gap-1">
                {pricing.badges.includes("promo") && (
                  <Badge variant="destructive">Promo</Badge>
                )}
                {pricing.badges.includes("member") && (
                  <Badge className="bg-green-500 hover:bg-green-600">
                    Member {pricing.discountPercentage}% OFF
                  </Badge>
                )}
                {pricing.badges.includes("first_order") && (
                  <Badge className="bg-yellow-500 hover:bg-yellow-600">
                    First Order 5% OFF
                  </Badge>
                )}
              </div>
            )}
          </div>

          {/* Thumbnail Images */}
          {images && images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`relative aspect-square rounded-md overflow-hidden border-2 transition-colors ${
                    selectedImageIndex === index
                      ? "border-primary"
                      : "border-transparent hover:border-muted-foreground"
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${name} ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="lg:w-1/2 space-y-6">
          {/* Name & Category */}
          <div>
            {category && (
              <Link
                href={`/produk?category=${category.id}`}
                className="text-sm text-primary hover:underline"
              >
                {category.name}
              </Link>
            )}
            <h1 className="text-3xl font-bold mt-2">{name}</h1>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < 4
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-muted-foreground"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              4.5 ({reviews.length} ulasan)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            {pricing.originalPrice > pricing.finalPrice && (
              <span className="text-xl text-muted-foreground line-through">
                {formatPrice(pricing.originalPrice)}
              </span>
            )}
            <span className="text-4xl font-bold text-primary">
              {formatPrice(pricing.finalPrice)}
            </span>
            <span className="text-muted-foreground">/{unit}</span>
          </div>

          {/* Stock Info */}
          <div className="flex items-center gap-2">
            <span
              className={`text-sm font-medium ${
                stock <= 5 ? "text-orange-500" : "text-green-600"
              }`}
            >
              {stock > 0 ? `Stok tersisa ${stock} ${unit}` : "Stok Habis"}
            </span>
            {stock <= 5 && stock > 0 && (
              <Badge variant="destructive" className="text-xs">
                Terbatas
              </Badge>
            )}
          </div>

          <Separator />

          {/* Description */}
          <div>
            <h3 className="font-semibold mb-2">Deskripsi</h3>
            <p className="text-muted-foreground whitespace-pre-line">
              {description}
            </p>
          </div>

          <Separator />

          {/* Quantity Selector */}
          {stock > 0 && (
            <div>
              <label className="text-sm font-medium">Jumlah</label>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center border rounded-md">
                  <button
                    onClick={() =>
                      setQuantity(Math.max(minOrderQuantity, quantity - 1))
                    }
                    className="w-10 h-10 flex items-center justify-center hover:bg-muted transition-colors"
                    disabled={quantity <= minOrderQuantity}
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-16 text-center font-medium">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(stock, quantity + 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-muted transition-colors"
                    disabled={quantity >= stock}
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <span className="text-sm text-muted-foreground">
                  Min. pesan {minOrderQuantity} {unit}
                </span>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          {stock > 0 ? (
            <div className="flex gap-3">
              <Button className="flex-1" size="lg" onClick={handleAddToCart}>
                <ShoppingCart className="h-5 w-5 mr-2" />
                Tambah ke Keranjang
              </Button>
              <Button
                className="flex-1"
                size="lg"
                variant="secondary"
                onClick={handleBuyNow}
              >
                Beli Sekarang
              </Button>
              <Button size="lg" variant="outline" onClick={handleShare}>
                <Share2 className="h-5 w-5" />
              </Button>
            </div>
          ) : (
            <Button className="w-full" size="lg" disabled>
              Stok Habis
            </Button>
          )}

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4">
            <div className="flex items-center gap-3 text-sm">
              <Truck className="h-5 w-5 text-primary" />
              <div>
                <p className="font-medium">Pengiriman Cepat</p>
                <p className="text-muted-foreground">Kirim di hari yang sama</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Shield className="h-5 w-5 text-primary" />
              <div>
                <p className="font-medium">Jaminan Kualitas</p>
                <p className="text-muted-foreground">Produk segar & terjamin</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <RefreshCw className="h-5 w-5 text-primary" />
              <div>
                <p className="font-medium">Garansi Retur</p>
                <p className="text-muted-foreground">7 hari garansi</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-12">
        <Tabs defaultValue="description">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="description">Deskripsi</TabsTrigger>
            <TabsTrigger value="reviews">Ulasan ({reviews.length})</TabsTrigger>
            <TabsTrigger value="delivery">Pengiriman</TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="mt-6">
            <div className="prose max-w-none">
              <h3 className="text-xl font-semibold mb-4">Tentang Produk</h3>
              <p className="text-muted-foreground">{description}</p>
            </div>
          </TabsContent>
          <TabsContent value="reviews" className="mt-6">
            <div className="space-y-6">
              {reviews.length > 0 ? (
                reviews.map((review) => (
                  <div key={review.id} className="border-b pb-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{review.user?.name}</span>
                        {review.isVerified && (
                          <Badge variant="secondary" className="text-xs">
                            Terverifikasi
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-muted-foreground"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    {review.comment && (
                      <p className="text-muted-foreground">{review.comment}</p>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground text-center py-8">
                  Belum ada ulasan untuk produk ini.
                </p>
              )}
            </div>
          </TabsContent>
          <TabsContent value="delivery" className="mt-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Informasi Pengiriman</h3>
              <div className="space-y-2 text-muted-foreground">
                <p>
                  • Pengiriman dilakukan pada hari yang sama untuk pesanan
                  sebelum jam 14:00
                </p>
                <p>
                  • Area pengiriman mencakup wilayah Situbondo dan sekitarnya
                </p>
                <p>
                  • Pesanan dengan nilai Rp 150.000 atau lebih mendapatkan
                  gratis ongkir
                </p>
                <p>• Opsi pengambilan di toko tersedia</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Produk Terkait</h2>
          <ProductGrid products={relatedProducts} />
        </div>
      )}
    </div>
  );
}
