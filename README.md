# Rymthos Interface Lab

The home page is the Rymthos Studio portfolio. Its hero embeds three working mobile app demos — Roam, Orbit and Sona — with no separate gallery page.
Roam, Orbit and Sona share one device frame on the homepage, switched with tabs, arrow keys, or the Next app control. There is no separate gallery page. On a
phone, select a concept by its name or swipe between screens. Focus view enlarges
the existing prototype without resetting its state.

- **Roam**: save an alpine trail, inspect its notes, and select map waypoints.
- **Orbit**: send demo funds, view receipts, hide the balance, or freeze a card.
- **Sona**: play original synthesized audio, seek, change tracks, and save favorites.

These are browser prototypes, not native releases. No real payments are made.
The portfolio is at `/`; its case studies, service catalogue and project builder keep their original routes. `/studio` is retained as an alias for existing links. Gallery source is in
`src/components/lab/`, with local artwork and attribution in `public/lab/`.

High-performance engineering portfolio and agency platform built with React 19, TypeScript, Vite 7, Tailwind CSS v4, and Static Site Generation (`vite-react-ssg`).

**Live studio:** [rymthos.dev](https://rymthos.dev) · [Services & pricing](https://rymthos.dev/services) · [Website cost guide](https://rymthos.dev/guides/website-cost) · [Flutter app cost guide](https://rymthos.dev/guides/flutter-app-cost)

Public work: [100ToolCrate case study](https://rymthos.dev/work/100toolcrate) · [Salah Companion Flutter case study](https://rymthos.dev/work/salah-companion)

---

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Local Development
```bash
npm run dev
```
Starts the local development server with Hot Module Replacement (HMR).

### 3. Verification & Tests
```bash
npm test
```
Runs the automated verification suite checking API catalog generation, RFC 9727 discovery, and markdown content negotiation.

### 4. Production Build
```bash
npm run build
```
Generates production SSG static files in `dist/`.

### 5. Preview Production Build
```bash
npm run preview
```

---

## Project Structure

```
Portfolio-Arena/
├── src/                          # Frontend source code
│   ├── assets/                   # Vector graphics, logos, photos
│   ├── components/               # Modular UI components (modals, layout, sections, UI)
│   ├── content/                  # Site markdown, copy, and API definitions
│   ├── data/                     # Services, tech stack, and portfolio data
│   ├── hooks/                    # React custom hooks (currency, routes, etc.)
│   ├── lib/                      # Pipeline, lead submission, and geo utils
│   ├── routes.tsx                # App route declarations
│   └── main.tsx                  # React DOM & SSG entrypoint
├── public/                       # Static public assets (fonts, icons, robots, sitemaps)
├── backend/                      # Backend services & database
│   ├── supabase/
│   │   ├── schema.sql            # PostgreSQL schema with Row-Level Security (RLS)
│   │   └── functions/            # Supabase Edge Functions (lead-pipeline, web-audit, telegram-bot)
│   ├── compute/                  # Node.js compute fallback server
│   └── email-templates/          # Responsive HTML email templates
├── functions/                    # Cloudflare Pages edge middleware (_middleware.ts)
├── scripts/                      # Verification test suite & build generation scripts
├── .env.example                  # Environment configuration template
├── tsconfig.json                 # TypeScript strict configuration
└── vite.config.ts                # Vite 7 build configuration
```

---

## Environment Configuration

Copy `.env.example` to `.env` when deploying or connecting to live backend services:

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `VITE_LEAD_API` | Endpoint URL for the lead intake pipeline |
| `VITE_AUDIT_API` | Endpoint URL for the web audit analysis service |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Public Supabase anonymous client key |
