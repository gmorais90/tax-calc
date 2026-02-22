import { TaxCalculationResult } from '../../../types';
import { formatCurrency, formatPercent } from '../../../utils/formatters';
import { text } from '../../../utils/const';

interface TaxCalculatorSummaryProps {
  results: TaxCalculationResult;
  salary: number;
}

export default function TaxCalculatorSummary({ results, salary }: TaxCalculatorSummaryProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Total Tax Card */}
      <div className="bg-blue-600 rounded-2xl p-6 text-white shadow-lg">
        <p className="text-blue-100 text-sm font-semibold uppercase tracking-wider">
          {text.summary.totalTaxLabel}
        </p>
        <h2 className="text-4xl font-bold mt-1">{formatCurrency(results.totalTax)}</h2>
        <p className="mt-4 text-blue-100 text-sm">
          {text.summary.totalTaxDescription(formatCurrency(salary))}
        </p>
      </div>

      {/* Effective Rate Card */}
      <div className="bg-white border-2 border-gray-100 rounded-2xl p-6 shadow-sm">
        <p className="text-gray-500 text-sm font-semibold uppercase tracking-wider">
          {text.summary.effectiveRateLabel}
        </p>
        <h2 className="text-4xl font-bold mt-1 text-gray-900">
          {formatPercent(results.effectiveRate)}
        </h2>
        <div className="mt-4 flex items-center gap-2">
          <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
            <div
              className="bg-green-500 h-full transition-all duration-1000"
              style={{ width: `${results.effectiveRate * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
