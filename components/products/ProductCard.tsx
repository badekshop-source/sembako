"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Plus, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";
import {
  calculatePriceDetails,
  formatPrice,
} from "@/lib/pricing/calculate-price";
import type { Product } from "@/types";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
  showAddToCart?: boolean;
  showQuickView?: boolean;
}

export function ProductCard({
  product,
  showAddToCart = true,
  showQuickView = true,
}: ProductCardProps) {
  const { addItem } = useCart();
  const { user } = useAuth();

  const pricing = calculatePriceDetails(product, user);
  const { images, name, stock, slug, isFeatured } = product;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (stock <= 0) {
      toast.error("Produk stok habis");
      return;
    }
    addItem(product);
    toast.success("Produk ditambahkan ke keranjang");
  };

  const rawImage = images?.[0];
  const imageUrl =
    !rawImage || rawImage.startsWith("/placeholder-")
      ? "/placeholder-product.svg"
      : rawImage;

  return (
    <Link href={`/produk/${slug}`}>
      <Card className="group overflow-hidden transition-all hover:shadow-lg">
        <div className="relative aspect-square overflow-hidden bg-muted">
          {/* Product Image */}
          <Image
            src={imageUrl}
            alt={name}
            fill
            unoptimized={imageUrl.endsWith(".svg")}
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {isFeatured && (
              <Badge variant="destructive" className="text-xs">
                Unggulan
              </Badge>
            )}
            {pricing.badges.includes("promo") && (
              <Badge className="bg-orange-500 hover:bg-orange-600 text-xs">
                Promo
              </Badge>
            )}
            {pricing.badges.includes("member") && (
              <Badge className="bg-green-500 hover:bg-green-600 text-xs">
                Member {pricing.discountPercentage}% OFF
              </Badge>
            )}
            {pricing.badges.includes("first_order") && (
              <Badge className="bg-yellow-500 hover:bg-yellow-600 text-xs">
                First Order 5% OFF
              </Badge>
            )}
          </div>

          {/* Out of Stock Overlay */}
          {stock <= 0 && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <Badge variant="destructive" className="text-sm px-3 py-1">
                Stok Habis
              </Badge>
            </div>
          )}

          {/* Quick Add Button */}
          {showAddToCart && stock > 0 && (
            <Button
              size="icon"
              className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={handleAddToCart}
            >
              <Plus className="h-4 w-4" />
            </Button>
          )}
        </div>

        <CardContent className="p-4">
          {/* Product Name */}
          <h3 className="font-medium line-clamp-2 mb-2 group-hover:text-primary transition-colors">
            {name}
          </h3>

          {/* Price */}
          <div className="flex items-baseline gap-2">
            {pricing.originalPrice > pricing.finalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(pricing.originalPrice)}
              </span>
            )}
            <span className="font-bold text-lg text-primary">
              {formatPrice(pricing.finalPrice)}
            </span>
          </div>

          {/* Stock Info */}
          {stock <= 5 && stock > 0 && (
            <p className="text-xs text-orange-500 mt-1">Stok tersisa {stock}</p>
          )}

          {/* Rating (if available) */}
          {/* <div className="flex items-center gap-1 mt-2">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span className="text-xs text-muted-foreground">4.5 (12)</span>
          </div> */}
        </CardContent>

        <CardFooter className="p-4 pt-0">
          {/* Add to Cart Button (Mobile) */}
          {showAddToCart && stock > 0 && (
            <Button
              className="w-full md:hidden"
              size="sm"
              onClick={handleAddToCart}
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              Tambah
            </Button>
          )}
        </CardFooter>
      </Card>
    </Link>
  );
}

export function ProductCardSkeleton() {
  return (
    <Card>
      <Skeleton className="aspect-square w-full" />
      <CardContent className="p-4 space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-6 w-1/2 mt-4" />
      </CardContent>
    </Card>
  );
}
