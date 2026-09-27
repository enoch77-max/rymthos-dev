/**
 * Authoritative Markdown representations of Rymthos Dev for AI agents and crawlers.
 * Implements Cloudflare's Markdown for Agents specification:
 * 1. YAML frontmatter with metadata (<meta> tags)
 * 2. Clean, structured body Markdown
 * 3. JSON-LD structured data in fenced json block
 * See: https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/
 * See: https://isitagentready.com/.well-known/agent-skills/markdown-negotiation/SKILL.md
 */

export const ESTIMATED_ORIGINAL_HTML_TOKENS = 267425; // ~1,069 KB singlefile HTML bundle

/**
 * RFC 8288 & RFC 9727 Section 3 standard Link response header value for agent discovery.
 * Includes registered relation types: api-catalog, service-desc, service-doc, describedby.
 */
export const LINK_HEADER_VALUE =
  '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json", ' +
  '</.well-known/api-catalog>; rel="service-desc"; type="application/linkset+json", ' +
  '</llms.txt>; rel="service-doc"; type="text/plain", ' +
  '</index.md>; rel="describedby"; type="text/markdown"';

export function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4);
}


export const HOME_MARKDOWN = `---
title: Rymthos Dev — Premium Web & Mobile Development
description: Custom websites, mobile apps, e-commerce, and AI integrations. Built by Md. Billal Hossain. Secure, fast, and engineered to convert.
image: https://i.postimg.cc/7LmBHj90/Man-wearing-structured-coat-2K-202608122133-1.jpg
url: https://rymthos.dev/
---

# Rymthos Dev — We Build Software That Delivers

Rymthos Dev is an international digital production studio founded by **Md. Billal Hossain**. We build bespoke websites, full-stack backends, and mobile apps in Flutter, React Native, and Android Kotlin — engineered from scratch to convert.

We reject bloated templates, unneeded libraries, and generic AI-generated code. Every client system is handcrafted, security-hardened, and optimized for sub-second performance.

---

## Key Highlights & Performance Benchmarks

- **Sub-Second First Contentful Paint**: Real-world load times under 1.2 seconds with 95+ Google PageSpeed scores.
- **Strict Row-Level Security (RLS)**: PostgreSQL databases isolated at the engine level with zero public data exposure.
- **Offline-First Mobile Architecture**: 60fps applications with SQLite caching that open instantly without network lag.
- **Global & Local Checkout Rails**: Support for Stripe, PayPal, Apple Pay, Google Pay, plus Bangladeshi local payment rails (bKash, Nagad, Rocket) with zero third-party platform cuts.
- **100% Intellectual Property Ownership**: Full source code, deployment scripts, and database migrations transferred to the client upon completion.

---

## Core Services

### 1. Custom Web Applications & Brand Hubs
- **Starting Price**: $179 USD / ৳19,990 BDT
- **Timeline**: 7–14 days
- **Technology Stack**: React 19, Next.js, TypeScript, Tailwind CSS, Vite
- **Deliverables**: Sub-second page loads, responsive mobile-first UI, semantic SEO structure, and clean Git repository.

### 2. Headless E-Commerce & Storefronts
- **Starting Price**: $449 USD / ৳49,990 BDT
- **Timeline**: 10–14 days
- **Technology Stack**: Next.js, PostgreSQL, Stripe, Redis, Tailwind CSS
- **Deliverables**: Tokenized sub-second checkout, merchant sales dashboard, automated PDF invoicing, and real-time inventory synchronization.

### 3. Cloud Restaurant & Retail POS + Auto-Token Kit
- **Starting Price**: $499 USD / ৳54,990 BDT
- **Timeline**: 7–12 days
- **Technology Stack**: Next.js / PWA, WebSockets, Supabase Realtime, ESC/POS, WebBluetooth
- **Deliverables**: Mobile waiter web app, cashier counter POS, plug-and-play thermal printer bridge, and 5-minute self-setup guide.

### 4. Cross-Platform & Native Mobile Apps
- **Starting Price**: $349 USD / ৳39,990 BDT
- **Timeline**: 7–21 days
- **Technology Stack**: Flutter, React Native, Native Android Kotlin, Firebase, SQLite
- **Deliverables**: Production iOS & Android builds, offline-first local database caching, push notifications, and App Store / Google Play publishing assistance.

### 5. Autonomous AI Voice Agents & Phone Receptionists
- **Starting Price**: $599 USD / ৳69,990 BDT
- **Timeline**: 7–12 days
- **Technology Stack**: Twilio, Vapi, ElevenLabs, Node.js, FastAPI
- **Deliverables**: Low-latency phone answering (<600ms), verified pricing knowledge base, automated Google Calendar booking, and zero carrier markup.

### 6. Private Enterprise AI Knowledge Hub & Secure RAG
- **Starting Price**: $899 USD / ৳99,990 BDT
- **Timeline**: 10–14 days
- **Technology Stack**: Supabase pgvector, Next.js, Claude 3.5 Sonnet, LangChain, TypeScript
- **Deliverables**: Isolated vector search engine, streaming UI, exact PDF page citations, and strict Row-Level Security permissions.

### 7. Intelligent Document Processing (IDP) & OCR Pipelines
- **Starting Price**: $699 USD / ৳79,990 BDT
- **Timeline**: 7–12 days
- **Technology Stack**: Claude 3.5 Vision, Gemini 2.0 Flash, Python / Node.js, PostgreSQL, Docker
- **Deliverables**: Multi-page PDF/receipt extraction into validated JSON, admin verification review queue, and ERP/accounting sync.

### 8. Autonomous Agentic Workflows & CRM Orchestration
- **Starting Price**: $549 USD / ৳59,990 BDT
- **Timeline**: 7–10 days
- **Technology Stack**: n8n (Docker), Python, LangGraph, Telegram Bot API, PostgreSQL
- **Deliverables**: Self-hosted unmetered workflow automation, prospect domain enrichment, and interactive Telegram command dashboards.

### 9. Full-Stack SaaS & Scalable Backend Architectures
- **Starting Price**: $799 USD / ৳89,990 BDT
- **Timeline**: 10–18 days
- **Technology Stack**: Node.js, Express, PostgreSQL, Supabase, Redis, Docker
- **Deliverables**: Normalized relational database schema, Zod-validated APIs, PgBouncer connection pooling, and Docker deployment recipes.

### 10. Enterprise Security Hardening & Zero-Downtime Migration
- **Starting Price**: $399 USD / ৳44,990 BDT
- **Timeline**: 4–10 days
- **Technology Stack**: Next.js, PostgreSQL, Docker, Cloudflare WAF, Strix CLI
- **Deliverables**: Comprehensive penetration audit report, remediation of P0/P1 security flaws, zero-downtime database migration from legacy WordPress/PHP, and 100% SEO redirect preservation.

---

## Live System Diagnostics & Web Audit Engine

Rymthos Dev features a proprietary real-time website diagnostics terminal. It inspects any business website in real-time, uncovering:
- Core Web Vitals and load latency
- Mobile responsiveness and viewport clipping
- E-commerce checkout friction and broken carts
- SSL, security headers, and SSRF vulnerabilities
- Estimated monthly revenue lost due to conversion friction

---

## Transparent Flat-Rate Pricing Tiers

1. **Starter**: $179 USD / ৳19,990 BDT
   - High-trust personal brand site or landing page
   - Up to 5 custom pages, mobile-first design, contact form, SEO structure
   - Timeline: 7–10 days
2. **Business**: $449 USD / ৳49,990 BDT
   - Multi-page corporate site with lead generation engine
   - Content management, automated email/Telegram alerts, advanced SEO
   - Timeline: 14–18 days
3. **Scale / Full-Stack**: $999 USD / ৳109,990 BDT
   - Bespoke web application, SaaS platform, or mobile app
   - Relational database, role-based auth, payments, API integrations
   - Timeline: 21–30 days
4. **E-Commerce Engine**: $749 USD / ৳79,990 BDT
   - Full-featured storefront with automated courier dispatch and admin panel
   - Timeline: 14–21 days

---

## Selected Projects

- **100ToolCrate** (\`https://100toolcrate.com\`): A suite of 100+ client-side utility tools for developers and creators. Built for extreme privacy with zero tracking scripts and instant execution.
- **Salah Companion** (\`https://github.com/enoch77-max/Salah_Companion\`): Open-source mobile application built with Flutter. Provides offline prayer times, Qibla compass, and zero analytics tracking.
- **Commerce Engine**: High-velocity headless e-commerce storefront with sub-second tokenized checkout, real-time inventory locking, and multi-currency billing.
- **Pulse Analytics**: Enterprise real-time business intelligence dashboard with role-based access control, live telemetry, and sub-5ms caching.

---

## Founder & Contact Channels

- **Founder**: Md. Billal Hossain
- **Email**: \`rymthos.dev@gmail.com\`
- **Primary WhatsApp (Bangladesh)**: \`+880 1400 788 738\`
- **Direct Phone / WhatsApp (Saudi Arabia)**: \`+966 57 187 6846\`
- **Website**: \`https://rymthos.dev\`
- **Hours**: 24/7 International Client Support

\`\`\`json
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Rymthos Dev",
  "url": "https://rymthos.dev",
  "founder": {
    "@type": "Person",
    "name": "Md. Billal Hossain"
  },
  "description": "Custom websites, mobile apps, e-commerce and AI integrations — secure, fast, and built to convert.",
  "email": "rymthos.dev@gmail.com",
  "telephone": "+966571876846",
  "areaServed": "Worldwide",
  "knowsAbout": [
    "Full-Stack Web Development",
    "Backend & Database Architecture",
    "Mobile Apps (Flutter, React Native, Kotlin)",
    "E-Commerce Systems",
    "API Security & Hardening",
    "UI/UX Design",
    "Autonomous AI Agents"
  ],
  "priceRange": "$179 - $2500"
}
\`\`\`
`;

export const SERVICES_MARKDOWN = `---
title: Complete Services Catalog — Rymthos Dev
description: Comprehensive breakdown of engineering services, deliverables, starting prices, and add-on modules for web, mobile, AI, and backend architectures.
url: https://rymthos.dev/#/services
---

# Rymthos Dev — Complete Engineering Services Catalog

Below is the authoritative directory of all engineering services, deliverables, technology stacks, timelines, and modular add-ons offered by Rymthos Dev.

---

## 1. Web & SaaS Development

### Custom Web Apps & Brand Hubs (Code: SVC-01)
- **Tag**: WEB
- **Starting Price**: $179 USD / ৳19,990 BDT
- **Timeline**: 7–14 days
- **Tech Stack**: React 19, Next.js, TypeScript, Tailwind CSS, Vercel
- **Summary**: Hand-crafted web applications and high-conversion marketing engines. Built without template bloat, fully accessible, and scored 95+ on Google PageSpeed.
- **Core Deliverables**:
  - Sub-second first-contentful paint (<1.2s)
  - 100% semantic HTML & JSON-LD SEO schema
  - Fluid responsiveness across mobile, tablet, and desktop
  - Clean Git repository with complete ownership
- **Available Add-Ons**:
  - AI Dynamic Localization & Multi-Language Engine ($129 USD / ৳14,000 BDT)
  - Headless CMS & Visual Editor Setup ($149 USD / ৳16,000 BDT)
  - Advanced Technical SEO & Rich Snippets ($99 USD / ৳11,000 BDT)
  - Instant Telegram & WhatsApp Lead Dispatcher ($79 USD / ৳8,500 BDT)
  - Interactive 3D & 60fps Micro-Animation Suite ($149 USD / ৳16,000 BDT)

---

## 2. E-Commerce & Retail POS

### Headless E-Commerce & Storefronts (Code: SVC-02)
- **Tag**: SHOP
- **Starting Price**: $449 USD / ৳49,990 BDT
- **Timeline**: 10–14 days
- **Tech Stack**: Next.js, Stripe, PostgreSQL, Tailwind CSS, Redis
- **Summary**: High-velocity commerce engines combining Next.js with PostgreSQL and Stripe. Supports cards, Apple Pay, Google Pay, PayPal, plus Bangladeshi rails (bKash & Nagad) with zero platform fee cuts.
- **Core Deliverables**:
  - Sub-second tokenized checkout with zero cart dropoff
  - Role-based merchant admin panel for stock & sales
  - Automated PDF invoice generation and tax calculation
  - Real-time inventory decrementing with race-condition locks
- **Available Add-Ons**:
  - AI Smart Catalog & Product Copywriter ($99 USD / ৳11,000 BDT)
  - WhatsApp & SMS Automated Tracking Alerts ($79 USD / ৳8,500 BDT)
  - Courier Automated API Dispatch Engine ($89 USD / ৳9,500 BDT)
  - Smart Abandoned Cart Recovery via Email + WhatsApp ($119 USD / ৳13,000 BDT)
  - Multi-Currency Geo-Pricing & Local Gateway Router ($129 USD / ৳14,000 BDT)

### Cloud Restaurant & Retail POS + Auto-Token Kit (Code: SVC-03)
- **Tag**: TURNKEY POS
- **Starting Price**: $499 USD / ৳54,990 BDT
- **Timeline**: 7–12 days
- **Tech Stack**: Next.js / PWA, WebSockets, Supabase Realtime, ESC/POS, WebBluetooth
- **Summary**: 100% cloud-based restaurant suite that eliminates expensive legacy POS boxes. Waiters order table-side on any phone; tickets automatically cut on standard thermal printers.
- **Core Deliverables**:
  - Hosted Waiter Mobile Web App (runs on any phone, zero App Store friction)
  - Cashier Counter Web POS with fast split-bill & receipt options
  - Plug-and-play ESC/POS network & Bluetooth print bridge software
  - Curated hardware compatibility links (standard $45 printer)
  - Illustrated 5-minute client self-setup guide & video tutorial
- **Available Add-Ons**:
  - Wireless Kitchen Display System (KDS) Screen Mode ($129 USD / ৳14,000 BDT)
  - Contactless QR Table Ordering & Digital Menu ($149 USD / ৳16,000 BDT)
  - Zero-Config Cloud Thermal Print Bridge Software ($99 USD / ৳11,000 BDT)
  - Live Recipe & Raw Ingredient Depletion Tracker ($139 USD / ৳15,000 BDT)
  - Offline-First Resilience Sync Engine ($159 USD / ৳17,500 BDT)

---

## 3. Mobile Applications

### Cross-Platform & Native Mobile Apps (Code: SVC-04)
- **Tag**: APP
- **Starting Price**: $349 USD / ৳39,990 BDT
- **Timeline**: 7–21 days
- **Tech Stack**: Flutter, React Native, Kotlin, Firebase, SQLite
- **Summary**: High-ergonomics mobile applications built for retention. Engineered to Apple Human Interface Guidelines and Google Material 3 standards with thumb-zone navigation and sub-100ms micro-interactions.
- **Core Deliverables**:
  - Production-ready iOS and/or Android builds
  - Full offline-first database caching with SQLite
  - Push notification infrastructure & deep linking
  - Complete App Store & Google Play submission assistance
- **Available Add-Ons**:
  - Offline-First Local SQLite/Isar Cache Engine ($119 USD / ৳13,000 BDT)
  - Push Notification Campaign & Deep-Link Hub ($89 USD / ৳9,500 BDT)
  - Hardware Biometric Auth & Keychain Security ($79 USD / ৳8,500 BDT)
  - App Store & Google Play Expedited Publishing ($129 USD / ৳14,000 BDT)
  - In-App Purchases & Recurring Subscriptions ($149 USD / ৳16,000 BDT)

---

## 4. AI & Autonomous Systems

### Autonomous AI Voice Agents & Phone Receptionists (Code: SVC-05)
- **Starting Price**: $599 USD / ৳69,990 BDT
- **Timeline**: 7–12 days
- **Tech Stack**: Twilio, Vapi, ElevenLabs, Node.js, FastAPI
- **Summary**: Low-latency conversational voice agents that answer your business phone line, handle inquiries, negotiate booking slots, and collect customer details with human-grade clarity.

### Private Enterprise AI Knowledge Hub & Secure RAG (Code: SVC-06)
- **Starting Price**: $899 USD / ৳99,990 BDT
- **Timeline**: 10–14 days
- **Tech Stack**: Supabase pgvector, Next.js, Claude 3.5 Sonnet, LangChain, TypeScript
- **Summary**: Private internal company brain ingesting SOPs, manuals, and contracts with strict PostgreSQL Row-Level Security. Answers feature exact PDF page citation links.

### Intelligent Document Processing (IDP) & OCR Pipelines (Code: SVC-07)
- **Starting Price**: $699 USD / ৳79,990 BDT
- **Timeline**: 7–12 days
- **Tech Stack**: Claude 3.5 Vision, Gemini 2.0 Flash, Python / Node.js, PostgreSQL, Docker
- **Summary**: Multimodal vision AI extracting 100% structured JSON from messy invoices, receipts, and handwritten forms directly into database records.

### Autonomous Agentic Workflows & CRM Orchestration (Code: SVC-08)
- **Starting Price**: $549 USD / ৳59,990 BDT
- **Timeline**: 7–10 days
- **Tech Stack**: n8n (Docker), Python, LangGraph, Telegram Bot API, PostgreSQL
- **Summary**: Self-hosted unmetered automation linking web forms, WhatsApp, CRMs, and email with autonomous domain research and proposal drafting.

---

## 5. Backend & Cloud Infrastructure

### Full-Stack SaaS & Scalable Backend Architectures (Code: SVC-09)
- **Starting Price**: $799 USD / ৳89,990 BDT
- **Timeline**: 10–18 days
- **Tech Stack**: Node.js, Express, PostgreSQL, Supabase, Redis, Docker
- **Summary**: Concurrency-engineered backend infrastructure with relational database schemas, database constraints, Redis caching, and PgBouncer connection pooling.

---

## 6. Security & Audits

### Enterprise Security Hardening & Zero-Downtime Migration (Code: SVC-10)
- **Starting Price**: $399 USD / ৳44,990 BDT
- **Timeline**: 4–10 days
- **Tech Stack**: Next.js, PostgreSQL, Docker, Cloudflare WAF, Strix CLI
- **Summary**: Local adversarial static application security testing (SAST), exposed secret purging, SQLi/XSS patching, and seamless migration from legacy WordPress/PHP to modern Next.js.

---

## How to Engage

- **Inquiries**: \`rymthos.dev@gmail.com\`
- **WhatsApp**: \`+880 1400 788 738\` or \`+966 57 187 6846\`
- **Website**: \`https://rymthos.dev/#contact\`
`;

export const LLMS_TXT = `# Rymthos Dev
> Bespoke web applications, full-stack backends, and mobile apps in Flutter, React Native, and Android Kotlin. Engineered from scratch to convert.

Founded by Md. Billal Hossain. Zero bloated templates, zero generic AI-slop, and production-grade security with strict PostgreSQL Row-Level Security.

## Documentation & Machine-Readable Resources

- [Home Page Overview](https://rymthos.dev/index.md): Complete summary of Rymthos Dev positioning, services, transparent flat-rate pricing, guarantees, and contact channels.
- [Services Catalog](https://rymthos.dev/services.md): Full breakdown of all 10 engineering services, starting prices in USD and BDT, tech stacks, deliverables, and available add-ons.
- [Full Context Document](https://rymthos.dev/llms-full.txt): Comprehensive consolidated text documentation for LLMs requiring total site context.

## Core Capabilities

- **Custom Web & SaaS**: React 19, Next.js, TypeScript, Tailwind CSS, Vite (<1.2s FCP, 95+ PageSpeed)
- **Mobile Apps**: Flutter, React Native, Kotlin (60fps, offline-first SQLite cache, App Store & Google Play publishing)
- **Headless E-Commerce**: Next.js, Stripe, bKash, Nagad, courier API integration, tokenized checkout
- **Cloud Restaurant POS**: Turnkey waiter web app, thermal ESC/POS wireless printing, 5-min self setup
- **Backend & Cloud**: Supabase PostgreSQL, strict Row-Level Security, PgBouncer pooling, Redis caching
- **AI Systems & Agents**: Voice AI receptionists, private RAG knowledge hubs with page citations, multimodal vision document OCR, and self-hosted n8n workflows
- **Security & Audits**: 100% local adversarial red-team audits (Strix CLI), secret leak patching, legacy WordPress rescue

## Pricing Overview

- **Starter Plan**: $179 USD / ৳19,990 BDT (Portfolio / Landing Page, 7-10 days)
- **Business Plan**: $449 USD / ৳49,990 BDT (Company site, CMS, SEO, leads integration, 14-18 days)
- **Scale Plan**: $999 USD / ৳109,990 BDT (Full-Stack Web App, SaaS, or Mobile App, 21-30 days)
- **E-Commerce Engine**: $749 USD / ৳79,990 BDT (Full online store with payment rails & admin panel)

## Contact Information

- **Founder**: Md. Billal Hossain
- **Email**: rymthos.dev@gmail.com
- **Primary WhatsApp (Bangladesh)**: +880 1400 788 738
- **Phone / WhatsApp (Direct Call / Saudi Arabia)**: +966 57 187 6846
- **Website**: https://rymthos.dev
`;

export const LLMS_FULL_TXT = `# Rymthos Dev — Complete LLM Context Document
=============================================

Website: https://rymthos.dev
Founder: Md. Billal Hossain
Primary Contact: rymthos.dev@gmail.com | WhatsApp: +880 1400 788 738 / +966 57 187 6846

---

${HOME_MARKDOWN}

---

${SERVICES_MARKDOWN}
`;

export function getMarkdownRepresentation(path: string): {
  markdown: string;
  tokens: number;
} {
  const cleanPath = path.toLowerCase().split('?')[0].replace(/\/$/, '') || '/';

  if (cleanPath === '/services' || cleanPath === '/services.md') {
    const md = SERVICES_MARKDOWN.trim();
    return { markdown: md, tokens: estimateTokens(md) };
  }

  if (cleanPath === '/llms.txt') {
    const md = LLMS_TXT.trim();
    return { markdown: md, tokens: estimateTokens(md) };
  }

  if (cleanPath === '/llms-full.txt') {
    const md = LLMS_FULL_TXT.trim();
    return { markdown: md, tokens: estimateTokens(md) };
  }

  // Default to home page markdown
  const md = HOME_MARKDOWN.trim();
  return { markdown: md, tokens: estimateTokens(md) };
}
