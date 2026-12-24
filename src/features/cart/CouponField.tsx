import { useState, type FormEvent } from 'react';
import { Check, TicketPercent, X } from 'lucide-react';
import { useToast } from '@/features/toast/ToastContext';
import { useCart } from './CartContext';
import styles from './CouponField.module.css';

export function CouponField() {
  const { coupon, applyCoupon, removeCoupon } = useCart();
  const { notify } = useToast();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  if (coupon) {
    return (
      <div className={styles.applied}>
        <Check size={16} />
        <span>
          <strong>{coupon.code}</strong> · {coupon.description}
        </span>
        <button type="button" onClick={removeCoupon} aria-label="Remover cupom">
          <X size={15} />
        </button>
      </div>
    );
  }

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!code.trim()) return;
    const found = applyCoupon(code);
    if (found) {
      notify(`Cupom ${found.code} aplicado!`);
      setCode('');
      setError('');
    } else {
      setError('Cupom inválido. Experimente LEITURA10.');
    }
  };

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <div className={`${styles.field} ${error ? styles.invalid : ''}`}>
        <TicketPercent size={17} aria-hidden="true" />
        <label htmlFor="coupon" className="sr-only">
          Cupom de desconto
        </label>
        <input
          id="coupon"
          placeholder="Cupom de desconto"
          value={code}
          onChange={(event) => {
            setCode(event.target.value.toUpperCase());
            setError('');
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'coupon-error' : undefined}
          autoComplete="off"
        />
        <button type="submit">Aplicar</button>
      </div>
      {error && (
        <p id="coupon-error" className={styles.error}>
          {error}
        </p>
      )}
    </form>
  );
}
