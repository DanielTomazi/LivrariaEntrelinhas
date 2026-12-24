import type { ReactNode } from 'react';
import { CartProvider } from '@/features/cart/CartContext';
import { FavoritesProvider } from '@/features/favorites/FavoritesContext';
import { CommandPaletteProvider } from '@/features/search/CommandPaletteContext';
import { ThemeProvider } from '@/features/theme/ThemeContext';
import { ToastProvider } from '@/features/toast/ToastContext';

/** Reúne todos os provedores de estado global da aplicação. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <ToastProvider>
        <FavoritesProvider>
          <CartProvider>
            <CommandPaletteProvider>{children}</CommandPaletteProvider>
          </CartProvider>
        </FavoritesProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
