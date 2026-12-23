import { Plus } from 'lucide-react';
import { Rating } from '@/components/ui/Rating';
import { categoryLabel } from '@/data/books';
import type { Book } from '@/types';
import { formatPrice } from '@/utils/format';
import styles from './BookCard.module.css';

interface BookCardProps {
  book: Book;
  onSelect: (book: Book) => void;
  onAdd: (book: Book) => void;
}

export function BookCard({ book, onSelect, onAdd }: BookCardProps) {
  return (
    <article className={styles.card}>
      <button
        type="button"
        className={styles.coverButton}
        onClick={() => onSelect(book)}
        aria-label={`Ver detalhes de ${book.title}`}
      >
        <div className={styles.cover}>
          <img src={book.cover} alt="" loading="lazy" width={600} height={800} />
          <span className={styles.quickView}>Ver detalhes</span>
        </div>
      </button>

      <div className={styles.info}>
        <div className={styles.meta}>
          <span className={styles.category}>{categoryLabel(book.category)}</span>
          <Rating value={book.rating} />
        </div>
        <h3 className={styles.title}>
          <button type="button" onClick={() => onSelect(book)}>
            {book.title}
          </button>
        </h3>
        <p className={styles.author}>{book.author}</p>

        <div className={styles.footer}>
          <span className={styles.price}>{formatPrice(book.price)}</span>
          <button
            type="button"
            className={styles.add}
            onClick={() => onAdd(book)}
            aria-label={`Adicionar ${book.title} à sacola`}
          >
            <Plus size={16} />
            <span>Adicionar</span>
          </button>
        </div>
      </div>
    </article>
  );
}
