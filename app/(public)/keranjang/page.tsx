'use client';

import Link from 'next/link';
import { ShoppingBag, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CartItem } from '@/components/cart/CartItem';
import { CartSummary } from '@/components/cart/CartSummary';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/lib/pricing/calculate-price';

export default function CartPage() {
  const { items, clearCart } = useCart();

  const subtotal = items.reduce((acc, item) => acc + item.totalPrice, 0);

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <ShoppingBag className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
          <h1 className="text-2xl font-bold mb-2">Keranjang Kosong</h1>
          <p className="text-muted-foreground mb-8">
            Keranjang belanja Anda masih kosong. Mulai belanja sekarang!
          </p>
          <Link href="/produk">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Kembali ke Produk
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Keranjang Belanja</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-1">
          <div className="bg-card border rounded-lg">
            {/* Header */}
            <div className="p-4 border-b flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {items.length} item dalam keranjang
              </p>
              {items.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearCart}
                  className="text-destructive hover:text-destructive"
                >
                  Kosongkan Keranjang
                </Button>
              )}
            </div>

            {/* Items */}
            <div>
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          </div>

          {/* Continue Shopping */}
          <div className="mt-6">
            <Link href="/produk">
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Lanjut Belanja
              </Button>
            </Link>
          </div>
        </div>

        {/* Cart Summary */}
        <div className="lg:w-96">
          <CartSummary
            showCheckoutButton={true}
            deliveryCost={0}
            discountAmount={0}
          />
        </div>
      </div>
    </div>
  );
}
