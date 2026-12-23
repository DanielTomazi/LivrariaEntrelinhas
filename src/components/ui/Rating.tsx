import { Star } from 'lucide-react';
import styles from './Rating.module.css';

export function Rating({ value }: { value: number }) {
  return (
    <span className={styles.rating} aria-label={`Avaliação ${value.toLocaleString('pt-BR')} de 5`}>
      <Star size={14} aria-hidden="true" />
      {value.toLocaleString('pt-BR', { minimumFractionDigits: 1 })}
    </span>
  );
}
