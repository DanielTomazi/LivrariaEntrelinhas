import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router';
import { Price } from '@/components/ui/Price';
import { Rating } from '@/components/ui/Rating';
import { categoryLabel, discountPercent } from '@/data/books';
import { FavoriteButton } from '@/features/favorites/FavoriteButton';
import { useAddToCart } from '@/features/books/useAddToCart';
import type { Book } from '@/types';
import { BookCover } from './BookCover';
import styles from './BookCard.module.css';

interface BookCardProps {
  book: Book;
  layout?: 'grid' | 'list';
  priority?: boolean;
}

export function BookBadges({ book }: { book: Book }) {
  const discount = discountPercent(book);
  if (!discount && !book.isNew && !book.bestseller) return null;
  return (
    <div className={styles.badges}>
      {discount > 0 && <span className={`${styles.badge} ${styles.sale}`}>-{discount}%</span>}
      {book.isNew && <span className={styles.badge}>Novidade</span>}
      {book.bestseller && !book.isNew && !discount && <span className={styles.badge}>Mais vendido</span>}
    </div>
  );
}

export function BookCard({ book, layout = 'grid', priority }: BookCardProps) {
  const addToCart = useAddToCart();
  const href = `/livro/${book.id}`;

  return (
    <article className={`${styles.card} ${styles[layout]}`}>
      <div className={styles.media}>
        <Link to={href} className={styles.coverLink} aria-label={`Ver detalhes de ${book.title}`} tabIndex={-1}>
          <BookCover book={book} priority={priority} className={styles.cover} />
        </Link>
        <BookBadges book={book} />
        <div className={styles.favorite}>
          <FavoriteButton book={book} />
        </div>
        {layout === 'grid' && (
          <button type="button" className={styles.quickAdd} onClick={() => addToCart(book)} aria-label={`Adicionar ${book.title} à sacola`}>
            <ShoppingBag size={16} />
            <span>Adicionar à sacola</span>
          </button>
        )}
      </div>

      <div className={styles.info}>
        <div className={styles.meta}>
          <span className={styles.category}>{categoryLabel(book.category)}</span>
          <Rating value={book.rating} />
        </div>
        <h3 className={styles.title}>
          <Link to={href}>{book.title}</Link>
        </h3>
        <p className={styles.author}>{book.author}</p>
        {layout === 'list' && <p className={styles.description}>{book.description}</p>}
        <div className={styles.footer}>
          <Price value={book.price} original={book.originalPrice} size="sm" />
          {layout === 'list' && (
            <button type="button" className="btn btn--primary btn--sm" onClick={() => addToCart(book)}>
              <ShoppingBag size={15} /> Adicionar
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
