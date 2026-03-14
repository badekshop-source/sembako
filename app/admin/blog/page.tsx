'use client';

import { useState } from 'react';
import {
  Plus,
  Search,
  MoreVertical,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  Calendar,
  BarChart3,
  Folder,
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

const mockBlogs = [
  {
    id: '1',
    title: '5 Resep Masakan Rumahan yang Mudah dan Praktis',
    slug: '5-resep-masakan-rumahan-yang-mudah-dan-praktis',
    category: 'Resep',
    author: 'Admin',
    status: 'published' as const,
    views: 1234,
    publishedAt: '2024-03-10',
    createdAt: '2024-03-08',
  },
  {
    id: '2',
    title: 'Tips Memilih Beras yang Berkualitas',
    slug: 'tips-memilih-beras-yang-berkualitas',
    category: 'Tips Masak',
    author: 'Admin',
    status: 'published' as const,
    views: 856,
    publishedAt: '2024-03-05',
    createdAt: '2024-03-03',
  },
  {
    id: '3',
    title: 'Info Promo Terbaru Maret 2024',
    slug: 'info-promo-terbaru-maret-2024',
    category: 'Promo',
    author: 'Admin',
    status: 'published' as const,
    views: 2341,
    publishedAt: '2024-03-01',
    createdAt: '2024-02-28',
  },
  {
    id: '4',
    title: 'Cara Menyimpan Beras agar Tahan Lama',
    slug: 'cara-menyimpan-beras-agar-tahan-lama',
    category: 'Tips Masak',
    author: 'Admin',
    status: 'draft' as const,
    views: 0,
    publishedAt: null,
    createdAt: '2024-03-12',
  },
];

export default function AdminBlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Blog</h1>
          <p className="text-muted-foreground">
            Kelola artikel blog dan konten untuk pelanggan.
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Tulis Artikel Baru
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Cari artikel..."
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
              <option value="published">Diterbitkan</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Blogs Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Judul</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Penulis</TableHead>
                <TableHead>Views</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Diterbitkan</TableHead>
                <TableHead>Dibuat</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockBlogs.map((blog) => (
                <TableRow key={blog.id}>
                  <TableCell className="max-w-xs">
                    <p className="font-medium truncate">{blog.title}</p>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Folder className="h-3 w-3 text-muted-foreground" />
                      <span>{blog.category}</span>
                    </div>
                  </TableCell>
                  <TableCell>{blog.author}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-3 w-3 text-muted-foreground" />
                      <span className="font-semibold">{blog.views.toLocaleString()}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={blog.status === 'published' ? 'default' : 'secondary'}>
                      {blog.status === 'published' ? 'Diterbitkan' : 'Draft'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      <span>{blog.publishedAt || '-'}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      <span>{blog.createdAt}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/blog/${blog.slug}`} target="_blank">
                        <Button size="sm" variant="ghost">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Button size="sm" variant="ghost">
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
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


