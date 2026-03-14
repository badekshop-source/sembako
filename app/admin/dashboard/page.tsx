'use client';

import {
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  TrendingUp,
  AlertCircle,
} from 'lucide-react';
import type { OrderStatus } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const stats = [
  {
    label: 'Total Pendapatan',
    value: 'Rp 45.250.000',
    change: '+12.5%',
    trend: 'up' as const,
    icon: DollarSign,
  },
  {
    label: 'Total Pesanan',
    value: '1,234',
    change: '+8.2%',
    trend: 'up' as const,
    icon: ShoppingCart,
  },
  {
    label: 'Total Pelanggan',
    value: '456',
    change: '+15.3%',
    trend: 'up' as const,
    icon: Users,
  },
  {
    label: 'Total Produk',
    value: '128',
    change: '+2.1%',
    trend: 'up' as const,
    icon: Package,
  },
];

const recentOrders = [
  {
    id: 'ORD-1710420000-123',
    customer: 'Budi Santoso',
    total: 125000,
    status: 'paid' as const,
    date: '2024-03-14',
  },
  {
    id: 'ORD-1710419000-456',
    customer: 'Siti Aminah',
    total: 185000,
    status: 'pending' as const,
    date: '2024-03-14',
  },
  {
    id: 'ORD-1710418000-789',
    customer: 'Ahmad Hidayat',
    total: 75000,
    status: 'processing' as const,
    date: '2024-03-13',
  },
  {
    id: 'ORD-1710417000-321',
    customer: 'Dewi Lestari',
    total: 210000,
    status: 'shipped' as const,
    date: '2024-03-13',
  },
  {
    id: 'ORD-1710416000-654',
    orderNumber: 'ORD-1710416000-654',
    customer: 'Eko Prasetyo',
    total: 145000,
    items: 6,
    status: 'delivered',
    paymentStatus: 'paid',
    date: '2024-03-12',
    deliveryType: 'delivery',
  },
];

const lowStockAlerts = [
  {
    product: 'Beras Premium 5kg',
    currentStock: 5,
    minStock: 10,
  },
  {
    product: 'Minyak Goreng Bimoli 2L',
    currentStock: 8,
    minStock: 20,
  },
  {
    product: 'Telur Ayam Negeri 1kg',
    currentStock: 3,
    minStock: 15,
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Selamat datang kembali! Berikut ringkasan aktivitas hari ini.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  <span className={`flex items-center gap-1 ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    <TrendingUp className="h-3 w-3" />
                    {stat.change}
                  </span>
                  {' '}dari bulan lalu
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Orders */}
      <Card>
        <CardHeader>
          <CardTitle>Pesanan Terbaru</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between border-b pb-4 last:border-0">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium">{order.id}</p>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        order.status === 'paid'
                          ? 'bg-green-100 text-green-800'
                          : order.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : order.status === 'processing'
                          ? 'bg-blue-100 text-blue-800'
                          : order.status === 'shipped'
                          ? 'bg-purple-100 text-purple-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {order.status === 'paid' && 'Sudah Bayar'}
                      {order.status === 'pending' && 'Menunggu'}
                      {order.status === 'processing' && 'Diproses'}
                      {order.status === 'shipped' && 'Dikirim'}
                      {order.status === 'delivered' && 'Diterima'}
                      {order.status === 'cancelled' && 'Dibatalkan'}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{order.customer}</p>
                  <p className="text-xs text-muted-foreground">{order.date}</p>
                </div>
                <div className="text-lg font-bold">Rp {order.total.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Low Stock Alerts */}
      <Card>
        <CardHeader className="flex items-center gap-2">
          <AlertCircle className="h-5 w-5 text-orange-600" />
          <CardTitle className="text-orange-600">Peringatan Stok Rendah</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {lowStockAlerts.map((alert) => (
              <div key={alert.product} className="flex items-center justify-between border-l-4 border-orange-500 bg-orange-50 p-3">
                <div>
                  <p className="font-medium">{alert.product}</p>
                  <p className="text-sm text-muted-foreground">
                    Stok: {alert.currentStock} / Min: {alert.minStock}
                  </p>
                </div>
                <div className="text-lg font-bold text-orange-600">
                  {((alert.currentStock / alert.minStock) * 100).toFixed(0)}%
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
