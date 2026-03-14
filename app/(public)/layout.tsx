import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StoreInfoProvider } from "@/hooks/useStoreInfo";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <StoreInfoProvider>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </StoreInfoProvider>
  );
}
