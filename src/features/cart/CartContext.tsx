import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { getBook } from '@/data/books';
import type { Book, CartItem } from '@/types';
import { findCoupon, type Coupon } from './pricing';

const STORAGE_KEY = 'entrelinhas:cart';
const COUPON_KEY = 'entrelinhas:coupon';

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  coupon?: Coupon;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (book: Book, quantity?: number) => void;
  /** Remove o item e devolve uma função para desfazer a remoção. */
  remove: (bookId: string) => () => void;
  setQuantity: (bookId: string, quantity: number) => void;
  applyCoupon: (code: string) => Coupon | undefined;
  removeCoupon: () => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

type StoredItem = { id: string; quantity: number };

function loadCart(): CartItem[] {
  try {
    const stored: StoredItem[] = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return stored.flatMap(({ id, quantity }) => {
      const book = getBook(id);
      return book && quantity > 0 ? [{ book, quantity: Math.min(quantity, book.stock) }] : [];
    });
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart);
  const [coupon, setCoupon] = useState<Coupon | undefined>(() => findCoupon(localStorage.getItem(COUPON_KEY) ?? ''));
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const stored: StoredItem[] = items.map(({ book, quantity }) => ({ id: book.id, quantity }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  }, [items]);

  useEffect(() => {
    if (coupon) localStorage.setItem(COUPON_KEY, coupon.code);
    else localStorage.removeItem(COUPON_KEY);
  }, [coupon]);

  const add = useCallback((book: Book, quantity = 1) => {
    setItems((current) => {
      const existing = current.find((item) => item.book.id === book.id);
      if (existing) {
        return current.map((item) =>
          item.book.id === book.id ? { ...item, quantity: Math.min(item.quantity + quantity, book.stock) } : item,
        );
      }
      return [...current, { book, quantity: Math.min(quantity, book.stock) }];
    });
  }, []);

  const remove = useCallback((bookId: string) => {
    let removed: { item: CartItem; index: number } | undefined;
    setItems((current) => {
      const index = current.findIndex((item) => item.book.id === bookId);
      if (index === -1) return current;
      removed = { item: current[index], index };
      return current.filter((item) => item.book.id !== bookId);
    });
    return () => {
      if (!removed) return;
      const { item, index } = removed;
      setItems((current) => {
        if (current.some((entry) => entry.book.id === item.book.id)) return current;
        const next = [...current];
        next.splice(index, 0, item);
        return next;
      });
    };
  }, []);

  const setQuantity = useCallback((bookId: string, quantity: number) => {
    setItems((current) =>
      current.map((item) =>
        item.book.id === bookId ? { ...item, quantity: Math.max(1, Math.min(quantity, item.book.stock)) } : item,
      ),
    );
  }, []);

  const applyCoupon = useCallback((code: string) => {
    const found = findCoupon(code);
    if (found) setCoupon(found);
    return found;
  }, []);

  const removeCoupon = useCallback(() => setCoupon(undefined), []);
  const clear = useCallback(() => {
    setItems([]);
    setCoupon(undefined);
  }, []);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((total, item) => total + item.quantity, 0);
    const subtotal = Math.round(items.reduce((total, item) => total + item.quantity * item.book.price, 0) * 100) / 100;
    return { items, count, subtotal, coupon, isOpen, open, close, add, remove, setQuantity, applyCoupon, removeCoupon, clear };
  }, [items, coupon, isOpen, open, close, add, remove, setQuantity, applyCoupon, removeCoupon, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart deve ser usado dentro de <CartProvider>.');
  return context;
}
