import { describe, expect, it } from 'vitest';
import { calculateTotals, findCoupon, FREE_SHIPPING_THRESHOLD, shippingOptions } from './pricing';

const [standard, express] = shippingOptions;

describe('findCoupon', () => {
  it('encontra cupons sem diferenciar maiúsculas e espaços', () => {
    expect(findCoupon('  leitura10 ')?.code).toBe('LEITURA10');
    expect(findCoupon('INVALIDO')).toBeUndefined();
  });
});

describe('calculateTotals', () => {
  it('cobra frete abaixo do valor mínimo', () => {
    expect(calculateTotals(100, undefined, standard)).toEqual({ subtotal: 100, discount: 0, shipping: standard.price, total: 114.9 });
  });

  it('dá frete padrão grátis a partir do valor mínimo', () => {
    expect(calculateTotals(FREE_SHIPPING_THRESHOLD, undefined, standard).shipping).toBe(0);
  });

  it('continua cobrando a entrega expressa acima do valor mínimo', () => {
    expect(calculateTotals(200, undefined, express).shipping).toBe(express.price);
  });

  it('aplica cupom percentual sobre o subtotal', () => {
    const totals = calculateTotals(200, findCoupon('LEITURA10'));
    expect(totals.discount).toBe(20);
    expect(totals.total).toBe(180);
  });

  it('cupom de frete grátis zera qualquer entrega', () => {
    expect(calculateTotals(50, findCoupon('FRETEGRATIS'), express).shipping).toBe(0);
  });

  it('sacola vazia não cobra frete', () => {
    expect(calculateTotals(0).total).toBe(0);
  });

  it('arredonda para centavos', () => {
    expect(calculateTotals(99.99, findCoupon('PRIMEIRACOMPRA')).discount).toBe(15);
  });
});
