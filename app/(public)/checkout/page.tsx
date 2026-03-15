'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2, CheckCircle2, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CartSummary } from '@/components/cart/CartSummary';
import { CartItem } from '@/components/cart/CartItem';
import { DeliveryTypeSelector } from '@/components/checkout/DeliveryTypeSelector';
import { PaymentMethodSelector } from '@/components/checkout/PaymentMethodSelector';
import { useCart } from '@/hooks/useCart';
import { useAuth } from '@/hooks/useAuth';
import { calculateSubtotal, formatPrice, calculateDeliveryCost } from '@/lib/pricing/calculate-price';
import type { DeliveryType, Address } from '@/types';

type CheckoutStep = 'customer' | 'delivery' | 'payment' | 'review';

interface DeliveryAddress {
  label: string;
  recipientName: string;
  phone: string;
  address: string;
  province: string;
  city: string;
  district: string;
  postalCode: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart, discountCode, getDiscountAmount, getDiscountedTotal } = useCart();
  const { user, isAuthenticated } = useAuth();

  const [step, setStep] = useState<CheckoutStep>('customer');
  const [isProcessing, setIsProcessing] = useState(false);

  const [customerInfo, setCustomerInfo] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: (user as any)?.phone || '',
  });

  const [deliveryType, setDeliveryType] = useState<DeliveryType>('delivery');
  const [savedAddresses, setSavedAddresses] = useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState('midtrans');

  const [newAddress, setNewAddress] = useState<DeliveryAddress>({
    label: 'Rumah',
    recipientName: user?.name || '',
    phone: (user as any)?.phone || '',
    address: '',
    province: 'Jawa Timur',
    city: '',
    district: '',
    postalCode: '',
  });

  const [loadingAddresses, setLoadingAddresses] = useState(false);
  const [savingAddress, setSavingAddress] = useState(false);

  const subtotal = calculateSubtotal(items);
  const deliveryCost = calculateDeliveryCost(subtotal, deliveryType);
  const discountAmount = getDiscountAmount();
  const total = Math.max(0, subtotal + deliveryCost - discountAmount);

  useEffect(() => {
    if (items.length === 0) {
      router.push('/produk');
    }
  }, [items.length, router]);

  // Fetch saved addresses when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchAddresses();
    }
  }, [isAuthenticated]);

  const fetchAddresses = async () => {
    setLoadingAddresses(true);
    try {
      const res = await fetch('/api/addresses');
      if (res.ok) {
        const data = await res.json();
        setSavedAddresses(data);
      }
    } catch (error) {
      console.error('Failed to fetch addresses:', error);
    } finally {
      setLoadingAddresses(false);
    }
  };

  const handleSaveAddress = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
    if (!newAddress.recipientName.trim() || !newAddress.phone.trim() ||
        !newAddress.address.trim() || !newAddress.city.trim() ||
        !newAddress.district.trim() || !newAddress.postalCode.trim()) {
      alert('Mohon lengkapi semua field alamat');
      return;
    }

    const addressStr = `${newAddress.address}, ${newAddress.district}, ${newAddress.city}, ${newAddress.province} ${newAddress.postalCode}`;
    setDeliveryAddress(addressStr);

    if (isAuthenticated) {
      // Save to database for authenticated users
      setSavingAddress(true);
      try {
        const res = await fetch('/api/addresses', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newAddress),
        });
        if (res.ok) {
          setShowNewAddressForm(false);
          fetchAddresses();
          // Reset form
          setNewAddress({
            label: 'Rumah',
            recipientName: user?.name || '',
            phone: (user as any)?.phone || '',
            address: '',
            province: 'Jawa Timur',
            city: '',
            district: '',
            postalCode: '',
          });
        } else {
          const data = await res.json();
          alert(data.error || 'Gagal menyimpan alamat');
        }
      } catch (error) {
        console.error('Failed to save address:', error);
        alert('Gagal menyimpan alamat');
      } finally {
        setSavingAddress(false);
      }
    } else {
      // For guest users, just use the address directly
      setShowNewAddressForm(false);
    }
  };

  const handleSelectAddress = (address: Address) => {
    setSelectedAddressId(address.id);
    setDeliveryAddress(`${address.address}, ${address.district}, ${address.city}, ${address.province} ${address.postalCode}`);
  };

  const handleCustomerNext = () => {
    if (!customerInfo.name || !customerInfo.email || !customerInfo.phone) {
      alert('Mohon lengkapi semua informasi');
      return;
    }
    setStep('delivery');
  };

  const handleDeliveryNext = () => {
    if (deliveryType === 'delivery' && !deliveryAddress) {
      alert('Mohon pilih atau masukkan alamat pengiriman');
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
          deliveryAddress: deliveryType === 'delivery' ? deliveryAddress : undefined,
          paymentMethod,
          items,
          subtotal,
          deliveryCost,
          total,
          discountCode,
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
                <form onSubmit={(e) => { e.preventDefault(); handleCustomerNext(); }} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nama Lengkap *</Label>
                    <Input
                      id="name"
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                      placeholder="John Doe"
                      required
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
                      required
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
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full h-10 px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-medium transition-colors"
                  >
                    Lanjut
                  </button>
                </form>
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
                <Card>
                  <CardHeader>
                    <CardTitle>Alamat Pengiriman</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {!showNewAddressForm && (
                      <>
                        {/* Saved Addresses (for authenticated users) */}
                        {isAuthenticated && savedAddresses.length > 0 && !showNewAddressForm && (
                          <div className="space-y-3 mb-4">
                            {loadingAddresses ? (
                              <div className="text-center py-4 text-muted-foreground">Memuat alamat...</div>
                            ) : (
                              savedAddresses.map((address) => (
                                <div
                                  key={address.id}
                                  onClick={() => handleSelectAddress(address)}
                                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                                    selectedAddressId === address.id
                                      ? 'border-primary bg-primary/5'
                                      : 'border-muted hover:border-primary/50'
                                  }`}
                                >
                                  <p className="font-medium">{address.recipientName}</p>
                                  <p className="text-sm text-muted-foreground">{address.phone}</p>
                                  <p className="text-sm mt-1">
                                    {address.address}, {address.district}, {address.city}, {address.province} {address.postalCode}
                                  </p>
                                </div>
                              ))
                            )}
                          </div>
                        )}

                        {/* Selected address display */}
                        {deliveryAddress && !showNewAddressForm && (
                          <div className="p-4 bg-primary/5 rounded-lg mb-4">
                            <p className="font-medium mb-1">Alamat Terpilih:</p>
                            <p className="text-sm">{deliveryAddress}</p>
                          </div>
                        )}

                        {/* Add New Address Button */}
                        <Button
                          type="button"
                          variant="outline"
                          className="w-full"
                          onClick={() => setShowNewAddressForm(true)}
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          {isAuthenticated ? 'Tambah Alamat Baru' : 'Masukkan Alamat Pengiriman'}
                        </Button>
                      </>
                    )}

                    {/* New Address Form */}
                    {showNewAddressForm && (
                      <form onSubmit={handleSaveAddress} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="recipientName">Nama Penerima *</Label>
                            <Input
                              id="recipientName"
                              type="text"
                              value={newAddress.recipientName}
                              onChange={(e) => setNewAddress({ ...newAddress, recipientName: e.target.value })}
                              placeholder="Nama lengkap"
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone">No. HP *</Label>
                            <Input
                              id="phone"
                              type="tel"
                              value={newAddress.phone}
                              onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                              placeholder="08123456789"
                              required
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="province">Provinsi *</Label>
                          <select
                            id="province"
                            value={newAddress.province}
                            onChange={(e) => setNewAddress({ ...newAddress, province: e.target.value })}
                            required
                            className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                          >
                            <option value="Jawa Timur">Jawa Timur</option>
                          </select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="city">Kota/Kabupaten *</Label>
                            <Input
                              id="city"
                              type="text"
                              value={newAddress.city}
                              onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                              placeholder="Situbondo"
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="district">Kecamatan *</Label>
                            <Input
                              id="district"
                              type="text"
                              value={newAddress.district}
                              onChange={(e) => setNewAddress({ ...newAddress, district: e.target.value })}
                              placeholder="Situbondo"
                              required
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="postalCode">Kode Pos *</Label>
                          <Input
                            id="postalCode"
                            type="text"
                            value={newAddress.postalCode}
                            onChange={(e) => setNewAddress({ ...newAddress, postalCode: e.target.value })}
                            placeholder="68312"
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="address">Alamat Lengkap *</Label>
                          <textarea
                            id="address"
                            value={newAddress.address}
                            onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })}
                            placeholder="Jl. Contoh No. 123"
                            required
                            rows={3}
                            className="w-full min-h-16 px-3 py-2 rounded-md border border-input bg-background text-sm"
                          />
                        </div>

                        <div className="flex gap-4">
                          <Button
                            type="button"
                            variant="outline"
                            className="flex-1"
                            onClick={() => {
                              setShowNewAddressForm(false);
                              if (!deliveryAddress) {
                                setDeliveryAddress('');
                              }
                            }}
                          >
                            Batal
                          </Button>
                          <Button
                            type="submit"
                            className="flex-1"
                            disabled={savingAddress}
                          >
                            {savingAddress ? (
                              <>
                                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                Menyimpan...
                              </>
                            ) : (
                              'Simpan Alamat'
                            )}
                          </Button>
                        </div>
                      </form>
                    )}
                  </CardContent>
                </Card>
              )}

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setStep('customer')}
                  className="h-10 px-4 py-2 border border-input bg-background hover:bg-accent hover:text-accent-foreground rounded-md font-medium transition-colors"
                >
                  Kembali
                </button>
                <button
                  type="button"
                  onClick={handleDeliveryNext}
                  className="h-10 px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-medium transition-colors flex-1"
                >
                  Lanjut
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 'payment' && (
            <div className="space-y-6">
              <PaymentMethodSelector value={paymentMethod} onChange={setPaymentMethod} />
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setStep('delivery')}
                  className="h-10 px-4 py-2 border border-input bg-background hover:bg-accent hover:text-accent-foreground rounded-md font-medium transition-colors"
                >
                  Kembali
                </button>
                <button
                  type="button"
                  onClick={handlePaymentNext}
                  className="h-10 px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-medium transition-colors flex-1"
                >
                  Lanjut
                </button>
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
                    {deliveryType === 'delivery' && deliveryAddress && (
                      <p className="text-sm text-muted-foreground mt-1">
                        {deliveryAddress}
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
                <button
                  type="button"
                  onClick={() => setStep('payment')}
                  className="h-10 px-4 py-2 border border-input bg-background hover:bg-accent hover:text-accent-foreground rounded-md font-medium transition-colors"
                >
                  Kembali
                </button>
                <button
                  type="button"
                  onClick={handleSubmitOrder}
                  disabled={isProcessing}
                  className="h-10 px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-medium transition-colors flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Memproses...
                    </>
                  ) : (
                    'Buat Pesanan'
                  )}
                </button>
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
              discountAmount={discountAmount}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
