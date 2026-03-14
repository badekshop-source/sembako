'use client';

import { useState } from 'react';
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Edit2,
  Trash2,
  Eye,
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

const mockProducts = [
  {
    id: '1',
    name: 'Beras Premium 5kg',
    category: 'Beras',
    price: 75000,
    stock: 50,
    status: 'Aktif',
    isFeatured: true,
  },
  {
    id: '2',
    name: 'Minyak Goreng Bimoli 2L',
    category: 'Minyak Goreng',
    price: 35000,
    stock: 100,
    status: 'Aktif',
    isFeatured: true,
  },
  {
    id: '3',
    name: 'Gula Pasir Gulaku 1kg',
    category: 'Gula',
    price: 16000,
    stock: 200,
    status: 'Aktif',
    isFeatured: false,
  },
  {
    id: '4',
    name: 'Telur Ayam Negeri 1kg',
    category: 'Telur',
    price: 28000,
    stock: 150,
    status: 'Aktif',
    isFeatured: true,
  },
  {
    id: '5',
    name: 'Indomie Goreng 1 Dus',
    category: 'Mie & Pasta',
    price: 120000,
    stock: 50,
    status: 'Aktif',
    isFeatured: true,
  },
];

export default function AdminProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Produk</h1>
          <p className="text-muted-foreground">
            Kelola produk dan stok toko online Anda.
          </p>
        </div>
        <Link href="/admin/produk/tambah">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Tambah Produk
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Cari produk..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-[200px] rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="all">Semua Kategori</option>
              <option value="beras">Beras</option>
              <option value="minyak">Minyak Goreng</option>
              <option value="gula">Gula</option>
              <option value="telur">Telur</option>
              <option value="mie">Mie & Pasta</option>
              <option value="susu">Susu & Dairy</option>
              <option value="snack">Snack</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produk</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Harga</TableHead>
                <TableHead>Stok</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{product.category}</TableCell>
                  <TableCell>Rp {product.price.toLocaleString()}</TableCell>
                  <TableCell>
                    <span className={product.stock < 10 ? 'text-red-600 font-semibold' : ''}>
                      {product.stock}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={product.status === 'Aktif' ? 'default' : 'secondary'}>
                      {product.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger render={<Button variant="ghost" size="icon" />}>
                        <MoreVertical className="h-4 w-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Link href={`/produk/${product.id}`} className="cursor-pointer">
                            <Eye className="mr-2 h-4 w-4" />
                            Lihat
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Link href={`/admin/produk/${product.id}/edit`} className="cursor-pointer">
                            <Edit2 className="mr-2 h-4 w-4" />
                            Edit
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Hapus
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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


