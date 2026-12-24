import type { CSSProperties } from 'react';
import { formatPrice } from '@/utils/format';
import styles from './RangeSlider.module.css';

interface RangeSliderProps {
  min: number;
  max: number;
  value: [number, number];
  step?: number;
  onChange: (value: [number, number]) => void;
}

/** Slider com duas alças (mínimo e máximo) usando dois inputs range nativos. */
export function RangeSlider({ min, max, value, step = 1, onChange }: RangeSliderProps) {
  const [low, high] = value;
  const percent = (n: number) => ((n - min) / (max - min)) * 100;

  return (
    <div className={styles.wrapper}>
      <div
        className={styles.slider}
        style={{ '--low': `${percent(low)}%`, '--high': `${percent(high)}%` } as CSSProperties}
      >
        <div className={styles.track} />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={low}
          aria-label="Preço mínimo"
          aria-valuetext={formatPrice(low)}
          onChange={(event) => onChange([Math.min(Number(event.target.value), high - step), high])}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={high}
          aria-label="Preço máximo"
          aria-valuetext={formatPrice(high)}
          onChange={(event) => onChange([low, Math.max(Number(event.target.value), low + step)])}
        />
      </div>
      <div className={styles.values}>
        <span>{formatPrice(low)}</span>
        <span>{formatPrice(high)}</span>
      </div>
    </div>
  );
}
