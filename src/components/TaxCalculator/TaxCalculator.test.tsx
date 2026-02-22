import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import TaxCalculator from './index';
import { text } from '../../utils/const';

vi.mock('../../api/taxApi', () => ({
  fetchTaxBrackets: vi.fn(),
}));

import { fetchTaxBrackets } from '../../api/taxApi';

const mockBrackets = {
  tax_brackets: [
    { min: 0, max: 50197, rate: 0.15 },
    { min: 50197, max: 100392, rate: 0.205 },
    { min: 100392, rate: 0.26 },
  ],
};

function renderWithClient() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  render(
    <QueryClientProvider client={queryClient}>
      <TaxCalculator />
    </QueryClientProvider>,
  );
}

function neverResolves(): Promise<never> {
  return new Promise<never>((_res, _rej) => {
    void _res;
    void _rej;
  });
}

describe('TaxCalculator', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the form on initial load', () => {
    renderWithClient();
    expect(screen.getByLabelText(text.form.salaryLabel)).toBeInTheDocument();
    expect(screen.getByLabelText(text.form.yearLabel)).toBeInTheDocument();
  });

  it('shows loading indicator while fetching brackets', async () => {
    vi.mocked(fetchTaxBrackets).mockReturnValue(neverResolves()); // pending

    const user = userEvent.setup();
    renderWithClient();

    await user.type(screen.getByLabelText(text.form.salaryLabel), '50000');
    await user.click(screen.getByRole('button', { name: text.form.submitIdle }));

    expect(await screen.findByText(text.status.fetchingBrackets)).toBeInTheDocument();
  });

  it('shows error message when the API call fails', async () => {
    vi.mocked(fetchTaxBrackets).mockRejectedValue(new Error('Network error'));

    const user = userEvent.setup();
    renderWithClient();

    await user.type(screen.getByLabelText(text.form.salaryLabel), '50000');
    await user.click(screen.getByRole('button', { name: text.form.submitIdle }));

    expect(await screen.findByRole('alert')).toHaveTextContent(text.status.fetchError);
  });

  it('renders tax summary and table after a successful calculation', async () => {
    vi.mocked(fetchTaxBrackets).mockResolvedValue(mockBrackets);

    const user = userEvent.setup();
    renderWithClient();

    await user.type(screen.getByLabelText(text.form.salaryLabel), '50000');
    await user.click(screen.getByRole('button', { name: text.form.submitIdle }));

    await waitFor(() => {
      expect(screen.getByText(text.summary.totalTaxLabel)).toBeInTheDocument();
      expect(screen.getByText(text.summary.effectiveRateLabel)).toBeInTheDocument();
      expect(screen.getByText(text.table.colBracketRange)).toBeInTheDocument();
    });
  });

  it('does not render results before a calculation is submitted', () => {
    renderWithClient();
    expect(screen.queryByText(text.summary.totalTaxLabel)).not.toBeInTheDocument();
    expect(screen.queryByText(text.table.colBracketRange)).not.toBeInTheDocument();
  });
});
