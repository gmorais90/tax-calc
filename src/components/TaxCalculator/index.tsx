import { useState } from 'react';
import TaxCalculatorForm from './Form';
import TaxCalculatorSummary from './Summary';
import TaxCalculatorTable from './Table';
import { useTaxBrackets } from '../../hooks/useTaxBrackets';
import { calculateTax } from '../../services/calculateTax';
import { text } from '../../utils/const';
import type { TaxYear } from '../../types';

const TaxCalculator = () => {
  const [salary, setSalary] = useState<number | null>(null);
  const [year, setYear] = useState<TaxYear | null>(null);

  const { data, isLoading, isError } = useTaxBrackets(year);

  const result = salary !== null && data ? calculateTax(salary, data.tax_brackets) : null;

  const handleCalculate = (newSalary: number, newYear: TaxYear) => {
    setSalary(newSalary);
    setYear(newYear);
  };

  return (
    <>
      <TaxCalculatorForm onCalculate={handleCalculate} isLoading={isLoading} />

      <div aria-live="polite" aria-atomic="true" className="w-full">
        {isLoading && (
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
            {text.status.fetchingBrackets}
          </div>
        )}

        {isError && (
          <p role="alert" className="text-red-500 text-sm">
            {text.status.fetchError}
          </p>
        )}
      </div>

      {result && (
        <>
          <TaxCalculatorTable bands={result.bands} />
          <TaxCalculatorSummary results={result} salary={salary!} />
        </>
      )}
    </>
  );
};

export default TaxCalculator;
