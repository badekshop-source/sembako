'use client';

import { useState } from 'react';
import {
  Search,
  MoreVertical,
  Mail,
  Phone,
  MapPin,
  Eye,
  Edit2,
  Ban,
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
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

const mockCustomers = [
  {
    id: '1',
    name: 'Budi Santoso',
    email: 'budi@example.com',
    phone: '081234567890',
    address: 'Jl. Merdeka No. 123, Situbondo',
    orders: 12,
    totalSpent: 1250000,
    role: 'customer' as const,
    registeredAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Siti Aminah',
    email: 'siti@example.com',
    phone: '081234567891',
    address: 'Jl. Pahlawan No. 456, Situbondo',
    orders: 8,
    totalSpent: 890000,
    role: 'customer' as const,
    registeredAt: '2024-02-01',
  },
  {
    id: '3',
    name: 'Ahmad Hidayat',
    email: 'ahmad@example.com',
    phone: '081234567892',
    address: 'Jl. Sudirman No. 789, Situbondo',
    orders: 5,
    totalSpent: 650000,
    role: 'customer' as const,
    registeredAt: '2024-02-15',
  },
  {
    id: '4',
    name: 'Dewi Lestari',
    email: 'dewi@example.com',
    phone: '081234567893',
    address: 'Jl. Kartini No. 234, Situbondo',
    orders: 20,
    totalSpent: 2100000,
    role: 'customer' as const,
    registeredAt: '2024-01-20',
  },
];

export default function AdminCustomersPage() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Pelanggan</h1>
          <p className="text-muted-foreground">
            Kelola data pelanggan dan riwayat pembelian.
          </p>
        </div>
        <Button>Tambah Pelanggan</Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Cari pelanggan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Customers Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pelanggan</TableHead>
                <TableHead>Kontak</TableHead>
                <TableHead>Total Pesanan</TableHead>
                <TableHead>Total Belanja</TableHead>
                <TableHead>Terdaftar</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockCustomers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback>{customer.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="space-y-0.5">
                        <p className="font-medium">{customer.name}</p>
                        <p className="text-xs text-muted-foreground">{customer.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-3 w-3 text-muted-foreground" />
                        {customer.phone}
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-3 w-3 text-muted-foreground" />
                        <span className="line-clamp-1">{customer.address}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-semibold">{customer.orders}</TableCell>
                  <TableCell className="font-semibold">Rp {customer.totalSpent.toLocaleString()}</TableCell>
                  <TableCell>{customer.registeredAt}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/admin/pelanggan/${customer.id}`}>
                        <Button size="sm" variant="ghost">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Button size="sm" variant="ghost">
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive">
                        <Ban className="h-4 w-4" />
                      </Button>
                    </div>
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


