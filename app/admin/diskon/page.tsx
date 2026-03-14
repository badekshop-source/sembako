'use client';

import { useState } from 'react';
import {
  Plus,
  MoreVertical,
  Edit2,
  Trash2,
  Copy,
  Eye,
  EyeOff,
  Calendar,
  Tag,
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
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

const mockDiscounts = [
  {
    id: '1',
    code: 'SEMBAKO10',
    type: 'percentage' as const,
    value: 10,
    minOrderAmount: 100000,
    maxDiscountAmount: 20000,
    usageLimit: 1000,
    usedCount: 342,
    validFrom: '2024-01-01',
    validTo: '2024-12-31',
    isActive: true,
    description: 'Diskon 10% untuk pembelian minimal Rp 100.000',
  },
  {
    id: '2',
    code: 'FREESHIP',
    type: 'fixed' as const,
    value: 15000,
    minOrderAmount: 150000,
    usageLimit: 500,
    usedCount: 189,
    validFrom: '2024-01-15',
    validTo: '2024-06-30',
    isActive: true,
    description: 'Gratis ongkir Rp 15.000 untuk pembelian minimal Rp 150.000',
  },
  {
    id: '3',
    code: 'NEWUSER',
    type: 'fixed' as const,
    value: 25000,
    minOrderAmount: 50000,
    usageLimit: 1000,
    usedCount: 578,
    validFrom: '2024-01-01',
    validTo: '2024-12-31',
    isActive: true,
    description: 'Diskon Rp 25.000 untuk pengguna baru',
  },
  {
    id: '4',
    code: 'FLASHSALE',
    type: 'percentage' as const,
    value: 20,
    minOrderAmount: 200000,
    maxDiscountAmount: 50000,
    usageLimit: 200,
    usedCount: 0,
    validFrom: '2024-03-15',
    validTo: '2024-03-31',
    isActive: true,
    description: 'Flash sale - diskon 20% untuk pembelian minimal Rp 200.000',
  },
];

export default function AdminDiscountsPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Kupon & Diskon</h1>
          <p className="text-muted-foreground">
            Kelola kode diskon dan promosi untuk pelanggan.
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Buat Diskon Baru
        </Button>
      </div>

      {/* Discounts Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Kode</TableHead>
                <TableHead>Tipe</TableHead>
                <TableHead>Nilai</TableHead>
                <TableHead>Minimal Order</TableHead>
                <TableHead>Validitas</TableHead>
                <TableHead>Penggunaan</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockDiscounts.map((discount) => (
                <TableRow key={discount.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="font-mono">
                        {discount.code}
                      </Badge>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => copyToClipboard(discount.code)}
                      >
                        {copiedCode === discount.code ? (
                          <Eye className="h-3 w-3" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </Button>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={discount.type === 'percentage' ? 'default' : 'secondary'}>
                      {discount.type === 'percentage' ? `${discount.value}%` : `Rp ${discount.value.toLocaleString()}`}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {discount.type === 'percentage' && discount.maxDiscountAmount && (
                      <span className="text-xs text-muted-foreground">
                        Max. Rp {discount.maxDiscountAmount.toLocaleString()}
                      </span>
                    )}
                  </TableCell>
                  <TableCell>
                    Rp {discount.minOrderAmount?.toLocaleString() || '-'}
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-sm">
                        <Calendar className="h-3 w-3 text-muted-foreground" />
                        <span>
                          {discount.validFrom} - {discount.validTo}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Tag className="h-3 w-3 text-muted-foreground" />
                        <span className="text-sm">
                          {discount.usedCount} / {discount.usageLimit}
                        </span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all"
                          style={{
                            width: `${(discount.usedCount / discount.usageLimit) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={discount.isActive ? 'default' : 'secondary'}>
                      {discount.isActive ? 'Aktif' : 'Nonaktif'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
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


