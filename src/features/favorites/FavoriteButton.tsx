import { Heart } from 'lucide-react';
import type { Book } from '@/types';
import { useToast } from '@/features/toast/ToastContext';
import { useFavorites } from './FavoritesContext';
import styles from './FavoriteButton.module.css';

interface FavoriteButtonProps {
  book: Book;
  variant?: 'floating' | 'outline';
}

export function FavoriteButton({ book, variant = 'floating' }: FavoriteButtonProps) {
  const { has, toggle } = useFavorites();
  const { notify } = useToast();
  const active = has(book.id);

  return (
    <button
      type="button"
      className={`${styles.button} ${styles[variant]} ${active ? styles.active : ''}`}
      aria-pressed={active}
      aria-label={active ? `Remover ${book.title} dos favoritos` : `Adicionar ${book.title} aos favoritos`}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        const added = toggle(book.id);
        notify(added ? `“${book.title}” foi salvo nos favoritos.` : `“${book.title}” saiu dos favoritos.`, {
          type: 'info',
          action: { label: 'Desfazer', onClick: () => toggle(book.id) },
        });
      }}
    >
      <Heart size={18} strokeWidth={1.8} />
      {variant === 'outline' && <span>{active ? 'Salvo' : 'Favoritar'}</span>}
    </button>
  );
}
