import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { BookCover } from '@/features/books/components/BookCover';
import { CouponField } from '@/features/cart/CouponField';
import type { Totals } from '@/features/cart/pricing';
import type { CartItem } from '@/types';
import { formatPrice } from '@/utils/format';
import styles from './OrderSummary.module.css';

interface OrderSummaryProps {
  items: CartItem[];
  totals: Totals;
  pixDiscount: number;
  editable?: boolean;
}

export function OrderSummary({ items, totals, pixDiscount, editable = true }: OrderSummaryProps) {
  const finalTotal = totals.total - pixDiscount;
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  // No celular o resumo começa recolhido para o formulário aparecer primeiro
  const [startOpen] = useState(() => !editable || !window.matchMedia('(max-width: 960px)').matches);

  return (
    <details className={styles.summary} open={startOpen}>
      <summary className={styles.toggle}>
        <span>
          Resumo do pedido <small>({count} {count === 1 ? 'item' : 'itens'})</small>
        </span>
        <span className={styles.toggleTotal}>
          {formatPrice(finalTotal)} <ChevronDown size={16} />
        </span>
      </summary>

      <div className={styles.body}>
        <ul className={styles.items}>
          {items.map(({ book, quantity }) => (
            <li key={book.id}>
              <div className={styles.thumb}>
                <BookCover book={book} />
                <span className={styles.qty}>{quantity}</span>
              </div>
              <div className={styles.itemInfo}>
                <p>{book.title}</p>
                <small>{book.author}</small>
              </div>
              <span>{formatPrice(book.price * quantity)}</span>
            </li>
          ))}
        </ul>

        {editable && <CouponField />}

        <dl className={styles.totals}>
          <div>
            <dt>Subtotal</dt>
            <dd>{formatPrice(totals.subtotal)}</dd>
          </div>
          {totals.discount > 0 && (
            <div className={styles.positive}>
              <dt>Cupom</dt>
              <dd>-{formatPrice(totals.discount)}</dd>
            </div>
          )}
          <div>
            <dt>Frete</dt>
            <dd>{totals.shipping === 0 ? 'Grátis' : formatPrice(totals.shipping)}</dd>
          </div>
          {pixDiscount > 0 && (
            <div className={styles.positive}>
              <dt>Desconto Pix (5%)</dt>
              <dd>-{formatPrice(pixDiscount)}</dd>
            </div>
          )}
          <div className={styles.total}>
            <dt>Total</dt>
            <dd>{formatPrice(finalTotal)}</dd>
          </div>
        </dl>
      </div>
    </details>
  );
}
