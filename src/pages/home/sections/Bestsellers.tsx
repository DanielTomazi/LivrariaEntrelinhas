import { SectionHeader } from '@/components/ui/SectionHeader';
import { books } from '@/data/books';
import { BookCarousel } from '@/features/books/components/BookCarousel';

const bestsellers = [...books].sort((a, b) => b.reviewsCount - a.reviewsCount).slice(0, 10);

export function Bestsellers() {
  return (
    <section className="section" aria-labelledby="mais-vendidos">
      <div className="container">
        <SectionHeader
          id="mais-vendidos"
          eyebrow="Mais vendidos"
          title={
            <>
              Os queridinhos <em>dos leitores</em>
            </>
          }
          description="Os títulos mais procurados da semana, escolhidos por quem já leu e recomenda."
          link={{ to: '/catalogo?ordem=bestsellers', label: 'Ver todos' }}
        />
        <BookCarousel books={bestsellers} label="Livros mais vendidos" />
      </div>
    </section>
  );
}
