import { Plus, ShoppingBag, Trash2, Truck } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { Dialog } from '@/components/ui/Dialog';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { books } from '@/data/books';
import { BookCover } from '@/features/books/components/BookCover';
import { useToast } from '@/features/toast/ToastContext';
import { formatPrice } from '@/utils/format';
import { useCart } from './CartContext';
import { CouponField } from './CouponField';
import { calculateTotals, FREE_SHIPPING_THRESHOLD } from './pricing';
import styles from './CartDrawer.module.css';

export function CartDrawer() {
  const { items, count, subtotal, coupon, isOpen, close, add, remove, setQuantity } = useCart();
  const { notify } = useToast();
  const navigate = useNavigate();

  const totals = calculateTotals(subtotal, coupon);
  const remaining = Math.max(FREE_SHIPPING_THRESHOLD - subtotal, 0);
  const progress = coupon?.freeShipping ? 100 : Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);

  const suggestions = books
    .filter((book) => book.bestseller && !items.some((item) => item.book.id === book.id))
    .slice(0, 2);

  const handleRemove = (bookId: string, title: string) => {
    const undo = remove(bookId);
    notify(`“${title}” saiu da sacola.`, { type: 'info', action: { label: 'Desfazer', onClick: undo } });
  };

  return (
    <Dialog open={isOpen} onClose={close} label="Sacola de compras" variant="right">
      <div className={styles.drawer}>
        <header className={styles.header}>
          <h2>Sua sacola</h2>
          <span>
            {count} {count === 1 ? 'item' : 'itens'}
          </span>
        </header>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>
              <ShoppingBag size={28} strokeWidth={1.5} />
            </span>
            <h3>Sua sacola está vazia</h3>
            <p>Explore o catálogo e encontre sua próxima leitura.</p>
            <Link to="/catalogo" className="btn btn--primary" onClick={close}>
              Ver catálogo
            </Link>
          </div>
        ) : (
          <>
            <div className={styles.shipping}>
              <p>
                <Truck size={16} />
                {remaining > 0 && !coupon?.freeShipping ? (
                  <span>
                    Faltam <strong>{formatPrice(remaining)}</strong> para o frete grátis
                  </span>
                ) : (
                  <strong>Você ganhou frete grátis!</strong>
                )}
              </p>
              <div className={styles.bar} role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100} aria-label="Progresso para frete grátis">
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>

            <div className={styles.scroll}>
              <ul className={styles.list}>
                {items.map(({ book, quantity }) => (
                  <li key={book.id} className={styles.item}>
                    <Link to={`/livro/${book.id}`} onClick={close} className={styles.thumb} tabIndex={-1}>
                      <BookCover book={book} />
                    </Link>
                    <div className={styles.itemInfo}>
                      <h3>
                        <Link to={`/livro/${book.id}`} onClick={close}>
                          {book.title}
                        </Link>
                      </h3>
                      <p>{book.author}</p>
                      <div className={styles.itemActions}>
                        <QuantityStepper
                          size="sm"
                          value={quantity}
                          max={book.stock}
                          onChange={(value) => setQuantity(book.id, value)}
                          label={`Quantidade de ${book.title}`}
                        />
                        <button type="button" className={styles.remove} onClick={() => handleRemove(book.id, book.title)} aria-label={`Remover ${book.title}`}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <span className={styles.itemPrice}>{formatPrice(book.price * quantity)}</span>
                  </li>
                ))}
              </ul>

              {suggestions.length > 0 && (
                <div className={styles.suggestions}>
                  <p className={styles.suggestionsTitle}>Complete seu pedido</p>
                  {suggestions.map((book) => (
                    <div key={book.id} className={styles.suggestion}>
                      <div className={styles.suggestionThumb}>
                        <BookCover book={book} />
                      </div>
                      <div>
                        <p className={styles.suggestionName}>{book.title}</p>
                        <p className={styles.suggestionPrice}>{formatPrice(book.price)}</p>
                      </div>
                      <button type="button" onClick={() => add(book)} aria-label={`Adicionar ${book.title}`}>
                        <Plus size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <footer className={styles.footer}>
              <CouponField />
              <dl className={styles.totals}>
                <div>
                  <dt>Subtotal</dt>
                  <dd>{formatPrice(totals.subtotal)}</dd>
                </div>
                {totals.discount > 0 && (
                  <div className={styles.discount}>
                    <dt>Desconto</dt>
                    <dd>-{formatPrice(totals.discount)}</dd>
                  </div>
                )}
                <div>
                  <dt>Frete</dt>
                  <dd>{totals.shipping === 0 ? 'Grátis' : 'Calculado no checkout'}</dd>
                </div>
                <div className={styles.total}>
                  <dt>Total</dt>
                  <dd>{formatPrice(totals.subtotal - totals.discount)}</dd>
                </div>
              </dl>
              <button
                type="button"
                className="btn btn--accent btn--block"
                onClick={() => {
                  close();
                  navigate('/checkout');
                }}
              >
                Finalizar compra
              </button>
            </footer>
          </>
        )}
      </div>
    </Dialog>
  );
}
