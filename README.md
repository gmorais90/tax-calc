# Tax Calculator

A frontend application that calculates Canadian federal income tax for a given salary and tax year, built against a dockerized mock API.

---

## Getting Started

### 1. Start the API

```bash
docker pull ptsdocker16/interview-test-server
docker run --init -p 5001:5001 -it ptsdocker16/interview-test-server
```

The API will be available at `http://localhost:5001`.

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

| Variable            | Description                                                             | Default                 |
| ------------------- | ----------------------------------------------------------------------- | ----------------------- |
| `VITE_API_BASE_URL` | API base path used by the app — relative in dev, absolute in production | `/api`                  |
| `VITE_API_TARGET`   | Upstream host the Vite proxy forwards `/api/*` requests to (dev only)   | `http://localhost:5001` |

In development, the app calls `/api/*` which Vite proxies to `VITE_API_TARGET`, avoiding CORS entirely. In production, set `VITE_API_BASE_URL` to the absolute API URL (e.g. `https://api.example.com`) — `VITE_API_TARGET` is unused outside of the dev server.

> `.env` is gitignored. Use `.env.example` as the reference for any environment.

### 4. Run the development server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## Building for Production

```bash
npm run build
```

The `prebuild` hook runs automatically before every build and enforces the full quality gate in sequence:

| Step | Command            | Catches                               |
| ---- | ------------------ | ------------------------------------- |
| 1    | `tsc --noEmit`     | Type errors                           |
| 2    | `eslint src`       | Type-unsafe patterns, rule violations |
| 3    | `prettier --check` | Unformatted code                      |
| 4    | `vitest run`       | Failing tests                         |
| 5    | `vite build`       | Only runs if all above pass           |

If any step fails, the build is aborted. Run `npm run format` to auto-fix formatting issues before building.

---

## Running Tests

```bash
npm run test
```

The test suite covers three layers:

### Unit tests — calculation engine

All four scenarios specified in the assignment:

| Salary     | Expected Total Tax |
| ---------- | ------------------ |
| $0         | $0.00              |
| $50,000    | $7,500.00          |
| $100,000   | $17,739.17         |
| $1,234,567 | $385,587.65        |

### Component tests — React components

| Component           | Coverage                                                                                                                       |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `TaxCalculatorForm` | Renders, pre-selected year, all year options, valid submit, negative salary, empty submit, error reset, loading disabled state |
| `TaxCalculator`     | Initial render, loading state, API error state, successful result render, no premature results                                 |

---

## Architecture

```
src/
├── api/              # Raw fetch functions (taxApi.ts)
├── components/
│   ├── ErrorBoundary/        # Catches unexpected runtime crashes, shows "Try again" UI
│   └── TaxCalculator/        # Feature component (orchestrator + sub-components)
│       ├── Form/             # Salary & year inputs with validation
│       ├── Summary/          # Total tax & effective rate cards
│       ├── Table/            # Per-band breakdown table
│       └── index.tsx         # Orchestrator — state, query, calculation
├── hooks/            # useTaxBrackets — React Query data fetching
├── lib/              # queryClient configuration
├── schemas.ts        # Zod schemas — runtime validation of API responses
├── services/         # calculateTax — pure tax engine logic
├── types/            # TypeScript types, derived from Zod schemas where applicable
└── utils/
    ├── const.ts      # TAX_YEARS tuple, TaxYear discriminated union, UI text
    ├── formatters.ts # Currency and percentage formatters (Intl.NumberFormat)
    └── logger.ts     # Environment-aware logger (suppresses info/warn in production)
```

### Key design decisions

- **Pure calculation engine** — `calculateTax` is a side-effect-free function, making it trivially testable without any React or network dependencies.
- **`TaxYear` discriminated union** — derived from the `TAX_YEARS` `as const` tuple. Adding a new supported year to the array automatically updates the type throughout the codebase.
- **React Query** — handles fetching, caching (5-minute stale time), and automatic retry (×3) to gracefully absorb the API's random errors.
- **Feature-scoped components** — sub-components (`Form`, `Summary`, `Table`) are private to the `TaxCalculator` feature folder. The folder's `index.tsx` is the only public export.
- **Zod at the network boundary** — the API response is parsed with `ApiTaxResponseSchema.parse()` before any application code touches it. TypeScript types for API data are derived with `z.infer<>`, keeping runtime validation and static types permanently in sync. An invalid or unexpected response shape throws immediately with a precise field-level error.
- **Environment-aware logger** — `utils/logger.ts` is a thin wrapper around `console`. `logger.info` and `logger.warn` are silenced in production builds (`import.meta.env.PROD`); `logger.error` always fires. This keeps the console clean in production without losing critical error visibility.

---

## Error Handling

| Scenario                  | Behaviour                                                                         |
| ------------------------- | --------------------------------------------------------------------------------- |
| API random error          | Retried automatically up to 3 times by React Query                                |
| All retries exhausted     | Error message displayed inline below the form                                     |
| Malformed API response    | Caught by Zod at the network boundary — throws with a precise field-level message |
| Unsupported year          | Prevented at the type level — `TaxYear` union only allows 2019–2022               |
| `$0` salary               | Valid input — displays $0.00 tax correctly                                        |
| Negative / invalid salary | Blocked by form validation before the calculation runs                            |
| Component crash           | Caught by `ErrorBoundary` — shows "Try again" instead of a blank screen           |

---

## Code Quality

ESLint is configured with **type-aware rules** (`recommendedTypeChecked` + `stylisticTypeChecked`) for production-grade static analysis. This catches type-unsafe patterns that standard lint rules miss — such as unsafe `any` usage, unhandled promise returns, and incorrect type assertions.

```bash
npm run lint
```

---

## Continuous Integration

Every push and pull request to `main` runs the full CI pipeline via GitHub Actions (`.github/workflows/ci.yml`):

| Step | Command            | Catches                               |
| ---- | ------------------ | ------------------------------------- |
| 1    | `tsc --noEmit`     | Type errors                           |
| 2    | `eslint src`       | Type-unsafe patterns, rule violations |
| 3    | `prettier --check` | Unformatted code                      |
| 4    | `vitest run`       | Failing unit and component tests      |

The pipeline uses `npm ci` for reproducible installs and `actions/setup-node@v4` with npm caching to keep runs fast.
