import { CartDrawer } from '@/components/catalog/CartDrawer';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { ScrollToTop } from '@/components/ui/ScrollToTop';
import { CartProvider } from '@/context/CartContext';
import { ToastProvider } from '@/context/ToastContext';
import { About } from '@/sections/About';
import { Catalog } from '@/sections/Catalog';
import { Contact } from '@/sections/Contact';
import { Features } from '@/sections/Features';
import { Hero } from '@/sections/Hero';
import { Testimonials } from '@/sections/Testimonials';

export default function App() {
  return (
    <ToastProvider>
      <CartProvider>
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo">
          <Hero />
          <Features />
          <Catalog />
          <About />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
        <CartDrawer />
        <ScrollToTop />
      </CartProvider>
    </ToastProvider>
  );
}
