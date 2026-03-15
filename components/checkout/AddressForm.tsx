'use client';

import { useState, useEffect } from 'react';
import { Plus, MapPin, Trash2, Edit2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { SimpleModal } from '@/components/ui/simple-modal';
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
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editAddress, setEditAddress] = useState<Address | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [addressList, setAddressList] = useState<Address[]>([]);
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

  // Fetch addresses from API
  useEffect(() => {
    async function fetchAddresses() {
      setLoading(true);
      try {
        const res = await fetch('/api/addresses');
        if (res.ok) {
          const data = await res.json();
          setAddressList(data);
        }
      } finally {
        setLoading(false);
      }
    }
    fetchAddresses();
  }, []);

  // Reset form when dialog closes
  useEffect(() => {
    if (!isAddDialogOpen) {
      setFormData({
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
    }
  }, [isAddDialogOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Validate required fields
    if (!formData.label.trim()) {
      alert('Mohon isi label alamat');
      return;
    }
    if (!formData.recipientName.trim()) {
      alert('Mohon isi nama penerima');
      return;
    }
    if (!formData.phone.trim()) {
      alert('Mohon isi nomor HP');
      return;
    }
    const phoneRegex = /^(08\d{8,11}|62\d{8,11})$/;
    if (!phoneRegex.test(formData.phone.trim())) {
      alert('Nomor HP tidak valid. Gunakan format 08XXXXXXXX atau 62XXXXXXXX');
      return;
    }
    if (!formData.province) {
      alert('Mohon pilih provinsi');
      return;
    }
    if (!formData.city.trim()) {
      alert('Mohon isi kota/kabupaten');
      return;
    }
    if (!formData.district.trim()) {
      alert('Mohon isi kecamatan');
      return;
    }
    if (!formData.postalCode.trim()) {
      alert('Mohon isi kode pos');
      return;
    }
    if (!formData.address.trim()) {
      alert('Mohon isi alamat lengkap');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/addresses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          label: formData.label.trim(),
          recipientName: formData.recipientName.trim(),
          phone: formData.phone.trim(),
          province: formData.province,
          city: formData.city.trim(),
          district: formData.district.trim(),
          postalCode: formData.postalCode.trim(),
          address: formData.address.trim(),
          isDefault: false,
        }),
      });
      if (res.ok) {
        setIsAddDialogOpen(false);
        setFormData({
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
        // Refresh address list
        const updated = await fetch('/api/addresses');
        if (updated.ok) {
          setAddressList(await updated.json());
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <CardWrapper title="Alamat Pengiriman">
      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : addressList.length > 0 ? (
        <div className="space-y-3">
          {addressList.map((address) => (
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
                      setEditAddress(address);
                      setEditDialogOpen(true);
                    }}
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive"
                    onClick={async (e) => {
                      e.stopPropagation();
                      if (confirm('Hapus alamat ini?')) {
                        setLoading(true);
                        await fetch('/api/addresses/actions', {
                          method: 'DELETE',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ id: address.id }),
                        });
                        // Refresh address list
                        const updated = await fetch('/api/addresses');
                        if (updated.ok) {
                          setAddressList(await updated.json());
                        }
                        setLoading(false);
                      }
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

      {/* Edit Address Modal */}
      <SimpleModal
        isOpen={editDialogOpen}
        onClose={() => {
          setEditDialogOpen(false);
          setEditAddress(null);
        }}
        title="Edit Alamat"
      >
        {editAddress && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setLoading(true);
              await fetch('/api/addresses/actions', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  id: editAddress.id,
                  label: editAddress.label,
                  recipientName: editAddress.recipientName,
                  phone: editAddress.phone,
                  province: editAddress.province,
                  city: editAddress.city,
                  district: editAddress.district,
                  postalCode: editAddress.postalCode,
                  address: editAddress.address,
                  isDefault: editAddress.isDefault,
                }),
              });
              setEditDialogOpen(false);
              setEditAddress(null);
              // Refresh address list
              const updated = await fetch('/api/addresses');
              if (updated.ok) {
                setAddressList(await updated.json());
              }
              setLoading(false);
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="edit-label">Label</Label>
              <input
                id="edit-label"
                type="text"
                value={editAddress.label}
                onChange={(e) => setEditAddress({ ...editAddress, label: e.target.value })}
                className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/50"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-recipientName">Nama Penerima *</Label>
                <input
                  id="edit-recipientName"
                  type="text"
                  value={editAddress.recipientName}
                  onChange={(e) => setEditAddress({ ...editAddress, recipientName: e.target.value })}
                  required
                  className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-phone">No. HP *</Label>
                <input
                  id="edit-phone"
                  type="tel"
                  value={editAddress.phone}
                  onChange={(e) => setEditAddress({ ...editAddress, phone: e.target.value })}
                  required
                  className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/50"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-province">Provinsi *</Label>
              <input
                id="edit-province"
                type="text"
                value={editAddress.province}
                onChange={(e) => setEditAddress({ ...editAddress, province: e.target.value })}
                required
                className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-city">Kota/Kabupaten *</Label>
              <input
                id="edit-city"
                type="text"
                value={editAddress.city}
                onChange={(e) => setEditAddress({ ...editAddress, city: e.target.value })}
                required
                className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-district">Kecamatan *</Label>
              <input
                id="edit-district"
                type="text"
                value={editAddress.district}
                onChange={(e) => setEditAddress({ ...editAddress, district: e.target.value })}
                required
                className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-postalCode">Kode Pos *</Label>
              <input
                id="edit-postalCode"
                type="text"
                value={editAddress.postalCode}
                onChange={(e) => setEditAddress({ ...editAddress, postalCode: e.target.value })}
                required
                className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-address">Alamat Lengkap *</Label>
              <textarea
                id="edit-address"
                value={editAddress.address}
                onChange={(e) => setEditAddress({ ...editAddress, address: e.target.value })}
                required
                rows={3}
                className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/50 min-h-16"
              />
            </div>
            <button
              type="submit"
              className="w-full h-10 px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-medium transition-colors"
            >
              Simpan Perubahan
            </button>
          </form>
        )}
      </SimpleModal>

      {/* Add Address Button */}
      <Button
        variant="outline"
        className="w-full mt-4"
        onClick={() => setIsAddDialogOpen(true)}
      >
        <Plus className="h-4 w-4 mr-2" />
        Tambah Alamat Baru
      </Button>

      {/* Simple Modal */}
      <SimpleModal
        isOpen={isAddDialogOpen}
        onClose={() => setIsAddDialogOpen(false)}
        title="Tambah Alamat Baru"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="label">Label (misal: Rumah, Kantor)</Label>
                  <input
                    id="label"
                    type="text"
                    value={formData.label}
                    onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                    placeholder="Rumah"
                    className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/50"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="recipientName">Nama Penerima *</Label>
                    <input
                      id="recipientName"
                      type="text"
                      value={formData.recipientName}
                      onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
                      required
                      className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">No. HP *</Label>
                    <input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="08123456789"
                      required
                      className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/50"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="province">Provinsi *</Label>
                  <select
                    id="province"
                    value={formData.province || ''}
                    onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                    required
                    className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/50"
                  >
                    <option value="">Pilih provinsi</option>
                    <option value="jawatimur">Jawa Timur</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">Kota/Kabupaten *</Label>
                  <input
                    id="city"
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="Situbondo"
                    required
                    className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="district">Kecamatan *</Label>
                  <input
                    id="district"
                    type="text"
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    placeholder="Situbondo"
                    required
                    className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="postalCode">Kode Pos *</Label>
                  <input
                    id="postalCode"
                    type="text"
                    value={formData.postalCode}
                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                    placeholder="68312"
                    required
                    className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Alamat Lengkap *</Label>
                  <textarea
                    id="address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Jl. Contoh No. 123"
                    required
                    rows={3}
                    className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/50 min-h-16"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full h-10 px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-medium transition-colors"
                >
                  Simpan Alamat
                </button>
              </form>
        </SimpleModal>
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
