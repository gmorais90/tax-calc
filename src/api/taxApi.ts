import { ApiTaxResponse } from '../types';

export const fetchTaxBrackets = async (year: number): Promise<ApiTaxResponse> => {
  const response = await fetch(`/api/tax-calculator/tax-year/${year}`);
  if (!response.ok) {
    throw new Error('Tax server error');
  }
  return response.json();
};
