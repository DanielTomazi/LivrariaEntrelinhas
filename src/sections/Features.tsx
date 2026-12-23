import { Gem, HeartHandshake, ShieldCheck, Truck } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import styles from './Features.module.css';

const features = [
  { icon: Gem, title: 'Curadoria especializada', text: 'Títulos escolhidos a dedo por leitores apaixonados.' },
  { icon: Truck, title: 'Entrega expressa', text: 'Receba em até 24h na capital paulista.' },
  { icon: HeartHandshake, title: 'Atendimento humano', text: 'Recomendações personalizadas para o seu gosto.' },
  { icon: ShieldCheck, title: 'Compra segura', text: 'Pagamento protegido e troca facilitada em 30 dias.' },
];

export function Features() {
  return (
    <section className={styles.features} aria-label="Diferenciais">
      <div className={`container ${styles.grid}`}>
        {features.map(({ icon: Icon, title, text }, index) => (
          <Reveal key={title} className={styles.item} delay={index * 80}>
            <span className={styles.icon}>
              <Icon size={22} strokeWidth={1.6} />
            </span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
