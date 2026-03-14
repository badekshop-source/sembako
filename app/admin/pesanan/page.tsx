'use client';

import { useState } from 'react';
import {
  Search,
  Filter,
  Eye,
  Package,
  CheckCircle,
  XCircle,
  Clock,
  Truck,
  Download,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const mockOrders = [
  {
    id: 'ORD-1710420000-123',
    orderNumber: 'ORD-1710420000-123',
    customer: 'Budi Santoso',
    email: 'budi@example.com',
    phone: '081234567890',
    total: 125000,
    items: 5,
    status: 'paid' as const,
    paymentStatus: 'paid' as const,
    date: '2024-03-14 10:30',
    deliveryType: 'delivery' as const,
  },
  {
    id: 'ORD-1710419000-456',
    orderNumber: 'ORD-1710419000-456',
    customer: 'Siti Aminah',
    email: 'siti@example.com',
    phone: '081234567891',
    total: 185000,
    items: 8,
    status: 'pending' as const,
    paymentStatus: 'pending' as const,
    date: '2024-03-14 09:15',
    deliveryType: 'pickup' as const,
  },
  {
    id: 'ORD-1710418000-789',
    orderNumber: 'ORD-1710418000-789',
    customer: 'Ahmad Hidayat',
    email: 'ahmad@example.com',
    phone: '081234567892',
    total: 75000,
    items: 3,
    status: 'processing' as const,
    paymentStatus: 'paid' as const,
    date: '2024-03-13 16:45',
    deliveryType: 'delivery' as const,
  },
  {
    id: 'ORD-1710417000-321',
    orderNumber: 'ORD-1710417000-321',
    customer: 'Dewi Lestari',
    email: 'dewi@example.com',
    phone: '081234567893',
    total: 210000,
    items: 12,
    status: 'shipped' as const,
    paymentStatus: 'paid' as const,
    date: '2024-03-13 14:20',
    deliveryType: 'delivery' as const,
  },
  {
    id: 'ORD-1710416000-654',
    orderNumber: 'ORD-1710416000-654',
    customer: 'Eko Prasetyo',
    email: 'eko@example.com',
    phone: '081234567894',
    total: 145000,
    items: 6,
    status: 'delivered' as const,
    paymentStatus: 'paid' as const,
    date: '2024-03-12 11:30',
    deliveryType: 'delivery' as const,
  },
];

export default function AdminOrdersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-green-100 text-green-800">Sudah Bayar</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Menunggu</Badge>;
      case 'processing':
        return <Badge className="bg-blue-100 text-blue-800">Diproses</Badge>;
      case 'shipped':
        return <Badge className="bg-purple-100 text-purple-800">Dikirim</Badge>;
      case 'delivered':
        return <Badge className="bg-emerald-100 text-emerald-800">Diterima</Badge>;
      case 'cancelled':
        return <Badge className="bg-red-100 text-red-800">Dibatalkan</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'processing':
        return <Package className="h-4 w-4 text-blue-600" />;
      case 'shipped':
        return <Truck className="h-4 w-4 text-purple-600" />;
      case 'delivered':
        return <CheckCircle className="h-4 w-4 text-emerald-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Pesanan</h1>
          <p className="text-muted-foreground">
            Kelola pesanan pelanggan dan status pengiriman.
          </p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export Data
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Cari pesanan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-[200px] rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="all">Semua Status</option>
              <option value="pending">Menunggu</option>
              <option value="paid">Sudah Bayar</option>
              <option value="processing">Diproses</option>
              <option value="shipped">Dikirim</option>
              <option value="delivered">Diterima</option>
              <option value="cancelled">Dibatalkan</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>No. Pesanan</TableHead>
                <TableHead>Pelanggan</TableHead>
                <TableHead>Kontak</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Tanggal</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.orderNumber}</TableCell>
                  <TableCell>
                    <div className="space-y-0.5">
                      <p className="font-medium">{order.customer}</p>
                      <p className="text-xs text-muted-foreground">{order.email}</p>
                    </div>
                  </TableCell>
                  <TableCell>{order.phone}</TableCell>
                  <TableCell className="font-semibold">Rp {order.total.toLocaleString()}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(order.status)}
                      {getStatusBadge(order.status)}
                    </div>
                  </TableCell>
                  <TableCell>{order.date}</TableCell>
                  <TableCell className="text-right">
                    <Link href={`/admin/pesanan/${order.id}`}>
                      <Button size="sm" variant="ghost">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}


