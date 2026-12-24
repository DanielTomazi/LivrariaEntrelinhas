import { describe, expect, it } from 'vitest';
import { detectCardBrand, isValidCardNumber, isValidEmail, isValidExpiry } from './validation';

describe('isValidEmail', () => {
  it.each(['ana@email.com', 'ana.souza+livros@empresa.com.br'])('aceita %s', (email) => {
    expect(isValidEmail(email)).toBe(true);
  });

  it.each(['ana', 'ana@', 'ana@email', '@email.com'])('rejeita %s', (email) => {
    expect(isValidEmail(email)).toBe(false);
  });
});

describe('isValidCardNumber (algoritmo de Luhn)', () => {
  it('aceita números de teste válidos', () => {
    expect(isValidCardNumber('4111 1111 1111 1111')).toBe(true);
    expect(isValidCardNumber('5555555555554444')).toBe(true);
  });

  it('rejeita números com dígito verificador errado', () => {
    expect(isValidCardNumber('4111 1111 1111 1112')).toBe(false);
    expect(isValidCardNumber('1234')).toBe(false);
  });
});

describe('detectCardBrand', () => {
  it('identifica as bandeiras pelo prefixo', () => {
    expect(detectCardBrand('4111')).toBe('visa');
    expect(detectCardBrand('5555')).toBe('mastercard');
    expect(detectCardBrand('3782')).toBe('amex');
    expect(detectCardBrand('6362 97')).toBe('elo');
    expect(detectCardBrand('9999')).toBe('desconhecida');
  });
});

describe('isValidExpiry', () => {
  const now = new Date(2026, 5, 15);

  it('aceita o mês atual e datas futuras', () => {
    expect(isValidExpiry('06/26', now)).toBe(true);
    expect(isValidExpiry('01/30', now)).toBe(true);
  });

  it('rejeita cartões vencidos e meses inválidos', () => {
    expect(isValidExpiry('05/26', now)).toBe(false);
    expect(isValidExpiry('13/30', now)).toBe(false);
    expect(isValidExpiry('1230', now)).toBe(false);
  });
});
