import { useQuery } from '@tanstack/react-query';
import { fetchTaxBrackets } from '../api/taxApi';
import type { TaxYear } from '../types';

export const useTaxBrackets = (year: TaxYear | null) => {
  return useQuery({
    queryKey: ['tax-brackets', year],
    queryFn: () => fetchTaxBrackets(year!),
    enabled: !!year,
  });
};
