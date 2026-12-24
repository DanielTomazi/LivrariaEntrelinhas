import { onlyDigits } from './validation';

const apply = (digits: string, pattern: string) => {
  let result = '';
  let index = 0;
  for (const char of pattern) {
    if (index >= digits.length) break;
    if (char === '9') result += digits[index++];
    else result += char;
  }
  return result;
};

export const maskPhone = (value: string) => {
  const digits = onlyDigits(value).slice(0, 11);
  return apply(digits, digits.length > 10 ? '(99) 99999-9999' : '(99) 9999-9999');
};

export const maskCep = (value: string) => apply(onlyDigits(value).slice(0, 8), '99999-999');

export const maskCard = (value: string) => apply(onlyDigits(value).slice(0, 16), '9999 9999 9999 9999');

export const maskExpiry = (value: string) => apply(onlyDigits(value).slice(0, 4), '99/99');
