'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CartSummary } from '@/components/cart/CartSummary';
import { CartItem } from '@/components/cart/CartItem';
import { DeliveryTypeSelector } from '@/components/checkout/DeliveryTypeSelector';
import { AddressForm } from '@/components/checkout/AddressForm';
import { PaymentMethodSelector } from '@/components/checkout/PaymentMethodSelector';
import { useCart } from '@/hooks/useCart';
import { useAuth } from '@/hooks/useAuth';
import { calculateSubtotal, formatPrice, calculateDeliveryCost } from '@/lib/pricing/calculate-price';
import type { DeliveryType, Address } from '@/types';

type CheckoutStep = 'customer' | 'delivery' | 'payment' | 'review';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();

  const [step, setStep] = useState<CheckoutStep>('customer');
  const [isProcessing, setIsProcessing] = useState(false);

  const [customerInfo, setCustomerInfo] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: (user as any)?.phone || '',
  });

  const [deliveryType, setDeliveryType] = useState<DeliveryType>('delivery');
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [paymentMethod, setPaymentMethod] = useState('midtrans');

  const subtotal = calculateSubtotal(items);
  const deliveryCost = calculateDeliveryCost(subtotal, deliveryType);
  const total = Math.max(0, subtotal + deliveryCost);

  useEffect(() => {
    if (items.length === 0) {
      router.push('/produk');
    }
  }, [items.length, router]);

  const handleCustomerNext = () => {
    if (!customerInfo.name || !customerInfo.email || !customerInfo.phone) {
      alert('Mohon lengkapi semua informasi');
      return;
    }
    setStep('delivery');
  };

  const handleDeliveryNext = () => {
    if (deliveryType === 'delivery' && !selectedAddress) {
      alert('Mohon pilih alamat pengiriman');
      return;
    }
    setStep('payment');
  };

  const handlePaymentNext = () => {
    setStep('review');
  };

  const handleSubmitOrder = async () => {
    setIsProcessing(true);

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerInfo,
          deliveryType,
          deliveryAddress: selectedAddress,
          paymentMethod,
          items,
          subtotal,
          deliveryCost,
          total,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Terjadi kesalahan');
      }

      // Clear cart and redirect to payment
      clearCart();

      if (data.paymentUrl) {
        window.location.href = data.paymentUrl;
      } else {
        router.push(`/pesanan/${data.orderId}`);
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert(error instanceof Error ? error.message : 'Terjadi kesalahan saat memproses pesanan');
    } finally {
      setIsProcessing(false);
    }
  };

  const steps = [
    { id: 'customer' as const, title: 'Informasi', number: 1 },
    { id: 'delivery' as const, title: 'Pengiriman', number: 2 },
    { id: 'payment' as const, title: 'Pembayaran', number: 3 },
    { id: 'review' as const, title: 'Review', number: 4 },
  ];

  const getCurrentStepIndex = steps.findIndex((s) => s.id === step);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Link href="/keranjang" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Kembali ke Keranjang
      </Link>

      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      {/* Progress Steps */}
      <div className="flex items-center justify-between mb-8 max-w-2xl mx-auto">
        {steps.map((s, index) => (
          <div key={s.id} className="flex items-center">
            <div
              className={`flex items-center justify-center w-10 h-10 rounded-full border-2 font-medium ${
                index <= getCurrentStepIndex
                  ? 'border-primary text-primary bg-primary'
                  : 'border-muted text-muted-foreground'
              }`}
            >
              {index < getCurrentStepIndex ? (
                <CheckCircle2 className="h-5 w-5" />
              ) : (
                s.number
              )}
            </div>
            <span
              className={`ml-2 text-sm hidden sm:inline ${
                index <= getCurrentStepIndex ? 'text-foreground font-medium' : 'text-muted-foreground'
              }`}
            >
              {s.title}
            </span>
            {index < steps.length - 1 && (
              <div
                className={`ml-4 w-12 h-0.5 hidden sm:block ${
                  index < getCurrentStepIndex ? 'bg-primary' : 'bg-muted'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Content */}
        <div className="flex-1 space-y-6">
          {/* Step 1: Customer Info */}
          {step === 'customer' && (
            <Card>
              <CardHeader>
                <CardTitle>Informasi Pelanggan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Lengkap *</Label>
                  <Input
                    id="name"
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                    placeholder="nama@email.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Nomor HP *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                    placeholder="08123456789"
                  />
                </div>
                <Button onClick={handleCustomerNext} className="w-full">
                  Lanjut
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Delivery */}
          {step === 'delivery' && (
            <div className="space-y-6">
              <DeliveryTypeSelector
                value={deliveryType}
                onChange={setDeliveryType}
                deliveryCost={deliveryCost}
                isFreeShipping={subtotal >= 150000}
              />
              {deliveryType === 'delivery' && (
                <AddressForm
                  selectedAddress={selectedAddress}
                  onAddressSelect={setSelectedAddress}
                />
              )}
              <div className="flex gap-4">
                <Button variant="outline" onClick={() => setStep('customer')}>
                  Kembali
                </Button>
                <Button onClick={handleDeliveryNext} className="flex-1">
                  Lanjut
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 'payment' && (
            <div className="space-y-6">
              <PaymentMethodSelector value={paymentMethod} onChange={setPaymentMethod} />
              <div className="flex gap-4">
                <Button variant="outline" onClick={() => setStep('delivery')}>
                  Kembali
                </Button>
                <Button onClick={handlePaymentNext} className="flex-1">
                  Lanjut
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 'review' && (
            <div className="space-y-6">
              {/* Order Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Ringkasan Pesanan</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {items.map((item) => (
                      <CartItem key={item.id} item={item} />
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Order Details */}
              <Card>
                <CardHeader>
                  <CardTitle>Detail Pesanan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Nama</p>
                    <p className="font-medium">{customerInfo.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Email</p>
                    <p className="font-medium">{customerInfo.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">No. HP</p>
                    <p className="font-medium">{customerInfo.phone}</p>
                  </div>
                  <Separator />
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Metode Pengiriman</p>
                    <p className="font-medium">
                      {deliveryType === 'delivery' ? 'Antar ke Alamat' : 'Ambil di Toko'}
                    </p>
                    {deliveryType === 'delivery' && selectedAddress && (
                      <p className="text-sm text-muted-foreground mt-1">
                        {selectedAddress.address}, {selectedAddress.district}, {selectedAddress.city}
                      </p>
                    )}
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Metode Pembayaran</p>
                    <p className="font-medium">
                      {paymentMethod === 'midtrans' ? 'Midtrans' : 'COD'}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-4">
                <Button variant="outline" onClick={() => setStep('payment')}>
                  Kembali
                </Button>
                <Button onClick={handleSubmitOrder} className="flex-1" disabled={isProcessing}>
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Memproses...
                    </>
                  ) : (
                    'Buat Pesanan'
                  )}
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:w-96">
          <div className="sticky top-24">
            <CartSummary
              showCheckoutButton={false}
              deliveryCost={deliveryCost}
              discountAmount={0}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
