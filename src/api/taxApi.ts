import type { ApiTaxResponse } from '../types';
import { ApiTaxResponseSchema } from '../schemas';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

export const fetchTaxBrackets = async (year: number): Promise<ApiTaxResponse> => {
  const response = await fetch(`${API_BASE_URL}/tax-calculator/tax-year/${year}`);
  if (!response.ok) {
    throw new Error(`Tax server error: ${response.status} ${response.statusText}`);
  }
  const json: unknown = await response.json();
  return ApiTaxResponseSchema.parse(json);
};
