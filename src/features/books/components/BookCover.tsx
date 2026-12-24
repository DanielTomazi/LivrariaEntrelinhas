import type { CSSProperties } from 'react';
import type { Book, CoverMotif } from '@/types';
import styles from './BookCover.module.css';

interface BookCoverProps {
  book: Book;
  /** Carrega a imagem com prioridade (use apenas acima da dobra). */
  priority?: boolean;
  className?: string;
}

function Motif({ motif, fg, accent }: { motif: CoverMotif; fg: string; accent: string }) {
  switch (motif) {
    case 'orbit':
      return (
        <g fill="none" stroke={fg} strokeOpacity="0.35">
          <circle cx="100" cy="120" r="34" />
          <circle cx="100" cy="120" r="56" />
          <circle cx="100" cy="120" r="80" strokeDasharray="2 5" />
          <circle cx="100" cy="120" r="14" fill={accent} stroke="none" />
          <circle cx="156" cy="120" r="5" fill={fg} stroke="none" fillOpacity="0.9" />
          <circle cx="44" cy="80" r="3" fill={accent} stroke="none" />
        </g>
      );
    case 'lines':
      return (
        <g stroke={fg} strokeWidth="5" strokeLinecap="round">
          {[38, 70, 52, 88, 30, 64, 46, 78].map((width, index) => (
            <line
              key={index}
              x1={30 + (index % 3) * 12}
              x2={30 + (index % 3) * 12 + width}
              y1={60 + index * 16}
              y2={60 + index * 16}
              strokeOpacity={index === 3 ? 1 : 0.35}
              stroke={index === 3 ? accent : fg}
            />
          ))}
        </g>
      );
    case 'grid':
      return (
        <g>
          {Array.from({ length: 36 }, (_, index) => {
            const x = 40 + (index % 6) * 21;
            const y = 50 + Math.floor(index / 6) * 21;
            const highlight = index === 21;
            return (
              <rect
                key={index}
                x={x}
                y={y}
                width="13"
                height="13"
                rx="2"
                fill={highlight ? accent : fg}
                fillOpacity={highlight ? 1 : 0.14 + (index % 5) * 0.04}
              />
            );
          })}
        </g>
      );
    case 'sun':
      return (
        <g>
          <circle cx="100" cy="150" r="58" fill={accent} />
          <rect x="0" y="150" width="200" height="80" fill="currentColor" style={{ color: 'var(--cover-bg)' }} />
          {[0, 1, 2, 3].map((index) => (
            <line key={index} x1="30" x2="170" y1={162 + index * 9} y2={162 + index * 9} stroke={fg} strokeOpacity={0.5 - index * 0.1} strokeWidth="2" />
          ))}
        </g>
      );
    case 'waves':
      return (
        <g fill="none" strokeWidth="3" strokeLinecap="round">
          {[0, 1, 2, 3, 4].map((index) => (
            <path
              key={index}
              d={`M20 ${80 + index * 22} C 60 ${60 + index * 22}, 80 ${100 + index * 22}, 120 ${80 + index * 22} S 170 ${70 + index * 22}, 180 ${84 + index * 22}`}
              stroke={index === 2 ? accent : fg}
              strokeOpacity={index === 2 ? 1 : 0.3}
            />
          ))}
        </g>
      );
    case 'arch':
      return <path d="M50 190 V110 a50 50 0 0 1 100 0 V190 Z" fill={accent} />;
    case 'stairs':
      return (
        <g>
          {[0, 1, 2, 3, 4].map((index) => (
            <rect key={index} x={30 + index * 28} y={170 - index * 26} width="28" height={26 + index * 26} fill={index === 4 ? accent : fg} fillOpacity={index === 4 ? 1 : 0.12 + index * 0.08} />
          ))}
        </g>
      );
    case 'eye':
      return (
        <g>
          <path d="M28 120 Q100 50 172 120 Q100 190 28 120 Z" fill="none" stroke={fg} strokeOpacity="0.5" strokeWidth="2.5" />
          <circle cx="100" cy="120" r="28" fill={accent} />
          <circle cx="100" cy="120" r="11" fill={fg} />
        </g>
      );
    case 'dune':
      return (
        <g>
          <circle cx="140" cy="78" r="22" fill={accent} fillOpacity="0.9" />
          <path d="M0 150 Q60 110 120 140 T200 130 V230 H0 Z" fill={fg} fillOpacity="0.18" />
          <path d="M0 175 Q70 140 130 170 T200 160 V230 H0 Z" fill={fg} fillOpacity="0.3" />
        </g>
      );
    default:
      return <circle cx="100" cy="120" r="50" fill={accent} />;
  }
}

/** Capa do livro: foto real ou capa tipográfica gerada por código. */
export function BookCover({ book, priority = false, className = '' }: BookCoverProps) {
  const { cover } = book;

  if (cover.type === 'image') {
    return (
      <div className={`${styles.cover} ${className}`}>
        <img
          src={cover.src}
          alt={`Capa do livro ${book.title}`}
          width={600}
          height={900}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
        />
      </div>
    );
  }

  return (
    <div
      className={`${styles.cover} ${styles.art} ${className}`}
      style={{ '--cover-bg': cover.background, '--cover-fg': cover.foreground, '--cover-accent': cover.accent } as CSSProperties}
      role="img"
      aria-label={`Capa do livro ${book.title}, de ${book.author}`}
    >
      <svg className={styles.motif} viewBox="0 0 200 230" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <Motif motif={cover.motif} fg={cover.foreground} accent={cover.accent} />
      </svg>
      <div className={styles.text} aria-hidden="true">
        <span className={styles.author}>{book.author}</span>
        <span className={styles.title}>{book.title}</span>
        {book.subtitle && <span className={styles.subtitle}>{book.subtitle}</span>}
      </div>
      <span className={styles.publisher} aria-hidden="true">
        {book.publisher}
      </span>
    </div>
  );
}
