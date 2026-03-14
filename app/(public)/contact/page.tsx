'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Alamat',
    detail: 'Jl. Basuki Rahmat No. 123, Situbondo, Jawa Timur 68312',
  },
  {
    icon: Phone,
    title: 'Telepon',
    detail: '0338-123456',
  },
  {
    icon: Mail,
    title: 'Email',
    detail: 'info@sembakositubondo.com',
  },
  {
    icon: Clock,
    title: 'Jam Operasional',
    detail: 'Setiap Hari: 08:00 – 21:00 WIB',
  },
];

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mx-auto max-w-2xl text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Hubungi Kami</h1>
        <p className="mt-3 text-muted-foreground">
          Ada pertanyaan atau masukan? Kami siap membantu Anda.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-5 max-w-5xl mx-auto">
        {/* Contact Info */}
        <div className="lg:col-span-2 space-y-4">
          {contactInfo.map((info) => (
            <Card key={info.title} className="border-none shadow-sm">
              <CardContent className="flex items-start gap-4 p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                  <info.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">{info.title}</p>
                  <p className="text-sm text-muted-foreground mt-0.5">{info.detail}</p>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* WhatsApp CTA */}
          <Card className="border-none shadow-sm bg-green-50 dark:bg-green-950/30">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900 flex-shrink-0">
                <MessageCircle className="h-5 w-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm">Chat WhatsApp</p>
                <p className="text-xs text-muted-foreground mt-0.5">Respon lebih cepat via WhatsApp</p>
              </div>
              <a
                href="https://wa.me/62338123456"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                  Chat
                </Button>
              </a>
            </CardContent>
          </Card>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>Kirim Pesan</CardTitle>
            </CardHeader>
            <CardContent>
              {submitted ? (
                <div className="text-center py-8">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                    <Send className="h-7 w-7 text-green-600" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Pesan Terkirim!</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Terima kasih telah menghubungi kami. Kami akan membalas pesan Anda dalam 1x24 jam.
                  </p>
                  <Button variant="outline" onClick={() => setSubmitted(false)}>
                    Kirim Pesan Lagi
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nama Lengkap</Label>
                      <Input id="name" placeholder="Masukkan nama" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="nama@email.com" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Nomor Telepon</Label>
                    <Input id="phone" placeholder="08xx-xxxx-xxxx" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subjek</Label>
                    <Input id="subject" placeholder="Perihal pesan Anda" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Pesan</Label>
                    <Textarea
                      id="message"
                      placeholder="Tulis pesan Anda..."
                      rows={5}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full gap-2" disabled={isSubmitting}>
                    <Send className="h-4 w-4" />
                    {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
