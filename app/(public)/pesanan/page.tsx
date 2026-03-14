'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Package,
  Clock,
  CheckCircle,
  XCircle,
  Truck,
  ShoppingBag,
  ChevronRight,
  Loader2,
  CreditCard,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';
import type { Order, OrderStatus } from '@/types';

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

const statusFilters: { value: string; label: string }[] = [
  { value: 'all', label: 'Semua' },
  { value: 'pending', label: 'Menunggu' },
  { value: 'paid', label: 'Dibayar' },
  { value: 'processing', label: 'Diproses' },
  { value: 'shipped', label: 'Dikirim' },
  { value: 'delivered', label: 'Selesai' },
  { value: 'cancelled', label: 'Dibatalkan' },
];

export default function OrderHistoryPage() {
  const { user, isLoading: authLoading, isAuthenticated } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    if (authLoading) return;
    if (!isAuthenticated) return;

    const fetchOrders = async () => {
      setIsLoading(true);
      try {
        const params = new URLSearchParams({ page: String(page), limit: '10' });
        if (activeFilter !== 'all') {
          params.set('status', activeFilter);
        }
        const res = await fetch(`/api/orders?${params}`);
        if (res.ok) {
          const data = await res.json();
          setOrders(data.orders || []);
          setTotalPages(data.pagination?.totalPages || 1);
        }
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, [authLoading, isAuthenticated, activeFilter, page]);

  // Not logged in
  if (!authLoading && !isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <Package className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
          <h1 className="text-2xl font-bold mb-2">Masuk untuk melihat pesanan</h1>
          <p className="text-muted-foreground mb-8">
            Anda harus login terlebih dahulu untuk melihat riwayat pesanan.
          </p>
          <Link href="/login">
            <Button>Masuk Sekarang</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Pesanan Saya</h1>
        <p className="text-muted-foreground mt-1">
          Lacak dan kelola semua pesanan Anda
        </p>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
        {statusFilters.map((filter) => (
          <Button
            key={filter.value}
            variant={activeFilter === filter.value ? 'default' : 'outline'}
            size="sm"
            onClick={() => {
              setActiveFilter(filter.value);
              setPage(1);
            }}
            className="whitespace-nowrap"
          >
            {filter.label}
          </Button>
        ))}
      </div>

      {/* Loading */}
      {(isLoading || authLoading) && (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <span className="ml-3 text-muted-foreground">Memuat pesanan...</span>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !authLoading && orders.length === 0 && (
        <div className="text-center py-20">
          <ShoppingBag className="h-20 w-20 text-muted-foreground mx-auto mb-6" />
          <h2 className="text-xl font-semibold mb-2">Belum ada pesanan</h2>
          <p className="text-muted-foreground mb-8">
            {activeFilter === 'all'
              ? 'Anda belum memiliki pesanan. Mulai belanja sekarang!'
              : `Tidak ada pesanan dengan status "${statusFilters.find(f => f.value === activeFilter)?.label}".`}
          </p>
          <Link href="/produk">
            <Button>
              <ShoppingBag className="h-4 w-4 mr-2" />
              Mulai Belanja
            </Button>
          </Link>
        </div>
      )}

      {/* Order List */}
      {!isLoading && !authLoading && orders.length > 0 && (
        <div className="space-y-4">
          {orders.map((order) => {
            const config = statusConfig[order.status];
            return (
              <Link key={order.id} href={`/pesanan/${order.id}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer mb-4">
                  <CardContent className="p-5">
                    {/* Top Row: Order Number + Status */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-sm">
                          {order.orderNumber}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {formatDate(order.createdAt)}
                        </span>
                      </div>
                      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${config.color}`}>
                        {config.icon}
                        {config.label}
                      </div>
                    </div>

                    {/* Middle: Delivery Info */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <span>
                        {order.deliveryType === 'delivery' ? 'Pengiriman' : 'Ambil di Toko'}
                      </span>
                      <span>•</span>
                      <span>{order.paymentMethod || 'Belum dipilih'}</span>
                    </div>

                    {/* Bottom Row: Total + Action */}
                    <div className="flex items-center justify-between pt-3 border-t">
                      <div>
                        <p className="text-xs text-muted-foreground">Total Pesanan</p>
                        <p className="text-lg font-bold text-primary">
                          {formatPrice(order.total)}
                        </p>
                      </div>
                      <div className="flex items-center text-sm text-primary font-medium">
                        Lihat Detail
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-6">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
              >
                Sebelumnya
              </Button>
              <span className="text-sm text-muted-foreground px-4">
                Halaman {page} dari {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
              >
                Selanjutnya
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
