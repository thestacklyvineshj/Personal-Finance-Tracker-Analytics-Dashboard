# Personal Finance Tracker — Analytics Dashboard

A full-stack-style frontend application for tracking income, expenses, budgets, and financial analytics. Built with **TypeScript**, **schema-driven validation (Zod)**, and **data visualization (Recharts)**.

---

## Screenshots

### Dashboard

Summary cards, income vs. expenses chart, spending breakdown pie chart, and recent transactions.

![Dashboard](./screenshots/dashboard.png)

### Transactions

Add, edit, delete, filter, search, paginate, and export transactions as CSV.

![Transactions](./screenshots/transactions.png)

### Budget Goals

Set monthly category limits and track progress with visual indicators.

![Budget Goals](./screenshots/budget.png)

### Analytics

12-month cash flow, savings trends, and a structural budget audit table.

![Analytics](./screenshots/analytics.png)

### Settings

Currency selection, category management, and data controls.

![Settings](./screenshots/settings.png)

---

## Why This Project Matters

This is a **significant step up** from earlier assignments. For the first time, three industry-standard skills are **mandatory**, not optional:

| Skill | Library / Tool | Why it matters |
|---|---|---|
| **TypeScript** | `typescript` + `tsc` | Catches bugs at compile time, documents data shapes, and scales with team size |
| **Schema validation** | **Zod** + React Hook Form | Single source of truth for form rules — validation logic lives in schemas, not scattered in JSX |
| **Data visualization** | **Recharts** | Turns raw transaction data into charts users can actually understand |

Together, these three skills are what most distinguish a **junior developer** from a **mid-level frontend engineer** in the industry. This project is designed to practice all three in a realistic app.

---

## Tech Stack

### Core

| Layer | Technology | Role |
|---|---|---|
| Language | **TypeScript** | Typed components, hooks, reducers, and utilities |
| UI | **React 19** | Component-based UI with hooks |
| Build tool | **Vite 6** | Fast dev server and production builds |
| Routing | **React Router 7** | Multi-page navigation (`/`, `/transactions`, `/budget`, `/analytics`, `/settings`) |
| Styling | **Tailwind CSS 4** | Utility-first responsive layout |

### The Three Pillars (Assignment Focus)

#### 1. TypeScript — typed data everywhere

- Domain models in `src/types/index.ts` (`Transaction`, `BudgetGoal`, `AppState`, `AppAction`)
- Typed React components (`React.FC<Props>`)
- Typed context + reducer (`useReducer<AppState, AppAction>`)
- Type-check script: `npm run lint` runs `tsc --noEmit`

#### 2. Zod — schema-driven form validation

- Schemas live in `src/utils/schema.ts`
- Forms use **React Hook Form** + **`zodResolver`** so validation is driven by the schema, not manual `if` checks
- Form types are **inferred** from schemas: `type FormData = z.infer<typeof transactionSchema>`

#### 3. Recharts — financial data visualization

- `CategoryPieChart` — expense breakdown by category
- `IncomeExpenseChart` — income vs expense comparison
- `SavingsChart` — savings trends over time
- `Analytics` page — bar charts and insight cards built from derived stats

### Supporting libraries

| Library | Purpose |
|---|---|
| `react-hook-form` | Performant form state management |
| `@hookform/resolvers` | Bridges Zod schemas to React Hook Form |
| `lucide-react` | Icons |
| `motion` | UI animations |
| `localStorage` (custom util) | Persist transactions, budgets, and settings in the browser |

---

## Project Structure

```
src/
├── App.tsx                 # Router + layout shell
├── main.tsx                # App entry point
├── types/
│   └── index.ts            # TypeScript interfaces & action types
├── utils/
│   ├── schema.ts           # Zod validation schemas (assignment focus)
│   ├── formatCurrency.ts
│   ├── dateHelpers.ts
│   ├── localStorage.ts
│   └── csvExport.ts
├── context/
│   ├── AppContext.tsx      # Global state provider
│   ├── AppReducer.ts       # Typed reducer
│   └── initialState.ts
├── hooks/
│   ├── useTransactions.ts
│   ├── useBudget.ts
│   └── useDerivedStats.ts  # Computes chart-ready data
├── components/
│   ├── TransactionForm.tsx # Zod + React Hook Form
│   ├── CategoryPieChart.tsx
│   ├── IncomeExpenseChart.tsx
│   ├── SavingsChart.tsx
│   └── ...
└── pages/
    ├── Dashboard.tsx
    ├── Transactions.tsx
    ├── Budget.tsx
    ├── Analytics.tsx       # Recharts-heavy page
    └── Settings.tsx
```

---

## Step-by-Step: Get Running

### Prerequisites

- **Node.js** 18+ (LTS recommended)
- npm (comes with Node)

### Step 1 — Clone and install

```bash
git clone https://github.com/thestacklyvineshj/Personal-Finance-Tracker-Analytics-Dashboard.git
cd Personal-Finance-Tracker-Analytics-Dashboard
npm install
```

### Step 2 — Start the dev server

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

### Step 3 — Type-check (TypeScript)

```bash
npm run lint
```

This runs `tsc --noEmit` and reports type errors without emitting JS files.

### Step 4 — Production build

```bash
npm run build
npm run preview
```

---

## Step-by-Step: How the Stack Fits Together

### Flow 1 — TypeScript defines your data contract

1. Open `src/types/index.ts`
2. Notice every entity has an explicit shape: `Transaction`, `BudgetGoal`, `AppState`
3. The reducer actions are a **discriminated union** (`AppAction`) — TypeScript ensures each `dispatch` call uses the correct payload

```ts
// Example: only valid action types compile
dispatch({ type: 'ADD_TRANSACTION', payload: newTransaction });
```

### Flow 2 — Zod validates forms from a single schema

1. Open `src/utils/schema.ts` — rules are declared once:
   - `description`: min 3 characters
   - `amount`: positive number
   - `date`: cannot be in the future
   - `type`: `'income' | 'expense'`
2. Open `src/components/TransactionForm.tsx`
3. The form wires schema → validation automatically:

```ts
useForm<TransactionFormData>({
  resolver: zodResolver(transactionSchema),
  mode: 'onChange',
});
```

4. Error messages come from the schema — change the rule in `schema.ts`, and the UI updates everywhere

**Key pattern:** `type TransactionFormData = z.infer<typeof transactionSchema>` — no duplicate type definitions.

### Flow 3 — Recharts visualizes derived data

1. Raw transactions live in `AppContext` (reducer + localStorage)
2. `useDerivedStats` hook aggregates transactions into chart-ready arrays
3. Chart components receive typed props and render with Recharts:

| Component | Chart type | Used on |
|---|---|---|
| `CategoryPieChart` | Pie | Dashboard |
| `IncomeExpenseChart` | Bar / grouped | Dashboard |
| `SavingsChart` | Line / area | Dashboard, Analytics |
| Inline `BarChart` | Bar | Analytics page |

4. `formatCurrency` ensures tooltips and labels respect the selected currency (INR / USD / EUR)

---

## App Features (by page)

| Page | Route | What you can do |
|---|---|---|
| **Dashboard** | `/` | Summary cards, pie chart, income/expense chart, recent transactions |
| **Transactions** | `/transactions` | Add, edit, delete, filter, search, paginate, export CSV |
| **Budget** | `/budget` | Set monthly category limits, track progress bars |
| **Analytics** | `/analytics` | 12-month trends, category breakdown table, spending insights |
| **Settings** | `/settings` | Currency, categories, clear all data |

---

## Scripts Reference

| Command | What it does |
|---|---|
| `npm run dev` | Start Vite dev server on port 3000 |
| `npm run build` | Type-check + production bundle to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run TypeScript compiler (`tsc --noEmit`) |
| `npm run clean` | Remove `dist/` build output |

---

## Learning Checklist

Before considering this assignment complete, you should be able to explain:

- [ ] Why `Transaction` is an `interface` and `AppAction` is a union type
- [ ] What happens when you change a rule in `transactionSchema` — and why you don't need to touch the JSX
- [ ] How `z.infer<typeof schema>` keeps form types in sync with validation
- [ ] How `useDerivedStats` transforms `Transaction[]` into data Recharts can consume
- [ ] The difference between **state** (context/reducer) and **derived data** (hooks/computed stats)

---

## License

MIT — built as a learning project for frontend engineering practice.
