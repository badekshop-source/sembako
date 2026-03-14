'use client';

import { useState } from 'react';
import { MapPin, Plus, Edit2, Trash2, Home, Building2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';
import Link from 'next/link';

export default function AddressPage() {
  const { user, isLoading, isAuthenticated } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-32">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-3 text-muted-foreground">Memuat alamat...</span>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <MapPin className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
          <h1 className="text-2xl font-bold mb-2">Masuk untuk melihat alamat</h1>
          <p className="text-muted-foreground mb-8">
            Anda harus login terlebih dahulu untuk mengelola alamat pengiriman.
          </p>
          <Link href="/login">
            <Button>Masuk Sekarang</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Alamat Saya</h1>
          <p className="text-muted-foreground mt-1">Kelola alamat pengiriman Anda</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Tambah Alamat
        </Button>
      </div>

      {/* Empty State */}
      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center text-center py-16">
          <MapPin className="h-16 w-16 text-muted-foreground/30 mb-4" />
          <h3 className="font-semibold text-lg mb-2">Belum ada alamat</h3>
          <p className="text-sm text-muted-foreground mb-6">
            Tambahkan alamat pengiriman untuk mempercepat proses checkout.
          </p>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Tambah Alamat Pertama
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
