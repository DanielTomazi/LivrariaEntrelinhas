import { ArrowRight, Star } from 'lucide-react';
import { books } from '@/data/books';
import styles from './Hero.module.css';

const featured = books.filter((book) => book.featured).slice(0, 3);

export function Hero() {
  return (
    <section id="inicio" className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <span className={`eyebrow ${styles.fadeUp}`}>Livraria independente · São Paulo</span>

          <h1 className={`${styles.title} ${styles.fadeUp}`}>
            Histórias que vivem <em>entre as linhas.</em>
          </h1>

          <p className={`${styles.lead} ${styles.fadeUp}`}>
            Uma curadoria feita por quem ama livros. De clássicos da ficção a referências em tecnologia e
            ciência, cada título é escolhido para transformar sua próxima leitura em descoberta.
          </p>

          <div className={`${styles.actions} ${styles.fadeUp}`}>
            <a href="#catalogo" className="btn btn--primary">
              Explorar catálogo <ArrowRight size={18} />
            </a>
            <a href="#sobre" className="btn btn--ghost">
              Nossa história
            </a>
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

        <div className={styles.visual} aria-hidden="true">
          <div className={styles.arch} />
          <div className={styles.stack}>
            {featured.map((book, index) => (
              <img
                key={book.id}
                src={book.cover}
                alt=""
                className={`${styles.book} ${styles[`book${index + 1}`]}`}
                width={600}
                height={800}
                fetchPriority={index === 1 ? 'high' : 'auto'}
              />
            ))}
          </div>
          <div className={styles.note}>
            <span className={styles.noteLabel}>Destaque da semana</span>
            <span className={styles.noteTitle}>{featured[1]?.title}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
