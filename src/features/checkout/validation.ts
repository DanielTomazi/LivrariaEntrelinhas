import { isValidCardNumber, isValidEmail, isValidExpiry, onlyDigits } from '@/utils/validation';

export interface CheckoutData {
  name: string;
  email: string;
  phone: string;
  cep: string;
  street: string;
  number: string;
  complement: string;
  district: string;
  city: string;
  state: string;
  shipping: 'padrao' | 'expressa';
  payment: 'pix' | 'cartao';
  cardNumber: string;
  cardName: string;
  cardExpiry: string;
  cardCvv: string;
  installments: string;
}

export type CheckoutErrors = Partial<Record<keyof CheckoutData, string>>;

export const emptyCheckout: CheckoutData = {
  name: '',
  email: '',
  phone: '',
  cep: '',
  street: '',
  number: '',
  complement: '',
  district: '',
  city: '',
  state: '',
  shipping: 'padrao',
  payment: 'pix',
  cardNumber: '',
  cardName: '',
  cardExpiry: '',
  cardCvv: '',
  installments: '1',
};

export function validateIdentity(data: CheckoutData): CheckoutErrors {
  const errors: CheckoutErrors = {};
  if (data.name.trim().split(/\s+/).length < 2) errors.name = 'Informe nome e sobrenome.';
  if (!isValidEmail(data.email)) errors.email = 'Informe um e-mail válido.';
  if (onlyDigits(data.phone).length < 10) errors.phone = 'Informe um telefone com DDD.';
  return errors;
}

export function validateDelivery(data: CheckoutData): CheckoutErrors {
  const errors: CheckoutErrors = {};
  if (onlyDigits(data.cep).length !== 8) errors.cep = 'Informe um CEP válido.';
  if (!data.street.trim()) errors.street = 'Informe a rua.';
  if (!data.number.trim()) errors.number = 'Informe o número.';
  if (!data.district.trim()) errors.district = 'Informe o bairro.';
  if (!data.city.trim()) errors.city = 'Informe a cidade.';
  if (!/^[A-Za-z]{2}$/.test(data.state.trim())) errors.state = 'UF inválida.';
  return errors;
}

export function validatePayment(data: CheckoutData): CheckoutErrors {
  if (data.payment === 'pix') return {};
  const errors: CheckoutErrors = {};
  if (!isValidCardNumber(data.cardNumber)) errors.cardNumber = 'Número de cartão inválido.';
  if (data.cardName.trim().length < 3) errors.cardName = 'Informe o nome impresso no cartão.';
  if (!isValidExpiry(data.cardExpiry)) errors.cardExpiry = 'Validade inválida.';
  if (!/^\d{3,4}$/.test(data.cardCvv)) errors.cardCvv = 'CVV inválido.';
  return errors;
}

export const stepValidators = [validateIdentity, validateDelivery, validatePayment];
