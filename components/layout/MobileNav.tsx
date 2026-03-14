'use client';

import Link from 'next/link';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  { name: 'Beranda', href: '/' },
  { name: 'Produk', href: '/produk' },
  { name: 'Tentang', href: '/about' },
  { name: 'Blog', href: '/blog' },
  { name: 'Kontak', href: '/contact' },
];

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const { user, isAuthenticated } = useAuth();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background md:hidden">
      <div className="fixed inset-y-0 left-0 w-full max-w-sm bg-background shadow-lg">
        <div className="flex items-center justify-between p-4 border-b">
          <span className="font-semibold">Menu</span>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="p-4 space-y-2">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={onClose}
              className="block py-2 px-4 rounded-md hover:bg-muted transition-colors"
            >
              {item.name}
            </Link>
          ))}

          {!isAuthenticated && (
            <>
              <Separator className="my-4" />
              <Link
                href="/login"
                onClick={onClose}
                className="block py-2 px-4 rounded-md hover:bg-muted transition-colors font-medium"
              >
                Masuk
              </Link>
              <Link
                href="/register"
                onClick={onClose}
                className="block py-2 px-4 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-center font-medium mt-2"
              >
                Daftar
              </Link>
            </>
          )}

          {isAuthenticated && (
            <>
              <Separator className="my-4" />
              <Link
                href="/pesanan"
                onClick={onClose}
                className="block py-2 px-4 rounded-md hover:bg-muted transition-colors"
              >
                Pesanan Saya
              </Link>
              <Link
                href="/profile"
                onClick={onClose}
                className="block py-2 px-4 rounded-md hover:bg-muted transition-colors"
              >
                Profil
              </Link>
              {(user?.role === 'admin' || user?.role === 'superadmin') && (
                <Link
                  href="/admin/dashboard"
                  onClick={onClose}
                  className="block py-2 px-4 rounded-md hover:bg-muted transition-colors text-primary"
                >
                  Admin Dashboard
                </Link>
              )}
              <Button
                variant="ghost"
                className="w-full justify-start mt-2 text-destructive"
                onClick={async () => {
                  await fetch('/api/auth/logout', { method: 'POST' });
                  window.location.href = '/login';
                }}
              >
                Keluar
              </Button>
            </>
          )}
        </nav>
      </div>
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
    </div>
  );
}
