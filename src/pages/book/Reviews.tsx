import { Star } from 'lucide-react';
import { getReviews, ratingDistribution } from '@/data/reviews';
import type { Book } from '@/types';
import { formatNumber } from '@/utils/format';
import styles from './Reviews.module.css';

function Stars({ value }: { value: number }) {
  return (
    <span className={styles.stars} aria-label={`${value} de 5 estrelas`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} size={14} className={index < Math.round(value) ? styles.filled : ''} aria-hidden="true" />
      ))}
    </span>
  );
}

export function Reviews({ book }: { book: Book }) {
  const distribution = ratingDistribution(book.rating);
  const reviews = getReviews(book);

  return (
    <div className={styles.reviews}>
      <div className={styles.summary}>
        <p className={styles.average}>{book.rating.toLocaleString('pt-BR', { minimumFractionDigits: 1 })}</p>
        <Stars value={book.rating} />
        <p className={styles.total}>{formatNumber(book.reviewsCount)} avaliações</p>
        <ul className={styles.bars}>
          {distribution.map((percent, index) => (
            <li key={index}>
              <span>{5 - index}</span>
              <Star size={12} aria-hidden="true" />
              <span className={styles.bar}>
                <span style={{ width: `${percent}%` }} />
              </span>
              <span className={styles.percent}>{percent}%</span>
            </li>
          ))}
        </ul>
      </div>

      <ul className={styles.list}>
        {reviews.map((review) => (
          <li key={review.name} className={styles.review}>
            <div className={styles.reviewHead}>
              <span className={styles.avatar} aria-hidden="true">
                {review.name[0]}
              </span>
              <div>
                <p className={styles.name}>{review.name}</p>
                <p className={styles.date}>{review.date} · Compra verificada</p>
              </div>
              <Stars value={review.rating} />
            </div>
            <h4>{review.title}</h4>
            <p>{review.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
