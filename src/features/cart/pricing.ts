export const FREE_SHIPPING_THRESHOLD = 150;
export const PIX_DISCOUNT = 0.05;

export interface Coupon {
  code: string;
  description: string;
  /** Percentual de desconto sobre o subtotal (0 a 1). */
  percent?: number;
  freeShipping?: boolean;
}

export const coupons: Coupon[] = [
  { code: 'LEITURA10', description: '10% de desconto em todo o pedido', percent: 0.1 },
  { code: 'PRIMEIRACOMPRA', description: '15% de desconto na primeira compra', percent: 0.15 },
  { code: 'FRETEGRATIS', description: 'Frete grátis em qualquer valor', freeShipping: true },
];

export const findCoupon = (code: string) => coupons.find((coupon) => coupon.code === code.trim().toUpperCase());

export interface ShippingOption {
  id: 'padrao' | 'expressa';
  label: string;
  eta: string;
  price: number;
}

export const shippingOptions: ShippingOption[] = [
  { id: 'padrao', label: 'Entrega padrão', eta: '5 a 7 dias úteis', price: 14.9 },
  { id: 'expressa', label: 'Entrega expressa', eta: '1 a 2 dias úteis', price: 24.9 },
];

export interface Totals {
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}

/** Calcula os totais do pedido. Função pura, coberta por testes. */
export function calculateTotals(subtotal: number, coupon?: Coupon, shipping: ShippingOption = shippingOptions[0]): Totals {
  const discount = coupon?.percent ? round(subtotal * coupon.percent) : 0;
  const freeStandard = shipping.id === 'padrao' && subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingCost = subtotal === 0 || coupon?.freeShipping || freeStandard ? 0 : shipping.price;
  return { subtotal, discount, shipping: shippingCost, total: round(subtotal - discount + shippingCost) };
}

export const round = (value: number) => Math.round(value * 100) / 100;
