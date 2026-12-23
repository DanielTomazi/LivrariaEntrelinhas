import { useEffect, useState } from 'react';

const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);

/** Anima um número de 0 até `target` quando `start` se torna verdadeiro. */
export function useCountUp(target: number, start: boolean, duration = 1800) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const total = reducedMotion ? 0 : duration;
    const startTime = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = total === 0 ? 1 : Math.min((now - startTime) / total, 1);
      setValue(Math.round(easeOutCubic(progress) * target));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, start, duration]);

  return value;
}
