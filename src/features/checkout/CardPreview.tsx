import { detectCardBrand } from '@/utils/validation';
import styles from './CardPreview.module.css';

interface CardPreviewProps {
  number: string;
  name: string;
  expiry: string;
  cvv: string;
  flipped: boolean;
}

const brandLabel = { visa: 'VISA', mastercard: 'mastercard', amex: 'AMEX', elo: 'elo', desconhecida: '' } as const;

/** Prévia do cartão que se atualiza enquanto o usuário digita e vira ao focar no CVV. */
export function CardPreview({ number, name, expiry, cvv, flipped }: CardPreviewProps) {
  const brand = detectCardBrand(number);
  const display = (number || '').padEnd(19, '•').replace(/(.{4}) ?/g, '$1 ').trim().slice(0, 19);

  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={`${styles.card} ${flipped ? styles.flipped : ''} ${styles[brand]}`}>
        <div className={`${styles.face} ${styles.front}`}>
          <div className={styles.top}>
            <span className={styles.chip} />
            <span className={styles.brand}>{brandLabel[brand]}</span>
          </div>
          <p className={styles.number}>{display}</p>
          <div className={styles.bottom}>
            <div>
              <span className={styles.caption}>Titular</span>
              <p className={styles.value}>{name || 'NOME NO CARTÃO'}</p>
            </div>
            <div>
              <span className={styles.caption}>Validade</span>
              <p className={styles.value}>{expiry || 'MM/AA'}</p>
            </div>
          </div>
        </div>
        <div className={`${styles.face} ${styles.back}`}>
          <span className={styles.stripe} />
          <div className={styles.signature}>
            <span>{cvv.replace(/./g, '•') || '•••'}</span>
          </div>
          <p className={styles.backNote}>Cartão de demonstração · Livraria Entrelinhas</p>
        </div>
      </div>
    </div>
  );
}
