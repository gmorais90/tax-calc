import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import TaxCalculatorForm from './index';
import { TAX_YEARS, text } from '../../../utils/const';

function renderForm(isLoading = false) {
  const onCalculate = vi.fn();
  render(<TaxCalculatorForm onCalculate={onCalculate} isLoading={isLoading} />);
  return { onCalculate };
}

describe('TaxCalculatorForm', () => {
  it('renders salary input, year select, and submit button', () => {
    renderForm();
    expect(screen.getByLabelText(text.form.salaryLabel)).toBeInTheDocument();
    expect(screen.getByLabelText(text.form.yearLabel)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: text.form.submitIdle })).toBeInTheDocument();
  });

  it('pre-selects the most recent tax year', () => {
    renderForm();
    const select = screen.getByLabelText<HTMLSelectElement>(text.form.yearLabel);
    expect(Number(select.value)).toBe(TAX_YEARS[0]);
  });

  it('shows all available tax years in the select', () => {
    renderForm();
    TAX_YEARS.forEach((year) => {
      expect(screen.getByRole('option', { name: String(year) })).toBeInTheDocument();
    });
  });

  it('calls onCalculate with parsed salary and selected year on valid submit', async () => {
    const user = userEvent.setup();
    const { onCalculate } = renderForm();

    await user.type(screen.getByLabelText(text.form.salaryLabel), '50000');
    await user.click(screen.getByRole('button', { name: text.form.submitIdle }));

    expect(onCalculate).toHaveBeenCalledOnce();
    expect(onCalculate).toHaveBeenCalledWith(50000, TAX_YEARS[0]);
  });

  it('does not call onCalculate when salary is negative', async () => {
    const user = userEvent.setup();
    const { onCalculate } = renderForm();

    await user.type(screen.getByLabelText(text.form.salaryLabel), '-1000');
    await user.click(screen.getByRole('button', { name: text.form.submitIdle }));

    expect(onCalculate).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toHaveTextContent(text.form.errorNegativeSalary);
  });

  it('does not call onCalculate when salary field is empty', async () => {
    const user = userEvent.setup();
    const { onCalculate } = renderForm();

    await user.click(screen.getByRole('button', { name: text.form.submitIdle }));

    expect(onCalculate).not.toHaveBeenCalled();
  });

  it('clears validation error after a valid submission', async () => {
    const user = userEvent.setup();
    renderForm();

    await user.type(screen.getByLabelText(text.form.salaryLabel), '-500');
    await user.click(screen.getByRole('button', { name: text.form.submitIdle }));
    expect(screen.getByRole('alert')).toBeInTheDocument();

    await user.clear(screen.getByLabelText(text.form.salaryLabel));
    await user.type(screen.getByLabelText(text.form.salaryLabel), '80000');
    await user.click(screen.getByRole('button', { name: text.form.submitIdle }));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('disables submit button while loading', () => {
    renderForm(true);
    expect(screen.getByRole('button')).toBeDisabled();
  });
});
