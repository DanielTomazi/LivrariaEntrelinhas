import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Dialog } from '@/components/ui/Dialog';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import { formatPrice } from '@/utils/format';
import styles from './CartDrawer.module.css';

const FREE_SHIPPING = 150;

export function CartDrawer() {
  const { items, count, subtotal, isOpen, close, remove, setQuantity, clear } = useCart();
  const { notify } = useToast();

  const remaining = Math.max(FREE_SHIPPING - subtotal, 0);
  const progress = Math.min((subtotal / FREE_SHIPPING) * 100, 100);

  const checkout = () => {
    clear();
    close();
    notify('Pedido realizado com sucesso! Obrigado por comprar na Entrelinhas.');
  };

  return (
    <Dialog open={isOpen} onClose={close} label="Sacola de compras" variant="drawer">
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
            <a href="#catalogo" className="btn btn--primary" onClick={close}>
              Ver catálogo
            </a>
          </div>
        ) : (
          <>
            <div className={styles.shipping}>
              <p>
                {remaining > 0 ? (
                  <>
                    Faltam <strong>{formatPrice(remaining)}</strong> para o frete grátis
                  </>
                ) : (
                  <strong>Você ganhou frete grátis!</strong>
                )}
              </p>
              <div className={styles.bar}>
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>

            <ul className={styles.list}>
              {items.map(({ book, quantity }) => (
                <li key={book.id} className={styles.item}>
                  <img src={book.cover} alt="" width={64} height={86} />
                  <div className={styles.itemInfo}>
                    <h3>{book.title}</h3>
                    <p>{book.author}</p>
                    <div className={styles.itemActions}>
                      <div className={styles.qty} role="group" aria-label={`Quantidade de ${book.title}`}>
                        <button
                          type="button"
                          onClick={() => setQuantity(book.id, quantity - 1)}
                          aria-label="Diminuir quantidade"
                        >
                          <Minus size={14} />
                        </button>
                        <span aria-live="polite">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => setQuantity(book.id, quantity + 1)}
                          aria-label="Aumentar quantidade"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        type="button"
                        className={styles.remove}
                        onClick={() => remove(book.id)}
                        aria-label={`Remover ${book.title}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <span className={styles.itemPrice}>{formatPrice(book.price * quantity)}</span>
                </li>
              ))}
            </ul>

            <footer className={styles.footer}>
              <div className={styles.row}>
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <div className={styles.row}>
                <span>Frete</span>
                <span>{remaining > 0 ? 'Calculado no checkout' : 'Grátis'}</span>
              </div>
              <button type="button" className="btn btn--accent btn--block" onClick={checkout}>
                Finalizar compra
              </button>
              <button type="button" className={styles.continue} onClick={close}>
                Continuar comprando
              </button>
            </footer>
          </>
        )}
      </div>
    </Dialog>
  );
}
