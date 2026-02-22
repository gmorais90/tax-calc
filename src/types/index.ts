// Raw data / API response
export interface ApiTaxBracket {
  min: number;
  max?: number;
  rate: number;
}

export interface ApiTaxResponse {
  tax_brackets: ApiTaxBracket[];
}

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
