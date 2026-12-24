import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { books, categories } from '@/data/books';
import { BookCover } from '@/features/books/components/BookCover';
import styles from './Categories.module.css';

export function Categories() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="categorias">
      <div className="container">
        <SectionHeader
          id="categorias"
          eyebrow="Categorias"
          title={
            <>
              Encontre o livro <em>certo para agora</em>
            </>
          }
        />

        <div className={styles.bento}>
          {categories.map((category, index) => {
            const items = books.filter((book) => book.category === category.id);
            return (
              <Reveal key={category.id} className={`${styles.tile} ${styles[`tile${index + 1}`]}`} delay={index * 70}>
                <Link to={`/catalogo?categoria=${category.id}`} className={styles.link}>
                  <div className={styles.text}>
                    <span className={styles.count}>{items.length} títulos</span>
                    <h3>{category.label}</h3>
                    <p>{category.description}</p>
                  </div>
                  <div className={styles.covers} aria-hidden="true">
                    {items.slice(0, 3).map((book) => (
                      <div key={book.id} className={styles.cover}>
                        <BookCover book={book} />
                      </div>
                    ))}
                  </div>
                  <span className={styles.arrow} aria-hidden="true">
                    <ArrowUpRight size={20} />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
