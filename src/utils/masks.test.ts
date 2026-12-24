import { describe, expect, it } from 'vitest';
import { maskCard, maskCep, maskExpiry, maskPhone } from './masks';

describe('máscaras de entrada', () => {
  it('formata celular e telefone fixo', () => {
    expect(maskPhone('11912345678')).toBe('(11) 91234-5678');
    expect(maskPhone('1112345678')).toBe('(11) 1234-5678');
  });

  it('formata enquanto o usuário digita', () => {
    expect(maskPhone('119')).toBe('(11) 9');
    expect(maskCard('411111')).toBe('4111 11');
  });

  it('descarta caracteres e dígitos excedentes', () => {
    expect(maskCep('01310-100999')).toBe('01310-100');
    expect(maskExpiry('12/309')).toBe('12/30');
    expect(maskCard('4111-1111-1111-1111-99')).toBe('4111 1111 1111 1111');
  });
});
