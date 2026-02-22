import { TAX_YEARS } from '../utils/const';
import type { z } from 'zod';
import type { ApiTaxBracketSchema, ApiTaxResponseSchema } from '../schemas';

// Raw data / API response — derived from Zod schemas
export type ApiTaxBracket = z.infer<typeof ApiTaxBracketSchema>;
export type ApiTaxResponse = z.infer<typeof ApiTaxResponseSchema>;

// UI and calculation results
export interface CalculatedTaxBand {
  min: number;
  max?: number;
  rate: number;
  taxOwed: number;
}

export interface TaxCalculationResult {
  totalTax: number;
  effectiveRate: number;
  bands: CalculatedTaxBand[];
}

// Tax Year
export type TaxYear = (typeof TAX_YEARS)[number];
