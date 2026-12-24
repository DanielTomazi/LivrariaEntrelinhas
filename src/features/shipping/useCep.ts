import { useEffect, useState } from 'react';
import { onlyDigits } from '@/utils/validation';

export interface Address {
  cep: string;
  street: string;
  district: string;
  city: string;
  state: string;
}

type Status = 'idle' | 'loading' | 'success' | 'error';

interface ViaCepResponse {
  cep: string;
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean | string;
}

/** Consulta o endereço na API pública ViaCEP assim que o CEP tem 8 dígitos. */
export function useCep(cep: string) {
  const digits = onlyDigits(cep);
  const [state, setState] = useState<{ key: string; status: Status; address?: Address }>({ key: '', status: 'idle' });

  useEffect(() => {
    if (digits.length !== 8) return;
    const controller = new AbortController();

    // Mostra o carregamento no próximo frame, sem setState síncrono dentro do efeito
    const frame = requestAnimationFrame(() => setState({ key: digits, status: 'loading' }));

    fetch(`https://viacep.com.br/ws/${digits}/json/`, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error('Falha na consulta'))))
      .then((data: ViaCepResponse) => {
        if (data.erro) throw new Error('CEP não encontrado');
        setState({
          key: digits,
          status: 'success',
          address: { cep: data.cep, street: data.logradouro, district: data.bairro, city: data.localidade, state: data.uf },
        });
      })
      .catch((error: Error) => {
        if (error.name !== 'AbortError') setState({ key: digits, status: 'error' });
      });

    return () => {
      cancelAnimationFrame(frame);
      controller.abort();
    };
  }, [digits]);

  // Resultados antigos não valem para um CEP diferente do atual
  if (digits.length !== 8 || state.key !== digits) return { status: digits.length === 8 ? ('loading' as Status) : ('idle' as Status) };
  return { status: state.status, address: state.address };
}
