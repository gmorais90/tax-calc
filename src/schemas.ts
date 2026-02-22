import { z } from 'zod';

export const ApiTaxBracketSchema = z.object({
  min: z.number(),
  max: z.number().optional(),
  rate: z.number(),
});

export const ApiTaxResponseSchema = z.object({
  tax_brackets: z.array(ApiTaxBracketSchema),
});
