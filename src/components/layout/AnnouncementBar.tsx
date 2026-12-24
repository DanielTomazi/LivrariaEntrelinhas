import { Sparkles } from 'lucide-react';
import styles from './AnnouncementBar.module.css';

const messages = [
  'Frete grátis em compras acima de R$ 150',
  'Use o cupom LEITURA10 e ganhe 10% de desconto',
  'Entrega expressa em até 24h na capital paulista',
  'Parcele em até 3x sem juros',
  'Troca facilitada em até 30 dias',
];

/** Faixa de anúncios com rolagem infinita (marquee) feita só com CSS. */
export function AnnouncementBar() {
  const items = [...messages, ...messages];

  return (
    <div className={styles.bar} role="region" aria-label="Avisos da loja">
      <p className="sr-only">{messages.join('. ')}</p>
      <div className={styles.track} aria-hidden="true">
        {items.map((message, index) => (
          <span key={index} className={styles.item}>
            <Sparkles size={13} />
            {message}
          </span>
        ))}
      </div>
    </div>
  );
}
