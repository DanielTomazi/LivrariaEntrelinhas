import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Book } from '@/types';
import { BookCard } from './BookCard';
import styles from './BookCarousel.module.css';

interface BookCarouselProps {
  books: Book[];
  label: string;
}

/** Carrossel horizontal com scroll-snap nativo, setas e barra de progresso. */
export function BookCarousel({ books, label }: BookCarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setProgress(max > 0 ? track.scrollLeft / max : 0);
    setEdges({ start: track.scrollLeft <= 4, end: track.scrollLeft >= max - 4 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);

  const scroll = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.85, behavior: 'smooth' });
  };

  return (
    <div className={styles.carousel}>
      <ul ref={trackRef} className={styles.track} onScroll={update} aria-label={label}>
        {books.map((book) => (
          <li key={book.id} className={styles.slide}>
            <BookCard book={book} />
          </li>
        ))}
      </ul>
      <div className={styles.controls}>
        <div className={styles.progress} aria-hidden="true">
          <span style={{ width: `${Math.max(progress * 100, 8)}%` }} />
        </div>
        <div className={styles.buttons}>
          <button type="button" onClick={() => scroll(-1)} disabled={edges.start} aria-label="Livros anteriores">
            <ArrowLeft size={18} />
          </button>
          <button type="button" onClick={() => scroll(1)} disabled={edges.end} aria-label="Próximos livros">
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
