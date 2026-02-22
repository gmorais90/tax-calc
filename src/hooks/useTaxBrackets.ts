import { useQuery } from '@tanstack/react-query';
import { fetchTaxBrackets } from '../api/taxApi';

export const useTaxBrackets = (year: number | null) => {
  return useQuery({
    queryKey: ['tax-brackets', year],
    queryFn: () => fetchTaxBrackets(year!),
    enabled: !!year,
  });
};
