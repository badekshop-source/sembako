'use client';

import { useState } from 'react';
import { Plus, MapPin, Trash2, Edit2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import type { Address } from '@/types';

interface AddressFormProps {
  addresses?: Address[];
  selectedAddress?: Address | null;
  onAddressSelect: (address: Address) => void;
  onAddAddress?: (address: Omit<Address, 'id' | 'userId' | 'createdAt'>) => void;
}

export function AddressForm({
  addresses = [],
  selectedAddress,
  onAddressSelect,
  onAddAddress,
}: AddressFormProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [formData, setFormData] = useState<{
    label: string;
    recipientName: string;
    phone: string;
    address: string;
    province: string | null;
    city: string;
    district: string;
    postalCode: string;
    isDefault: boolean;
  }>({
    label: '',
    recipientName: '',
    phone: '',
    address: '',
    province: null,
    city: '',
    district: '',
    postalCode: '',
    isDefault: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onAddAddress) {
      onAddAddress({
        ...formData,
        province: formData.province || '',
      });
      setIsAddDialogOpen(false);
    }
  };

  return (
    <CardWrapper title="Alamat Pengiriman">
      {addresses.length > 0 ? (
        <div className="space-y-3">
          {addresses.map((address) => (
            <div
              key={address.id}
              onClick={() => onAddressSelect(address)}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                selectedAddress?.id === address.id
                  ? 'border-primary bg-primary/5'
                  : 'border-muted hover:border-primary/50'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  {selectedAddress?.id === address.id && (
                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium">{address.recipientName}</p>
                      {address.isDefault && (
                        <Badge variant="secondary" className="text-xs">
                          Utama
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{address.phone}</p>
                    <p className="text-sm">
                      {address.address}, {address.district}, {address.city},{' '}
                      {address.province} {address.postalCode}
                    </p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Handle edit
                    }}
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Handle delete
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground mb-4">Belum ada alamat tersimpan</p>
        </div>
      )}

      {/* Add Address Button */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogTrigger>
          <Button variant="outline" className="w-full mt-4">
            <Plus className="h-4 w-4 mr-2" />
            Tambah Alamat Baru
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Tambah Alamat Baru</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="label">Label (misal: Rumah, Kantor)</Label>
              <Input
                id="label"
                value={formData.label}
                onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                placeholder="Rumah"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="recipientName">Nama Penerima *</Label>
                <Input
                  id="recipientName"
                  value={formData.recipientName}
                  onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">No. HP *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="08123456789"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="province">Provinsi *</Label>
              <Select
                value={formData.province || ''}
                onValueChange={(value) => setFormData({ ...formData, province: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih provinsi" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="jawatimur">Jawa Timur</SelectItem>
                  {/* Add more provinces as needed */}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="city">Kota/Kabupaten *</Label>
              <Input
                id="city"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="Situbondo"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="district">Kecamatan *</Label>
              <Input
                id="district"
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                placeholder="Situbondo"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="postalCode">Kode Pos *</Label>
              <Input
                id="postalCode"
                value={formData.postalCode}
                onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                placeholder="68312"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Alamat Lengkap *</Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Jl. Contoh No. 123"
                required
              />
            </div>
            <Button type="submit" className="w-full">
              Simpan Alamat
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </CardWrapper>
  );
}

function CardWrapper({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-card border rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      {children}
    </div>
  );
}
