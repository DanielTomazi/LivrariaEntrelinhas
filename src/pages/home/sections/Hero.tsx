import { useRef, type PointerEvent } from 'react';
import { ArrowRight, Search, Star } from 'lucide-react';
import { Link } from 'react-router';
import { getBook } from '@/data/books';
import { BookCover } from '@/features/books/components/BookCover';
import { useCommandPalette } from '@/features/search/CommandPaletteContext';
import type { Book } from '@/types';
import styles from './Hero.module.css';

const showcase = ['dom-casmurro', 'o-iluminado', 'uma-breve-historia-do-tempo'].map(getBook).filter((book): book is Book => Boolean(book));

export function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const { open: openSearch } = useCommandPalette();
  const highlight = showcase[1];

  // Parallax: atualiza variáveis CSS direto no DOM, sem re-renderizar o React
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    stageRef.current?.style.setProperty('--mx', x.toFixed(3));
    stageRef.current?.style.setProperty('--my', y.toFixed(3));
  };

  const onPointerLeave = () => {
    stageRef.current?.style.setProperty('--mx', '0');
    stageRef.current?.style.setProperty('--my', '0');
  };

  return (
    <section id="inicio" className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <span className={`eyebrow ${styles.fadeUp}`}>Livraria independente · São Paulo</span>

          <h1 className={`${styles.title} ${styles.fadeUp}`}>
            Histórias que vivem <em>entre as linhas.</em>
          </h1>

          <p className={`${styles.lead} ${styles.fadeUp}`}>
            Uma curadoria feita por quem ama livros. De clássicos brasileiros a referências em tecnologia e ciência,
            cada título é escolhido para transformar sua próxima leitura em descoberta.
          </p>

          <div className={`${styles.actions} ${styles.fadeUp}`}>
            <Link to="/catalogo" className="btn btn--primary">
              Explorar catálogo <ArrowRight size={18} />
            </Link>
            <button type="button" className="btn btn--ghost" onClick={openSearch}>
              <Search size={17} /> Buscar um título
            </button>
          </div>

          <div className={`${styles.proof} ${styles.fadeUp}`}>
            <div className={styles.avatars} aria-hidden="true">
              {['MA', 'RC', 'BL'].map((initials) => (
                <span key={initials}>{initials}</span>
              ))}
            </div>
            <div>
              <p className={styles.stars} aria-label="Avaliação média 4,9 de 5">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} size={14} aria-hidden="true" />
                ))}
                <strong>4,9</strong>
              </p>
              <p className={styles.proofText}>+500 leitores satisfeitos</p>
            </div>
          </div>
        </div>

        <div className={styles.visual} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
          <div ref={stageRef} className={styles.stage}>
            <div className={styles.arch} aria-hidden="true" />
            <svg className={styles.seal} viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <path id="seal-path" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
              </defs>
              <text>
                <textPath href="#seal-path">curadoria independente · desde 2020 ·</textPath>
              </text>
            </svg>
            {showcase.map((book, index) => (
              <Link
                key={book.id}
                to={`/livro/${book.id}`}
                className={`${styles.book} ${styles[`book${index + 1}`]}`}
                aria-label={`Ver ${book.title}`}
                tabIndex={index === 1 ? 0 : -1}
              >
                <BookCover book={book} priority={index === 1} />
              </Link>
            ))}
            {highlight && (
              <Link to={`/livro/${highlight.id}`} className={styles.note}>
                <span className={styles.noteLabel}>Destaque da semana</span>
                <span className={styles.noteTitle}>{highlight.title}</span>
                <span className={styles.noteAuthor}>{highlight.author}</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
