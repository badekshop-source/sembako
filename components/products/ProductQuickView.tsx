"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ShoppingCart, Star } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";
import {
  calculatePriceDetails,
  formatPrice,
} from "@/lib/pricing/calculate-price";
import type { Product } from "@/types";
import { toast } from "sonner";

interface ProductQuickViewProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProductQuickView({
  product,
  open,
  onOpenChange,
}: ProductQuickViewProps) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const { user } = useAuth();

  if (!product) return null;

  const pricing = calculatePriceDetails(product, user);
  const { images, name, description, stock, unit } = product;
  const rawImage = images?.[0];
  const imageUrl =
    !rawImage || rawImage.startsWith("/placeholder-")
      ? "/placeholder-product.svg"
      : rawImage;

  const handleAddToCart = () => {
    if (stock <= 0) {
      toast.error("Produk stok habis");
      return;
    }

    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }

    toast.success(`${quantity}x ${name} ditambahkan ke keranjang`);
    onOpenChange(false);
    setQuantity(1);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl p-0 overflow-hidden">
        <button
          onClick={() => onOpenChange(false)}
          className="absolute right-4 top-4 z-10 rounded-full bg-background p-2 opacity-70 hover:opacity-100"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid md:grid-cols-2">
          {/* Product Image */}
          <div className="relative aspect-square md:aspect-auto bg-muted">
            <Image
              src={imageUrl}
              alt={name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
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

          {/* Product Info */}
          <div className="p-6 md:p-8 flex flex-col">
            <DialogHeader>
              <DialogTitle className="text-2xl">{name}</DialogTitle>
            </DialogHeader>

            <div className="flex items-baseline gap-2 mt-2">
              {pricing.originalPrice > pricing.finalPrice && (
                <span className="text-lg text-muted-foreground line-through">
                  {formatPrice(pricing.originalPrice)}
                </span>
              )}
              <span className="text-3xl font-bold text-primary">
                {formatPrice(pricing.finalPrice)}
              </span>
              <span className="text-muted-foreground">/{unit}</span>
            </div>

            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < 4
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted-foreground"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">(12 ulasan)</span>
            </div>

            <p className="text-muted-foreground mt-4 flex-1">{description}</p>

            {/* Stock Info */}
            {stock <= 5 && stock > 0 && (
              <p className="text-sm text-orange-500 mt-4">
                Stok tersisa {stock} - pesan segera!
              </p>
            )}
            {stock === 0 && (
              <p className="text-sm text-destructive mt-4">
                Maaf, produk ini sedang habis stok.
              </p>
            )}

            {/* Quantity Selector */}
            {stock > 0 && (
              <div className="mt-6">
                <Label className="text-sm font-medium">Jumlah</Label>
                <div className="flex items-center gap-4 mt-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-md border flex items-center justify-center hover:bg-muted transition-colors"
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <span className="text-lg font-medium w-12 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(stock, quantity + 1))}
                    className="w-10 h-10 rounded-md border flex items-center justify-center hover:bg-muted transition-colors"
                    disabled={quantity >= stock}
                  >
                    +
                  </button>
                  <span className="text-sm text-muted-foreground ml-4">
                    Tersisa {stock} {unit}
                  </span>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            {stock > 0 && (
              <div className="flex gap-3 mt-6">
                <Button className="flex-1" size="lg" onClick={handleAddToCart}>
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Tambah ke Keranjang
                </Button>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Label({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <p className={className}>{children}</p>;
}
