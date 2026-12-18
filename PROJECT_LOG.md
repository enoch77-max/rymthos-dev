# Project Log: Rymthos Dev Portfolio (Main)

- **Repository**: [https://github.com/enoch77-max/rymthos-dev](https://github.com/enoch77-max/rymthos-dev)
- **Main Working Directory**: `D:\Websites\portfolio`
- **Visibility**: Private
- **Production Branch**: `master`
- **Design/Sandbox Copies**: `D:\Websites\Website designs\Rymthos Dev Portfolio`

---

## Project Overview
Authoritative main repository for Rymthos Dev — a high-performance personal portfolio featuring project builder wizards, an interactive AI studio, dedicated case studies, tech stack showcase, and responsive sticker-styled design language.

---

## Update & Commit History

### [2026-12-18] — Sky / Scout Visual & Canvas Update
- **Archive Source**: `rymthos-dev-portfolio.zip` (`D:\Websites\Website designs\Rymthos Dev Portfolio\rymthos-dev-portfolio.zip`)
- **Author**: `enoch77-max`
- **Type**: Visual & Interactive Frontend Update
- **Summary**:
  - Updated the site from `rymthos-dev-portfolio.zip`, adding the new day/night valley sky theme (`src/sky.css`), animated `Scout` hero mascot, interactive `ServiceField` canvas, and `Fold` accordion component along with updated styles and assets (`public/images/valley*.webp`, `public/images/scout-*.webp`, `public/images/stars.svg`, `public/fonts/instrument-serif-italic.woff2`).
  - Preserved cleaned `package.json` (excluding duplicate `node` devDependency) and local `.env` / workspace files without re-introducing `.agents/` into Git.
  - Verified `npm run typecheck`, `npm run build` (12 static pages), and `npm test` passing cleanly.

### [2026-12-13] — Codebase Cleanup & Dead Asset Removal
- **Author**: `enoch77-max`
- **Type**: Maintenance & Performance Cleanup
- **Summary**:
  - Removed 29 unused source/asset files in `src/`, 20 unused font files and 5 unused images in `public/`, legacy `backend/schema.sql`, and unused npm packages (`lenis`, `clsx`, `tailwind-merge`, `node`, `vite-plugin-singlefile`).
  - Removed sandbox single-file preview build scaffolding (`preview.html`, `vite.preview.config.ts`, `binary-assets.b64.json`, etc.), reducing `dist/index.html` from 3.8 MB to 48 KB SSG output.
  - Untracked ignored `.agents/` files from Git while keeping local workspace files intact.
  - Verified `npm run typecheck`, `npm run build` (12 static pages), and `npm test` passing cleanly.

### [2026-12-13] — Portfolio Advance Full Replacement
- **Archive Source**: `portfolio-advance.zip` (Rymthos.dev latest build)
- **Backup Archive**: `D:\Websites\portfolio old.zip`
- **Author**: `enoch77-max`
- **Type**: Full Visual & Architecture Replacement
- **Summary**:
  - Replaced the previous portfolio build with the latest `portfolio-advance.zip` release (Meadow/CRT hero + `Soundscape`, `YourBusiness` simulator + `/your-business` route, `Offers` carousel, `AiStudio` workflows, inline `Estimator`, `/services`, `/builder`, and all 8 guide/service/case-study pages).
  - Removed all superseded files from the previous build so zero conflicts remain.
  - Verified `npm run typecheck`, `npm run build` (12 static pages + API catalog + single-file preview), and `npm test` passing cleanly.

### [a4084bc] — 2026-12-11 13:26:43 (+03:00)
- **Archive Source**: `portfolio.zip` (Rymthos.dev redesign build)
- **Author**: `enoch77-max`
- **Type**: Rymthos.dev StudioSite Redesign & SSG Build Release
- **Summary**:
  - Updated portfolio to the `StudioSite` architecture (`src/StudioSite.tsx`, `src/home.css`, `src/views.css`) with redesigned Craft, Process, and Services sections.
  - Added interactive Lab playgrounds (`Device`, `Orbit`, `Roam`, `Sona`, sound synthesis) and visual assets under `public/lab/`, plus `LifeLayer`, `Count`, and `Magnetic` UI components.
  - Preserved all existing local image assets and `.env` configuration.
  - Verified TypeScript typecheck (`tsc`) and full static-site production build (`vite-react-ssg build`, 12 static routes + API catalog + OpenAPI + single-file preview) passing with zero errors for Cloudflare Pages deployment.

### [9b24803] — 2026-11-11 01:37:46 (+03:00)
- **Author**: `enoch77-max`
- **Type**: Major Feature Release
- **Summary**:
  - Integrated full project builder wizard and interactive AI studio.
  - Added dedicated case study landing pages and modern tech stack showcase.
  - Configured SEO guides and metadata optimization.

### [710cbb7] — 2026-11-02 11:59:50 (+03:00)
- **Author**: `enoch77-max`
- **Type**: Maintenance
- **Summary**:
  - Updated health probe timestamps and ignored design reference screenshots.

### [1d00453] — 2026-11-01 18:53:02 (+03:00)
- **Author**: `enoch77-max`
- **Type**: Visual Redesign
- **Summary**:
  - Rebuilt hero section and core site in sticker visual language (Bricolage Grotesque display typography, sticker cards, pill section labels, sticker panels).

---

## Sensitive Guidelines & Project Invariants
- This is the authoritative main production workspace for the portfolio.
- Keep all media and visual assets in `public/` intact.
- Update this log alongside `D:\Websites\Website designs\PROJECTS_HUB.md` on every commit.
