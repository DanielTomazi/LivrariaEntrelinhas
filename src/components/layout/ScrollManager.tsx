import { useEffect } from 'react';
import { useLocation } from 'react-router';

/**
 * Controla a rolagem entre rotas: volta ao topo ao trocar de página
 * e rola até a seção indicada no hash (ex.: /#contato), mesmo vindo de outra página.
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    let attempts = 0;
    let timer = 0;
    const tryScroll = () => {
      const element = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (attempts++ < 20) {
        timer = window.setTimeout(tryScroll, 50);
      }
    };
    tryScroll();
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}
