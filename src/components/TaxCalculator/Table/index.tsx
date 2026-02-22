import { CalculatedTaxBand } from '../../../types';
import { formatCurrency, formatPercent } from '../../../utils/formatters';
import { text } from '../../../utils/const';

interface TaxCalculatorTableProps {
  bands: CalculatedTaxBand[];
}

export default function TaxCalculatorTable({ bands }: TaxCalculatorTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-100">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
              {text.table.colBracketRange}
            </th>
            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
              {text.table.colRate}
            </th>
            <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">
              {text.table.colTaxOwed}
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-100">
          {bands.map((band, index) => (
            <tr key={index} className="hover:bg-blue-50/30 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {formatCurrency(band.min)} {band.max ? `- ${formatCurrency(band.max)}` : '+'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                {formatPercent(band.rate)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-blue-600 font-semibold">
                {formatCurrency(band.taxOwed)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
