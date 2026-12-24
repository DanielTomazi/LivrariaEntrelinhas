import { formatPrice } from '@/utils/format';
import styles from './Price.module.css';

interface PriceProps {
  value: number;
  original?: number;
  size?: 'sm' | 'md' | 'lg';
}

export function Price({ value, original, size = 'md' }: PriceProps) {
  return (
    <span className={`${styles.price} ${styles[size]}`}>
      <span className={styles.value}>{formatPrice(value)}</span>
      {original && original > value && (
        <s className={styles.original} aria-label={`Preço anterior ${formatPrice(original)}`}>
          {formatPrice(original)}
        </s>
      )}
    </span>
  );
}
