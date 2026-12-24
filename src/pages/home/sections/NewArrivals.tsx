import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { books } from '@/data/books';
import { BookCard } from '@/features/books/components/BookCard';
import styles from './NewArrivals.module.css';

const arrivals = books.filter((book) => book.isNew).slice(0, 4);

export function NewArrivals() {
  return (
    <section className="section" aria-labelledby="novidades">
      <div className="container">
        <SectionHeader
          id="novidades"
          eyebrow="Novidades"
          title={
            <>
              Acabaram de <em>chegar</em>
            </>
          }
          link={{ to: '/catalogo?ordem=newest', label: 'Ver novidades' }}
        />
        <div className={styles.grid}>
          {arrivals.map((book, index) => (
            <Reveal key={book.id} delay={index * 80}>
              <BookCard book={book} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
