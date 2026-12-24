import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { QuantityStepper } from './QuantityStepper';

describe('QuantityStepper', () => {
  it('incrementa e decrementa o valor', () => {
    const onChange = vi.fn();
    render(<QuantityStepper value={2} max={5} onChange={onChange} label="Quantidade" />);

    fireEvent.click(screen.getByRole('button', { name: 'Aumentar quantidade' }));
    fireEvent.click(screen.getByRole('button', { name: 'Diminuir quantidade' }));

    expect(onChange).toHaveBeenNthCalledWith(1, 3);
    expect(onChange).toHaveBeenNthCalledWith(2, 1);
  });

  it('respeita os limites mínimo e máximo', () => {
    render(<QuantityStepper value={1} max={1} onChange={() => {}} label="Quantidade" />);

    expect(screen.getByRole('button', { name: 'Diminuir quantidade' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Aumentar quantidade' })).toBeDisabled();
    expect(screen.getByRole('group', { name: 'Quantidade' })).toHaveTextContent('1');
  });
});
