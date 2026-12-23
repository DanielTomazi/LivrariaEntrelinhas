import { BookOpen, Building2, CalendarDays, ShoppingBag, Truck } from 'lucide-react';
import { Rating } from '@/components/ui/Rating';
import { categoryLabel } from '@/data/books';
import type { Book } from '@/types';
import { formatPrice } from '@/utils/format';
import styles from './BookDetails.module.css';

interface BookDetailsProps {
  book: Book;
  onAdd: (book: Book) => void;
}

export function BookDetails({ book, onAdd }: BookDetailsProps) {
  const installment = book.price / 3;

  return (
    <div className={styles.details}>
      <div className={styles.visual}>
        <img src={book.cover} alt={`Capa do livro ${book.title}`} width={600} height={800} />
      </div>

      <div className={styles.content}>
        <span className="eyebrow">{categoryLabel(book.category)}</span>
        <h2 className={styles.title}>{book.title}</h2>
        <p className={styles.author}>por {book.author}</p>
        <Rating value={book.rating} />

        <p className={styles.synopsis}>{book.synopsis}</p>

        <dl className={styles.specs}>
          <div>
            <dt>
              <BookOpen size={16} /> Páginas
            </dt>
            <dd>{book.pages}</dd>
          </div>
          <div>
            <dt>
              <CalendarDays size={16} /> Publicação
            </dt>
            <dd>{book.year}</dd>
          </div>
          <div>
            <dt>
              <Building2 size={16} /> Editora
            </dt>
            <dd>{book.publisher}</dd>
          </div>
        </dl>

        <div className={styles.buy}>
          <div>
            <p className={styles.price}>{formatPrice(book.price)}</p>
            <p className={styles.installment}>ou 3x de {formatPrice(installment)} sem juros</p>
          </div>
          <button type="button" className="btn btn--accent" onClick={() => onAdd(book)}>
            <ShoppingBag size={18} /> Adicionar à sacola
          </button>
        </div>

        <p className={styles.shipping}>
          <Truck size={16} /> Frete grátis para compras acima de R$ 150
        </p>
      </div>
    </div>
  );
}
