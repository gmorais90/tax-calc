import type { ApiTaxBracket, TaxCalculationResult, CalculatedTaxBand } from '../types';

/**
 * 1. Sort brackets to ensure we process from lowest to highest.
 * 2. For each bracket, determine the taxable amount within that "slice".
 * 3. Stop if the income is below the current bracket's minimum.
 */
export const calculateTax = (income: number, brackets: ApiTaxBracket[]): TaxCalculationResult => {
  if (!isFinite(income) || isNaN(income)) {
    throw new Error(`Invalid income value: ${String(income)}`);
  }
  if (income < 0) {
    throw new Error('Income must be a non-negative number.');
  }
  if (!brackets.length) {
    throw new Error('Tax brackets must not be empty.');
  }

  if (income === 0) {
    return { totalTax: 0, effectiveRate: 0, bands: [] };
  }

  const bands: CalculatedTaxBand[] = [];
  let totalTax = 0;

  const sortedBrackets = [...brackets].sort((a, b) => a.min - b.min);

  for (const bracket of sortedBrackets) {
    if (income <= bracket.min) break;

    const upperLimit = bracket.max !== undefined ? Math.min(income, bracket.max) : income;

    const amountInBand = upperLimit - bracket.min;
    const taxInBand = amountInBand * bracket.rate;

    totalTax += taxInBand;

    bands.push({
      ...bracket,
      taxOwed: taxInBand,
    });
  }

  return {
    totalTax: Number(totalTax.toFixed(2)),
    effectiveRate: totalTax / income,
    bands,
  };
};
