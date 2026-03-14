'use client';

import { ShoppingBag, Truck, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useCart } from '@/hooks/useCart';
import { formatPrice, calculateSubtotal, calculateFreeShippingProgress, isFreeShipping } from '@/lib/pricing/calculate-price';

interface CartSummaryProps {
  showCheckoutButton?: boolean;
  deliveryCost?: number;
  discountAmount?: number;
}

export function CartSummary({
  showCheckoutButton = true,
  deliveryCost = 0,
  discountAmount = 0,
}: CartSummaryProps) {
  const { items } = useCart();

  const subtotal = calculateSubtotal(items);
  const total = Math.max(0, subtotal + deliveryCost - discountAmount);
  const freeShippingProgress = calculateFreeShippingProgress(subtotal);
  const qualifiesForFreeShipping = isFreeShipping(subtotal);

  if (items.length === 0) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <ShoppingBag className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground">Keranjang kosong</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6 space-y-6">
        {/* Free Shipping Progress */}
        <div>
          {qualifiesForFreeShipping ? (
            <div className="flex items-center gap-2 text-green-600 text-sm">
              <Truck className="h-4 w-4" />
              <span className="font-medium">Selamat! Anda mendapatkan gratis ongkir</span>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  Tambah lagi{' '}
                  <span className="font-semibold text-foreground">
                    {formatPrice(150000 - subtotal)}
                  </span>{' '}
                  untuk gratis ongkir
                </span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        <Separator />

        {/* Price Breakdown */}
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-medium">{formatPrice(subtotal)}</span>
          </div>

          {discountAmount > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground flex items-center gap-1">
                <Tag className="h-3 w-3" />
                Diskon
              </span>
              <span className="font-medium text-green-600">
                -{formatPrice(discountAmount)}
              </span>
            </div>
          )}

          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Ongkos Kirim</span>
            <span className="font-medium">
              {deliveryCost === 0 ? (
                <span className="text-green-600">Gratis</span>
              ) : (
                formatPrice(deliveryCost)
              )}
            </span>
          </div>

          <Separator />

          <div className="flex justify-between">
            <span className="font-semibold">Total</span>
            <span className="font-bold text-lg text-primary">
              {formatPrice(total)}
            </span>
          </div>
        </div>

        {/* Coupon Input */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Kode Promo</label>
          <div className="flex gap-2">
            <Input placeholder="Masukkan kode promo" className="flex-1" />
            <Button variant="secondary" size="sm">
              Terapkan
            </Button>
          </div>
        </div>

        {/* Checkout Button */}
        {showCheckoutButton && (
          <Button className="w-full" size="lg">
            Lanjut ke Checkout
          </Button>
        )}

        <p className="text-xs text-center text-muted-foreground">
          Pembayaran aman & terpercaya
        </p>
      </CardContent>
    </Card>
  );
}
