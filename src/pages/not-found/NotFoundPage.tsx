import { ArrowLeft, Search } from 'lucide-react';
import { Link } from 'react-router';
import { books } from '@/data/books';
import { BookCard } from '@/features/books/components/BookCard';
import { useCommandPalette } from '@/features/search/CommandPaletteContext';
import styles from './NotFoundPage.module.css';

const suggestions = books.filter((book) => book.bestseller).slice(0, 4);

export default function NotFoundPage() {
  const { open } = useCommandPalette();

  return (
    <div className={styles.page}>
      <title>Página não encontrada | Livraria Entrelinhas</title>
      <div className={`container ${styles.inner}`}>
        <p className={styles.code} aria-hidden="true">
          4<span>0</span>4
        </p>
        <h1 className={styles.title}>Esta página foi arrancada do livro.</h1>
        <p className={styles.text}>O endereço que você procurou não existe ou mudou de lugar. Que tal voltar ao início ou buscar um título?</p>
        <div className={styles.actions}>
          <Link to="/" className="btn btn--primary">
            <ArrowLeft size={17} /> Voltar ao início
          </Link>
          <button type="button" className="btn btn--ghost" onClick={open}>
            <Search size={17} /> Buscar livros
          </button>
        </div>
      </div>

      <div className="container">
        <h2 className={styles.suggestionsTitle}>Enquanto isso, alguns favoritos dos leitores</h2>
        <div className={styles.grid}>
          {suggestions.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </div>
    </div>
  );
}
