import { Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { EmptyState } from '@/components/ui/EmptyState';
import { Reveal } from '@/components/ui/Reveal';
import { getBook } from '@/data/books';
import { BookCard } from '@/features/books/components/BookCard';
import { useCart } from '@/features/cart/CartContext';
import { useFavorites } from '@/features/favorites/FavoritesContext';
import { useToast } from '@/features/toast/ToastContext';
import type { Book } from '@/types';
import { formatPrice } from '@/utils/format';
import styles from './FavoritesPage.module.css';

export default function FavoritesPage() {
  const { ids } = useFavorites();
  const { add, open } = useCart();
  const { notify } = useToast();
  const favorites = ids.map(getBook).filter((book): book is Book => Boolean(book));
  const total = favorites.reduce((sum, book) => sum + book.price, 0);

  const addAll = () => {
    favorites.forEach((book) => add(book));
    notify(`${favorites.length} livros adicionados à sacola.`, { action: { label: 'Ver sacola', onClick: open } });
  };

  return (
    <div className={styles.page}>
      <title>Favoritos | Livraria Entrelinhas</title>
      <header className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Início', to: '/' }, { label: 'Favoritos' }]} />
          <div className={styles.heading}>
            <div>
              <h1 className={styles.title}>
                Seus <em>favoritos</em>
              </h1>
              <p className={styles.subtitle}>
                {favorites.length > 0
                  ? `${favorites.length} ${favorites.length === 1 ? 'livro salvo' : 'livros salvos'} · ${formatPrice(total)} no total`
                  : 'Salve livros tocando no coração para encontrá-los depois.'}
              </p>
            </div>
            {favorites.length > 0 && (
              <button type="button" className="btn btn--primary" onClick={addAll}>
                <ShoppingBag size={17} /> Adicionar todos à sacola
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="container">
        {favorites.length > 0 ? (
          <div className={styles.grid}>
            {favorites.map((book, index) => (
              <Reveal key={book.id} delay={(index % 4) * 70}>
                <BookCard book={book} />
              </Reveal>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Heart}
            title="Nenhum favorito ainda"
            description="Explore o catálogo e toque no coração dos livros que quiser guardar para depois."
            action={
              <Link to="/catalogo" className="btn btn--primary">
                Explorar catálogo
              </Link>
            }
          />
        )}
      </div>
    </div>
  );
}
