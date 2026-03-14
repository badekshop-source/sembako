import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Authentication - Sembako Situbondo',
  description: 'Login atau daftar untuk mulai berbelanja di Sembako Situbondo',
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      {children}
    </div>
  );
}
