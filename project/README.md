# Areiva Software Solutions — Marketing Site (Vite + React + TypeScript)

A modern, responsive marketing website built with **Vite**, **React**, **TypeScript**, **Tailwind CSS**, and **React Router**.
It includes a light/dark theme toggle, scroll-reveal animations, and a **Contact** form that writes submissions to **Supabase**.

## Features

- **Multi-page SPA** with React Router
- **Light/Dark mode** using a `dark` class on `document.documentElement` + persisted preference in `localStorage`
- **Scroll reveal + parallax** effects (IntersectionObserver + scroll handler)
- **Contact form → Supabase** (`contact_submissions` table)
- **Tailwind CSS** styling with project-specific design tokens (colors, gradients, shadows)
- **Lucide** + **Bootstrap Icons** for iconography

## Tech Stack

- **Frontend:** React 18, TypeScript, React Router
- **Styling:** Tailwind CSS + PostCSS + custom utility classes in `src/index.css`
- **Backend (BaaS):** Supabase (Postgres + RLS)
- **Tooling:** Vite 5, ESLint 9, TypeScript 5

## Getting Started

### Prerequisites

- **Node.js** 18+ (recommended for Vite 5)
- A **Supabase** project (for the Contact form)

### Install

```bash
npm install
```

### Configure environment variables

Supabase env vars are only required if you want the **Contact** form to submit to Supabase. Create a `.env` file in the `project/` directory:

```bash
VITE_SUPABASE_URL="https://YOUR_PROJECT_REF.supabase.co"
VITE_SUPABASE_ANON_KEY="YOUR_SUPABASE_ANON_KEY"
```

Notes:

- Vite exposes `VITE_*` variables to the browser bundle — **do not** put secrets in these variables.
- If either variable is missing, the site still loads, but the Contact form submission is disabled.

### Run the dev server

```bash
npm run dev
```

- Local dev server runs on **http://localhost:5182** (configured in `vite.config.ts`).

### Build and preview production

```bash
npm run build
npm run preview
```

## Supabase Setup (Contact Form)

The Contact page inserts records into the `contact_submissions` table.

### 1) Create the database table

A migration is included at:

- `supabase/migrations/20251211200831_create_contact_submissions_table.sql`

You can apply it using one of these approaches:

**Option A — Supabase Dashboard (SQL editor)**

1. Open your Supabase project
2. Go to **SQL Editor**
3. Paste the migration SQL
4. Run it

**Option B — Supabase CLI**

If you use the Supabase CLI locally, link your project and apply migrations (exact commands may vary by your workflow):

```bash
supabase link --project-ref <your-project-ref>
supabase db push
```

### 2) Row Level Security (RLS) policies

The migration enables RLS and includes policies:

- Allow **`anon`** and **`authenticated`** users to `INSERT` contact submissions
- Allow **`authenticated`** users to `SELECT` submissions

This matches the current app behavior: the website is client-only and uses the **anon key**.

Security reminder:

- Never use the **service role key** in a browser app.
- If you need an admin dashboard to view submissions, build it behind auth or a server/API that uses a secure key.

## Routes / Pages

Defined in `src/App.tsx`:

- `/` — Home
- `/services` — Services
- `/work` — Work
- `/about` — About
- `/contact` — Contact (Supabase insert)
- `/careers` — Careers
- `/process` — Process
- `/privacy` — Privacy
- `/terms` — Terms
- `/security` — Security
- `/cookies` — Cookies

Home also includes in-page anchor sections used by the header nav:

- `#features`
- `#engagements`
- `#faq`

## Project Structure

```text
project/
  src/
    components/        Reusable UI (Header, Footer, CTASection, ScrollToTop)
    contexts/          React context (ThemeContext)
    hooks/             UI hooks (scroll reveal, parallax)
    lib/               Clients/helpers (Supabase client)
    pages/             Route pages
    App.tsx            Routes + shell layout
    main.tsx           App bootstrap + ThemeProvider
    index.css          Tailwind + custom utilities/animations
  supabase/
    migrations/        SQL migrations for Supabase
```

## Scripts

- `npm run dev` — Start Vite dev server
- `npm run build` — Production build to `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript type check (no emit)

## Deployment

This is a static SPA and can be hosted on any static host.

### Deploy on Vercel

This repo’s app lives in the `project/` subfolder. In Vercel:

1. Import the Git repo
2. Either:
  - Leave **Root Directory** as the repo root (recommended) — this repo includes a root `vercel.json` that builds `project/` automatically, OR
  - Set **Root Directory** to `project` (also works)
3. If you set Root Directory to `project`, use:
  - **Build Command**: `npm run build`
  - **Output Directory**: `dist`
5. Add environment variables:
  - `VITE_SUPABASE_URL`
  - `VITE_SUPABASE_ANON_KEY`

SPA routing:

- This repo includes `project/vercel.json` to rewrite all routes to `index.html`, so React Router pages (e.g. `/about`) work on refresh.

1. Build:

```bash
npm run build
```

2. Deploy the `dist/` directory.
3. Configure environment variables on your hosting provider:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

4. Configure SPA rewrites (important for React Router):

- All routes should rewrite to `index.html`.

Examples:

- **Netlify:** add a `_redirects` file with `/* /index.html 200`
- **Vercel:** configure rewrites in the Vercel project settings (or `vercel.json`)

## Troubleshooting

- **App fails at startup with “Missing Supabase environment variables”**
  - Ensure `.env` exists in `project/` and contains both required values.
  - Restart the dev server after changing `.env`.

- **Contact form submission fails**
  - Confirm the `contact_submissions` table exists.
  - Confirm RLS policies allow `INSERT` for `anon`.
  - Check browser console for the Supabase error message.

## License

Add a license file if you plan to distribute this project.
