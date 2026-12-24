import { useCart } from '@/features/cart/CartContext';
import { useToast } from '@/features/toast/ToastContext';
import type { Book } from '@/types';

/** Adiciona um livro à sacola e mostra uma notificação com atalho para abri-la. */
export function useAddToCart() {
  const { add, open } = useCart();
  const { notify } = useToast();
  return (book: Book, quantity = 1) => {
    add(book, quantity);
    notify(`“${book.title}” foi adicionado à sacola.`, { action: { label: 'Ver sacola', onClick: open } });
  };
}
