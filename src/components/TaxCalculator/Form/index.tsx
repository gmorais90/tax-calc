import React, { useState } from 'react';
import { TAX_YEARS, text } from '../../../utils/const';
import type { TaxYear } from '../../../types';

interface TaxCalculatorFormProps {
  onCalculate: (salary: number, year: TaxYear) => void;
  isLoading: boolean;
}

export default function TaxCalculatorForm({ onCalculate, isLoading }: TaxCalculatorFormProps) {
  const [salary, setSalary] = useState<string>('');
  const [year, setYear] = useState<TaxYear>(TAX_YEARS[0]);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const numSalary = parseFloat(salary);

    if (isNaN(numSalary) || !isFinite(numSalary)) {
      setValidationError(text.form.errorInvalidSalary);
      return;
    }
    if (numSalary < 0) {
      setValidationError(text.form.errorNegativeSalary);
      return;
    }

    setValidationError(null);
    onCalculate(numSalary, year);
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
      {/* Salary Input */}
      <div className="md:col-span-1">
        <label htmlFor="salary" className="block text-sm font-semibold text-gray-700 mb-2">
          {text.form.salaryLabel}
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
          <input
            id="salary"
            type="number"
            step="0.01"
            required
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            aria-describedby={validationError ? 'salary-error' : undefined}
            className="block w-full pl-8 pr-4 py-3 rounded-lg border-gray-200 bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none"
            placeholder={text.form.salaryPlaceholder}
          />
        </div>
        {validationError && (
          <p id="salary-error" role="alert" className="mt-1 text-xs text-red-500">
            {validationError}
          </p>
        )}
      </div>

      {/* Year Selection */}
      <div className="md:col-span-1">
        <label htmlFor="year" className="block text-sm font-semibold text-gray-700 mb-2">
          {text.form.yearLabel}
        </label>
        <select
          id="year"
          value={year}
          onChange={(e) => setYear(Number(e.target.value) as TaxYear)}
          className="block w-full px-4 py-3 rounded-lg border-gray-200 bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none"
        >
          {TAX_YEARS.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>

      {/* Submit Button */}
      <div className="md:col-span-1">
        <button
          type="submit"
          disabled={isLoading || !salary}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            text.form.submitIdle
          )}
        </button>
      </div>
    </form>
  );
}
