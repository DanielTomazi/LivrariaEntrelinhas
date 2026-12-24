import { Check, Star } from 'lucide-react';
import { RangeSlider } from '@/components/ui/RangeSlider';
import { books, categories, priceBounds } from '@/data/books';
import type { useCatalogFilters } from '@/features/catalog/useCatalogFilters';
import styles from './FiltersPanel.module.css';

type Catalog = ReturnType<typeof useCatalogFilters>;

const ratings = [
  { value: 0, label: 'Todas' },
  { value: 4.5, label: '4,5 ou mais' },
  { value: 4.7, label: '4,7 ou mais' },
  { value: 4.8, label: '4,8 ou mais' },
];

const countByCategory = Object.fromEntries(
  categories.map((category) => [category.id, books.filter((book) => book.category === category.id).length]),
);

export function FiltersPanel({ catalog }: { catalog: Catalog }) {
  const { filters, toggleCategory, setPrice, setMinRating, setOnSale, clear, activeCount } = catalog;

  return (
    <div className={styles.panel}>
      <div className={styles.head}>
        <h2>Filtros</h2>
        {activeCount > 0 && (
          <button type="button" onClick={clear} className={styles.clear}>
            Limpar tudo
          </button>
        )}
      </div>

      <fieldset className={styles.group}>
        <legend>Categorias</legend>
        {categories.map((category) => {
          const checked = filters.categories.includes(category.id);
          return (
            <label key={category.id} className={styles.check}>
              <input type="checkbox" checked={checked} onChange={() => toggleCategory(category.id)} />
              <span className={styles.box} aria-hidden="true">
                <Check size={13} strokeWidth={3} />
              </span>
              <span className={styles.checkLabel}>{category.label}</span>
              <span className={styles.count}>{countByCategory[category.id]}</span>
            </label>
          );
        })}
      </fieldset>

      <fieldset className={styles.group}>
        <legend>Faixa de preço</legend>
        <RangeSlider min={priceBounds.min} max={priceBounds.max} value={filters.price ?? [priceBounds.min, priceBounds.max]} onChange={setPrice} />
      </fieldset>

      <fieldset className={styles.group}>
        <legend>Avaliação</legend>
        <div className={styles.ratings}>
          {ratings.map((rating) => (
            <label key={rating.value} className={`${styles.rating} ${filters.minRating === rating.value ? styles.ratingActive : ''}`}>
              <input type="radio" name="nota" checked={filters.minRating === rating.value} onChange={() => setMinRating(rating.value)} />
              {rating.value > 0 && <Star size={13} aria-hidden="true" />}
              {rating.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className={styles.group}>
        <legend>Ofertas</legend>
        <label className={styles.switch}>
          <span>Somente livros em promoção</span>
          <input type="checkbox" role="switch" checked={filters.onSale} onChange={(event) => setOnSale(event.target.checked)} />
          <span className={styles.track} aria-hidden="true" />
        </label>
      </fieldset>
    </div>
  );
}
