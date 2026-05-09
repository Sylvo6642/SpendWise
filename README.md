# Spendwise

A quieter way to track money — a warm, editorial expense tracker built with React, TypeScript, Supabase, and Tailwind.

![Stack](https://img.shields.io/badge/React-19-c2851b)
![Stack](https://img.shields.io/badge/TypeScript-strict-523c2a)
![Stack](https://img.shields.io/badge/Supabase-auth%20%2B%20RLS-7a8c5d)

## Design

Spendwise's aesthetic is **editorial-warm** — old-world ledger meets modern Scandinavian café. Cream parchment backgrounds, walnut ink, burnished amber accents, sage and terracotta supporting tones. Fraunces (serif) for display numerals and headings; DM Sans for UI body. Subtle paper grain texture across the entire app, dark mode that feels like reading by lamplight.

## Features

- Email/password + Google OAuth via Supabase
- Onboarding currency picker (INR · USD · EUR · GBP · AED)
- Dashboard: animated count-up stats, donut + bar charts, recent entries
- Expenses: filterable by month/category, animated grouped list, edit & delete with confirmation
- Categories: budget tracking with progress bars, over-budget glow, fully customizable (name, icon, color, budget)
- Settings: currency, dark/light mode toggle, sign out
- Toast notifications, skeleton loaders, custom SVG empty-state illustrations
- Fully responsive with bottom-nav on mobile, top-nav on desktop
- Dark mode persisted to `localStorage`
- Page transitions via Framer Motion's `AnimatePresence`

## Tech stack

| Concern             | Library                                       |
| ------------------- | --------------------------------------------- |
| App                 | React 19, TypeScript, Vite                    |
| Styling             | Tailwind CSS 3 (custom warm palette)          |
| Animation           | Framer Motion                                 |
| Charts              | Recharts                                      |
| Forms / validation  | React Hook Form + Zod                         |
| Backend             | Supabase (auth, Postgres, Row-Level Security) |
| Dates               | date-fns                                      |
| Routing             | React Router                                  |

## Getting started

### 1. Install

```bash
npm install
```

### 2. Configure environment

Copy `.env.example` → `.env` and fill in your Supabase project credentials:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Set up Supabase

In the Supabase SQL editor (or via `supabase db push`), run the contents of [`schema.sql`](./schema.sql). This creates:

- `profiles`, `categories`, `expenses` tables
- Row-level security policies (each user can only access their own rows)
- An `auth.users` trigger that auto-creates a profile and seeds 7 default categories on signup

To enable Google OAuth, configure a Google provider in your Supabase project's Auth settings, and add `http://localhost:5173/app` (and your production URL) to the redirect allow-list.

### 4. Run

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### 5. Build

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/      Reusable UI (Modal, ConfirmDialog, illustrations, etc.)
  hooks/           useExpenses, useCategories, useCountUp
  lib/             Supabase client, currency helpers
  pages/           Landing, Auth, Onboarding, AppShell, Dashboard, Expenses, Categories, Settings
  providers/       ThemeProvider, AuthProvider, ProfileProvider, ToastProvider
  types/           Database types
schema.sql         Supabase schema + RLS + signup trigger
```

## Notes

- All Supabase queries run client-side under RLS — there is no server beyond Supabase itself.
- The seed trigger runs on `auth.users` insert; if you sign up via OAuth, the profile + default categories are created in the same step.
- Number animations use a lightweight requestAnimationFrame ease-out cubic; chart animations use Recharts built-ins.

---

> Spendwise · made with patience.
