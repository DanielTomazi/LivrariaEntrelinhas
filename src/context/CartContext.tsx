import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { books } from '@/data/books';
import type { Book, CartItem } from '@/types';

const STORAGE_KEY = 'entrelinhas:cart';

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (book: Book) => void;
  remove: (bookId: string) => void;
  setQuantity: (bookId: string, quantity: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

type StoredItem = { id: string; quantity: number };

function loadCart(): CartItem[] {
  try {
    const stored: StoredItem[] = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return stored.flatMap(({ id, quantity }) => {
      const book = books.find((item) => item.id === id);
      return book && quantity > 0 ? [{ book, quantity }] : [];
    });
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const stored: StoredItem[] = items.map(({ book, quantity }) => ({ id: book.id, quantity }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  }, [items]);

  const add = useCallback((book: Book) => {
    setItems((current) => {
      const existing = current.find((item) => item.book.id === book.id);
      if (existing) {
        return current.map((item) =>
          item.book.id === book.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...current, { book, quantity: 1 }];
    });
  }, []);

  const remove = useCallback((bookId: string) => {
    setItems((current) => current.filter((item) => item.book.id !== bookId));
  }, []);

  const setQuantity = useCallback((bookId: string, quantity: number) => {
    setItems((current) =>
      quantity <= 0
        ? current.filter((item) => item.book.id !== bookId)
        : current.map((item) => (item.book.id === bookId ? { ...item, quantity } : item)),
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((total, item) => total + item.quantity, 0);
    const subtotal = items.reduce((total, item) => total + item.quantity * item.book.price, 0);
    return { items, count, subtotal, isOpen, open, close, add, remove, setQuantity, clear };
  }, [items, isOpen, open, close, add, remove, setQuantity, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart deve ser usado dentro de <CartProvider>.');
  return context;
}
