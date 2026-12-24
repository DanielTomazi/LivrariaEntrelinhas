import styles from './Skeleton.module.css';

export function Skeleton({ className = '' }: { className?: string }) {
  return <span className={`${styles.skeleton} ${className}`} aria-hidden="true" />;
}

/** Esqueleto exibido enquanto uma página carregada sob demanda é baixada. */
export function PageSkeleton() {
  return (
    <div className={`container ${styles.page}`} role="status" aria-label="Carregando página">
      <Skeleton className={styles.title} />
      <Skeleton className={styles.line} />
      <div className={styles.grid}>
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className={styles.card}>
            <Skeleton className={styles.cover} />
            <Skeleton className={styles.line} />
            <Skeleton className={styles.short} />
          </div>
        ))}
      </div>
    </div>
  );
}
