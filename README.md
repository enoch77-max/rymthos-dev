# Portfolio-Arena

High-performance engineering portfolio and agency platform built with React 19, TypeScript, Vite 7, Tailwind CSS v4, and Static Site Generation (`vite-react-ssg`).

**Live studio:** [rymthos.dev](https://rymthos.dev) · [See your business built](https://rymthos.dev/your-business) · [Services & pricing](https://rymthos.dev/services) · [Website cost guide](https://rymthos.dev/guides/website-cost) · [Flutter app cost guide](https://rymthos.dev/guides/flutter-app-cost)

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

### 3. Production Build

```bash
npm run build
```

Generates the static routes in `dist/`, keeps the prerendered home in `dist/index.ssg.html`, and creates a self-contained `dist/index.html` for Arena. The standalone entry uses browser history when hosted at the site root and in-memory navigation when embedded.

### 4. Verification & Tests

```bash
npm test
```

Run after building. The tests check the generated files, API catalog, RFC 9727 discovery, and Markdown content negotiation.

### 5. Preview Production Build

```bash
npm run preview
```

### Updating Images and Fonts

The artwork in `public/images/` and the fonts in `public/fonts/` are served locally. The home screen and eye layer use the same artwork coordinates; keep their proportions aligned. After adding or replacing any binary assets, refresh the text-only backup with `node scripts/restore-binary-assets.mjs --snapshot`.

---

## Project Structure

```
Portfolio-Arena/
├── src/                          # Frontend source code
│   ├── assets/                   # Vector graphics, logos, photos
│   ├── components/               # Modular UI components (modals, layout, sections, UI)
│   ├── components/business/      # "Your business, built" configurator: website, app, assistant, dashboard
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

| Variable                 | Description                                     |
| ------------------------ | ----------------------------------------------- |
| `VITE_LEAD_API`          | Endpoint URL for the lead intake pipeline       |
| `VITE_AUDIT_API`         | Endpoint URL for the web audit analysis service |
| `VITE_SUPABASE_URL`      | Supabase project URL                            |
| `VITE_SUPABASE_ANON_KEY` | Public Supabase anonymous client key            |
