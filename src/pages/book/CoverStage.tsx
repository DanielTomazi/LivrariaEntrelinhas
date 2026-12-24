import { useRef, type PointerEvent } from 'react';
import { BookCover } from '@/features/books/components/BookCover';
import type { Book } from '@/types';
import styles from './CoverStage.module.css';

/** Capa em destaque que inclina em 3D acompanhando o ponteiro, com reflexo de luz. */
export function CoverStage({ book }: { book: Book }) {
  const ref = useRef<HTMLDivElement>(null);

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !ref.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    ref.current.style.setProperty('--rx', `${(0.5 - y) * 14}deg`);
    ref.current.style.setProperty('--ry', `${(x - 0.5) * 18}deg`);
    ref.current.style.setProperty('--gx', `${x * 100}%`);
    ref.current.style.setProperty('--gy', `${y * 100}%`);
  };

  const reset = () => {
    ref.current?.style.setProperty('--rx', '0deg');
    ref.current?.style.setProperty('--ry', '0deg');
  };

  return (
    <div className={styles.stage} onPointerMove={onPointerMove} onPointerLeave={reset}>
      <div ref={ref} className={styles.book}>
        <BookCover book={book} priority />
        <span className={styles.glare} aria-hidden="true" />
      </div>
      <span className={styles.shadow} aria-hidden="true" />
    </div>
  );
}
