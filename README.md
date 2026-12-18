# Rymthos.dev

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

Generates the pre-rendered static routes and production assets in `dist/` for Cloudflare deployment.

### 4. Verification & Tests

```bash
npm test
```

Run after building. The tests check the generated files, API catalog, RFC 9727 discovery, and Markdown content negotiation.

### 5. Preview Production Build

```bash
npm run preview
```

### Artwork and Motion

The artwork in `public/images/` and the fonts in `public/fonts/` are served locally. Scout's head, body and waving hand use a shared 1344 x 1344 coordinate system. Layer offsets, eye positions and the day/night scene are in `src/sky.css`. The browser synthesizes ambient sound only after a visitor opts in.

`src/components/fx/ServiceField.tsx` draws the service illustrations on one responsive canvas. Each shape samples the same grid so the points can morph between services. The canvas stops rendering off screen, and reduced-motion preferences switch it to a single static frame per selection.

---

## Project Structure

```
Rymthos.dev/
├── src/                          # Frontend source code
│   ├── components/               # Modular UI components (modals, layout, sections, UI)
│   ├── components/business/      # "Your business, built" configurator: website, app, assistant, dashboard
│   ├── content/                  # Site markdown, copy, and API definitions
│   ├── data/                     # Services, tech stack, and portfolio data
│   ├── hooks/                    # React custom hooks (currency, routes, etc.)
│   ├── lib/                      # Lead submission and endpoint configuration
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
