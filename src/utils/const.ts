export const TAX_YEARS = [2022, 2021, 2020, 2019] as const;

export const text = {
  title: 'Tax Calc',
  subtitle: 'Calculate your taxes effortlessly',

  form: {
    salaryLabel: 'Annual Income (CAD)',
    salaryPlaceholder: 'e.g. 50000',
    yearLabel: 'Tax Year',
    submitIdle: 'Calculate',
    errorInvalidSalary: 'Please enter a valid salary.',
    errorNegativeSalary: 'Salary must be a positive number.',
  },

  table: {
    colBracketRange: 'Bracket Range',
    colRate: 'Rate',
    colTaxOwed: 'Tax Owed',
  },

  summary: {
    totalTaxLabel: 'Total Tax Owed',
    totalTaxDescription: (salary: string) => `Based on a gross income of ${salary}`,
    effectiveRateLabel: 'Effective Tax Rate',
  },

  status: {
    fetchingBrackets: 'Fetching tax brackets…',
    fetchError: 'Failed to load tax brackets. Please try again.',
  },

  errorBoundary: {
    title: 'Something went wrong.',
    fallbackMessage: 'An unexpected error occurred.',
    retry: 'Try again',
  },
};
