import { useState } from 'react';
import { Loader2, MapPin, Truck } from 'lucide-react';
import { calculateTotals, shippingOptions } from '@/features/cart/pricing';
import { formatPrice } from '@/utils/format';
import { maskCep } from '@/utils/masks';
import { useCep } from './useCep';
import styles from './ShippingEstimator.module.css';

/** Simulador de frete: busca a cidade pelo CEP e mostra prazos e preços. */
export function ShippingEstimator({ subtotal }: { subtotal: number }) {
  const [cep, setCep] = useState('');
  const { status, address } = useCep(cep);

  return (
    <div className={styles.box}>
      <label htmlFor="cep-estimate" className={styles.label}>
        <Truck size={17} /> Calcular frete e prazo
      </label>
      <div className={styles.field}>
        <input
          id="cep-estimate"
          inputMode="numeric"
          placeholder="00000-000"
          value={cep}
          onChange={(event) => setCep(maskCep(event.target.value))}
          aria-describedby="cep-estimate-result"
        />
        {status === 'loading' && <Loader2 size={17} className={styles.spin} aria-label="Consultando CEP" />}
        <a href="https://buscacepinter.correios.com.br/" target="_blank" rel="noreferrer" className={styles.help}>
          Não sei meu CEP
        </a>
      </div>

      <div id="cep-estimate-result" aria-live="polite">
        {status === 'error' && <p className={styles.error}>CEP não encontrado. Confira os números e tente novamente.</p>}
        {status === 'success' && address && (
          <div className={styles.result}>
            <p className={styles.place}>
              <MapPin size={15} /> {address.city}, {address.state}
            </p>
            <ul>
              {shippingOptions.map((option) => {
                const { shipping } = calculateTotals(subtotal, undefined, option);
                return (
                  <li key={option.id}>
                    <span>
                      <strong>{option.label}</strong>
                      <small>{option.eta}</small>
                    </span>
                    <span className={shipping === 0 ? styles.free : ''}>{shipping === 0 ? 'Grátis' : formatPrice(shipping)}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
