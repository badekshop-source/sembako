'use client';

import { useState } from 'react';
import {
  Search,
  Star,
  StarHalf,
  MoreVertical,
  Eye,
  EyeOff,
  CheckCircle,
  XCircle,
  Trash2,
  ThumbsUp,
  ThumbsDown,
} from 'lucide-react';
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
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const mockReviews = [
  {
    id: '1',
    product: 'Beras Premium 5kg',
    customer: 'Budi Santoso',
    avatar: null,
    rating: 5,
    comment: 'Berasnya sangat bagus, pulen dan wangi. Akan pesan lagi!',
    isVerified: true,
    isVisible: true,
    date: '2024-03-14',
    helpful: 12,
    notHelpful: 0,
  },
  {
    id: '2',
    product: 'Minyak Goreng Bimoli 2L',
    customer: 'Siti Aminah',
    avatar: null,
    rating: 4,
    comment: 'Minyak gorengnya jernih dan awet. Pengiriman cepat.',
    isVerified: true,
    isVisible: true,
    date: '2024-03-13',
    helpful: 8,
    notHelpful: 1,
  },
  {
    id: '3',
    product: 'Telur Ayam Negeri 1kg',
    customer: 'Ahmad Hidayat',
    avatar: null,
    rating: 3,
    comment: 'Telurnya fresh tapi kadang ada yang pecah. Tolong lebih hati-hati saat pengiriman.',
    isVerified: true,
    isVisible: true,
    date: '2024-03-12',
    helpful: 3,
    notHelpful: 2,
  },
  {
    id: '4',
    product: 'Gula Pasir Gulaku 1kg',
    customer: 'Dewi Lestari',
    avatar: null,
    rating: 5,
    comment: 'Gula manis dan kualitas baik. Sangat recommended!',
    isVerified: true,
    isVisible: false,
    date: '2024-03-10',
    helpful: 0,
    notHelpful: 0,
  },
];

export default function AdminReviewsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVisibility, setSelectedVisibility] = useState('all');

  const renderStars = (rating: number) => {
    return (
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => {
          if (rating >= star) {
            return <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />;
          }
          if (rating >= star - 0.5) {
            return <StarHalf key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />;
          }
          return <Star key={star} className="h-4 w-4 text-muted-foreground" />;
        })}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Review Produk</h1>
          <p className="text-muted-foreground">
            Kelola review pelanggan dan moderasi konten.
          </p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Cari review..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={selectedVisibility}
              onChange={(e) => setSelectedVisibility(e.target.value)}
              className="w-[200px] rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="all">Semua</option>
              <option value="visible">Terlihat</option>
              <option value="hidden">Tersembunyi</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Reviews Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produk</TableHead>
                <TableHead>Pelanggan</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Komentar</TableHead>
                <TableHead>Berguna</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Tanggal</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockReviews.map((review) => (
                <TableRow key={review.id}>
                  <TableCell className="font-medium">{review.product}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>{review.customer.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span>{review.customer}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {renderStars(review.rating)}
                      <span className="font-semibold">({review.rating}/5)</span>
                    </div>
                  </TableCell>
                  <TableCell className="max-w-xs">
                    <p className="text-sm line-clamp-2">{review.comment}</p>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <ThumbsUp className="h-3 w-3 text-green-600" />
                      <span className="text-sm">{review.helpful}</span>
                      <ThumbsDown className="h-3 w-3 text-red-600" />
                      <span className="text-sm">{review.notHelpful}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-2">
                      {review.isVerified && (
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-3 w-3 text-green-600" />
                          <span className="text-xs text-green-600">Verified Purchase</span>
                        </div>
                      )}
                      {review.isVisible ? (
                        <Badge variant="default">Terlihat</Badge>
                      ) : (
                        <Badge variant="secondary">Tersembunyi</Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>{review.date}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button size="sm" variant="ghost">
                        <Eye className="h-4 w-4" />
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


