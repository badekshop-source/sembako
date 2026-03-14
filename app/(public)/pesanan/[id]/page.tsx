'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  Package,
  Clock,
  CheckCircle,
  XCircle,
  Truck,
  CreditCard,
  MapPin,
  Phone,
  Mail,
  User,
  Loader2,
  Copy,
  Check,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/hooks/useAuth';
import type { Order, OrderStatus, OrderItem } from '@/types';

function formatPrice(price: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
}

const statusConfig: Record<OrderStatus, { label: string; color: string; icon: React.ReactNode }> = {
  pending: {
    label: 'Menunggu Pembayaran',
    color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    icon: <Clock className="h-4 w-4" />,
  },
  paid: {
    label: 'Dibayar',
    color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    icon: <CreditCard className="h-4 w-4" />,
  },
  processing: {
    label: 'Diproses',
    color: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400',
    icon: <Package className="h-4 w-4" />,
  },
  shipped: {
    label: 'Dikirim',
    color: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
    icon: <Truck className="h-4 w-4" />,
  },
  delivered: {
    label: 'Selesai',
    color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    icon: <CheckCircle className="h-4 w-4" />,
  },
  cancelled: {
    label: 'Dibatalkan',
    color: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    icon: <XCircle className="h-4 w-4" />,
  },
};

// Status timeline steps
const statusSteps: OrderStatus[] = ['pending', 'paid', 'processing', 'shipped', 'delivered'];

function getStepIndex(status: OrderStatus) {
  if (status === 'cancelled') return -1;
  return statusSteps.indexOf(status);
}

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { isLoading: authLoading, isAuthenticated } = useAuth();
  const [order, setOrder] = useState<(Order & { items: OrderItem[] }) | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchOrder = async () => {
      const { id } = await params;
      setIsLoading(true);
      try {
        const res = await fetch(`/api/orders/${id}`);
        if (!res.ok) {
          if (res.status === 404) {
            setError('Pesanan tidak ditemukan');
          } else {
            setError('Gagal memuat pesanan');
          }
          return;
        }
        const data = await res.json();
        setOrder(data.order);
      } catch {
        setError('Terjadi kesalahan saat memuat pesanan');
      } finally {
        setIsLoading(false);
      }
    };

    if (!authLoading) {
      fetchOrder();
    }
  }, [authLoading, params]);

  const copyOrderNumber = async () => {
    if (!order) return;
    await navigator.clipboard.writeText(order.orderNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Not logged in
  if (!authLoading && !isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <Package className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
          <h1 className="text-2xl font-bold mb-2">Masuk untuk melihat pesanan</h1>
          <p className="text-muted-foreground mb-8">
            Anda harus login terlebih dahulu untuk melihat detail pesanan.
          </p>
          <Link href="/login">
            <Button>Masuk Sekarang</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Loading
  if (isLoading || authLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <span className="ml-3 text-muted-foreground">Memuat detail pesanan...</span>
        </div>
      </div>
    );
  }

  // Error
  if (error || !order) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <XCircle className="h-20 w-20 text-destructive mx-auto mb-6" />
          <h1 className="text-2xl font-bold mb-2">{error || 'Pesanan tidak ditemukan'}</h1>
          <p className="text-muted-foreground mb-8">
            Pesanan yang Anda cari tidak tersedia atau sudah dihapus.
          </p>
          <Link href="/pesanan">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Kembali ke Pesanan
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const config = statusConfig[order.status];
  const currentStep = getStepIndex(order.status);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Back Button */}
      <Link href="/pesanan" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4 mr-1" />
        Kembali ke Pesanan
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold">{order.orderNumber}</h1>
            <button
              onClick={copyOrderNumber}
              className="p-1 rounded hover:bg-muted transition-colors"
              title="Salin nomor pesanan"
            >
              {copied ? (
                <Check className="h-4 w-4 text-green-600" />
              ) : (
                <Copy className="h-4 w-4 text-muted-foreground" />
              )}
            </button>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            {formatDate(order.createdAt)}
          </p>
        </div>
        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${config.color}`}>
          {config.icon}
          {config.label}
        </div>
      </div>

      {/* Status Timeline */}
      {order.status !== 'cancelled' && (
        <Card className="mb-6">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">Status Pesanan</h3>
            <div className="flex items-center justify-between">
              {statusSteps.map((step, index) => {
                const stepConfig = statusConfig[step];
                const isActive = index <= currentStep;
                const isCurrent = index === currentStep;
                return (
                  <div key={step} className="flex flex-1 items-center">
                    <div className="flex flex-col items-center flex-1">
                      <div
                        className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
                          isActive
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-muted-foreground/30 text-muted-foreground/30'
                        } ${isCurrent ? 'ring-4 ring-primary/20' : ''}`}
                      >
                        {stepConfig.icon}
                      </div>
                      <span
                        className={`text-xs mt-2 text-center ${
                          isActive ? 'text-foreground font-medium' : 'text-muted-foreground/50'
                        }`}
                      >
                        {stepConfig.label}
                      </span>
                    </div>
                    {index < statusSteps.length - 1 && (
                      <div
                        className={`h-0.5 flex-1 mx-1 -mt-5 ${
                          index < currentStep ? 'bg-primary' : 'bg-muted-foreground/20'
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Cancelled Notice */}
      {order.status === 'cancelled' && (
        <Card className="mb-6 border-destructive/30">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 text-destructive">
              <XCircle className="h-6 w-6" />
              <div>
                <p className="font-semibold">Pesanan Dibatalkan</p>
                <p className="text-sm text-muted-foreground">
                  Pesanan ini telah dibatalkan.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Order Items */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Item Pesanan</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.items?.map((item: OrderItem) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      {item.productImage ? (
                        <Image
                          src={item.productImage}
                          alt={item.productName}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <Package className="h-8 w-8 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/produk/${(item as any).product?.slug || '#'}`}
                        className="font-medium hover:text-primary line-clamp-2"
                      >
                        {item.productName}
                      </Link>
                      <p className="text-sm text-muted-foreground mt-1">
                        {item.quantity} x {formatPrice(item.price)}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="font-semibold">{formatPrice(item.totalPrice)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Summary + Customer Info */}
        <div className="space-y-6">
          {/* Price Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Ringkasan Pembayaran</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatPrice(order.subtotal)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Diskon</span>
                  <span className="text-green-600">-{formatPrice(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Ongkos Kirim</span>
                <span>
                  {order.deliveryCost === 0 ? (
                    <span className="text-green-600">Gratis</span>
                  ) : (
                    formatPrice(order.deliveryCost)
                  )}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span className="text-primary">{formatPrice(order.total)}</span>
              </div>
            </CardContent>
          </Card>

          {/* Customer Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Informasi Pelanggan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <User className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <span>{order.customerName}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <span>{order.customerEmail}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <span>{order.customerPhone}</span>
              </div>
            </CardContent>
          </Card>

          {/* Delivery Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                {order.deliveryType === 'delivery' ? 'Alamat Pengiriman' : 'Pengambilan'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {order.deliveryType === 'delivery' ? (
                <div className="flex gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                  <span>{order.deliveryAddress || '-'}</span>
                </div>
              ) : (
                <div className="flex gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                  <span>Ambil di Toko — Pusat Sembako Situbondo</span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Payment Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Pembayaran</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Metode</span>
                <span>{order.paymentMethod || '-'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Status</span>
                <Badge variant={order.paymentStatus === 'paid' ? 'default' : 'secondary'}>
                  {order.paymentStatus === 'paid'
                    ? 'Lunas'
                    : order.paymentStatus === 'pending'
                    ? 'Menunggu'
                    : order.paymentStatus === 'failed'
                    ? 'Gagal'
                    : 'Refund'}
                </Badge>
              </div>
              {order.notes && (
                <>
                  <Separator />
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Catatan:</p>
                    <p className="text-sm">{order.notes}</p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
