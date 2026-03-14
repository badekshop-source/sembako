'use client';

import { Truck, Package } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import type { DeliveryType } from '@/types';

interface DeliveryTypeSelectorProps {
  value: DeliveryType;
  onChange: (value: DeliveryType) => void;
  deliveryCost: number;
  isFreeShipping?: boolean;
}

export function DeliveryTypeSelector({
  value,
  onChange,
  deliveryCost,
  isFreeShipping = false,
}: DeliveryTypeSelectorProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Pilih Jenis Pengiriman</CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup value={value} onValueChange={(v) => onChange(v as DeliveryType)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Delivery */}
            <div className="relative">
              <RadioGroupItem value="delivery" id="delivery" className="sr-only" />
              <Label
                htmlFor="delivery"
                className={`flex flex-col items-center justify-center p-6 border-2 rounded-lg cursor-pointer transition-all ${
                  value === 'delivery' ? 'border-primary bg-primary/5' : 'border-muted hover:border-primary/50'
                }`}
              >
                <Truck className={`h-8 w-8 mb-3 ${value === 'delivery' ? 'text-primary' : 'text-muted-foreground'}`} />
                <p className="font-medium mb-1">Antar ke Alamat</p>
                <p className="text-sm text-muted-foreground">
                  {isFreeShipping ? (
                    <span className="text-green-600">Gratis Ongkir</span>
                  ) : (
                    `Rp ${deliveryCost.toLocaleString('id-ID')}`
                  )}
                </p>
              </Label>
            </div>

            {/* Pickup */}
            <div className="relative">
              <RadioGroupItem value="pickup" id="pickup" className="sr-only" />
              <Label
                htmlFor="pickup"
                className={`flex flex-col items-center justify-center p-6 border-2 rounded-lg cursor-pointer transition-all ${
                  value === 'pickup' ? 'border-primary bg-primary/5' : 'border-muted hover:border-primary/50'
                }`}
              >
                <Package className={`h-8 w-8 mb-3 ${value === 'pickup' ? 'text-primary' : 'text-muted-foreground'}`} />
                <p className="font-medium mb-1">Ambil di Toko</p>
                <p className="text-sm text-green-600">Gratis</p>
              </Label>
            </div>
          </div>
        </RadioGroup>

        {/* Delivery Info */}
        {value === 'delivery' && (
          <div className="mt-4 p-4 bg-muted/50 rounded-lg">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Waktu Pengiriman:</strong> Pesanan akan dikirim
              pada hari yang sama untuk pesanan sebelum jam 14:00
            </p>
          </div>
        )}

        {/* Pickup Info */}
        {value === 'pickup' && (
          <div className="mt-4 p-4 bg-muted/50 rounded-lg">
            <p className="text-sm text-muted-foreground mb-2">
              <strong className="text-foreground">Alamat Toko:</strong>
            </p>
            <p className="text-sm">
              Jl. Basuki Rahmat No. 123, Situbondo, Jawa Timur 68312
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Jam buka: 08:00 - 21:00
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
