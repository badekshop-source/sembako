'use client';

import { CreditCard, QrCode, Wallet, Building2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

interface PaymentMethodSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

const paymentMethods = [
  {
    id: 'midtrans',
    name: 'Midtrans',
    description: 'Transfer Bank, GoPay, OVO, QRIS, Kartu Kredit, dll.',
    icon: CreditCard,
    recommended: true,
  },
  {
    id: 'cod',
    name: 'COD (Bayar di Tempat)',
    description: 'Bayar tunai saat barang diterima',
    icon: Wallet,
    recommended: false,
  },
];

export function PaymentMethodSelector({
  value,
  onChange,
}: PaymentMethodSelectorProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold mb-4">Metode Pembayaran</h3>

        <RadioGroup value={value} onValueChange={onChange}>
          {paymentMethods.map((method) => (
            <div key={method.id} className="space-y-2">
              <div className="relative">
                <RadioGroupItem value={method.id} id={method.id} className="sr-only" />
                <Label
                  htmlFor={method.id}
                  className={`flex items-start gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    value === method.id
                      ? 'border-primary bg-primary/5'
                      : 'border-muted hover:border-primary/50'
                  }`}
                >
                  <method.icon
                    className={`h-6 w-6 flex-shrink-0 mt-0.5 ${
                      value === method.id ? 'text-primary' : 'text-muted-foreground'
                    }`}
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{method.name}</p>
                      {method.recommended && (
                        <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded">
                          Direkomendasikan
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {method.description}
                    </p>
                  </div>
                </Label>
              </div>

              {/* Midtrans Options - shown when selected */}
              {method.id === 'midtrans' && value === 'midtrans' && (
                <div className="ml-12 mt-2 p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm font-medium mb-3">Pilih Metode Pembayaran:</p>
                  <div className="grid grid-cols-2 gap-2">
                    <PaymentOption name="BCA Virtual Account" icon={Building2} />
                    <PaymentOption name="Mandiri Virtual Account" icon={Building2} />
                    <PaymentOption name="BNI Virtual Account" icon={Building2} />
                    <PaymentOption name="BRI Virtual Account" icon={Building2} />
                    <PaymentOption name="GoPay" icon={Wallet} />
                    <PaymentOption name="OVO" icon={Wallet} />
                    <PaymentOption name="QRIS" icon={QrCode} />
                    <PaymentOption name="Kartu Kredit" icon={CreditCard} />
                  </div>
                </div>
              )}
            </div>
          ))}
        </RadioGroup>

        <Separator className="my-4" />

        {/* Payment Security Notice */}
        <div className="flex items-start gap-2 text-sm text-muted-foreground">
          <svg
            className="h-5 w-5 text-green-600 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
          <p>
            Transaksi Anda aman dan terenkripsi. Kami menggunakan sistem pembayaran yang
            terpercaya untuk melindungi data Anda.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function PaymentOption({ name, icon: Icon }: { name: string; icon: any }) {
  return (
    <div className="flex items-center gap-2 p-2 border rounded hover:bg-muted/50 cursor-pointer">
      <Icon className="h-4 w-4 text-muted-foreground" />
      <span className="text-sm">{name}</span>
    </div>
  );
}
