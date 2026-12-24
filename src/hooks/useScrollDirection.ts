import { useEffect, useState } from 'react';

/** Retorna 'down' quando o usuário rola para baixo e 'up' quando rola para cima. */
export function useScrollDirection(threshold = 8) {
  const [direction, setDirection] = useState<'up' | 'down'>('up');

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const current = window.scrollY;
      if (Math.abs(current - last) < threshold) return;
      setDirection(current > last && current > 120 ? 'down' : 'up');
      last = current;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return direction;
}
