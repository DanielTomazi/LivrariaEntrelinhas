import { Suspense } from 'react';
import { Outlet } from 'react-router';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { MobileTabBar } from '@/components/layout/MobileTabBar';
import { ScrollManager } from '@/components/layout/ScrollManager';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { PageSkeleton } from '@/components/ui/Skeleton';
import { ScrollToTop } from '@/components/ui/ScrollToTop';
import { CartDrawer } from '@/features/cart/CartDrawer';
import { CommandPalette } from '@/features/search/CommandPalette';

export function RootLayout() {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <ScrollProgress />
      <ScrollManager />
      <AnnouncementBar />
      <Header />
      <main id="conteudo">
        <Suspense fallback={<PageSkeleton />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <CartDrawer />
      <CommandPalette />
      <MobileTabBar />
      <ScrollToTop />
    </>
  );
}
