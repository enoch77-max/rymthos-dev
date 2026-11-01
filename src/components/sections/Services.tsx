import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ArrowRight, Check, Plus } from 'lucide-react';
import BrandIcon from '../ui/BrandIcon';
import type { Currency } from '../../types';

const services = [
  {
    num: '01',
    title: 'Native Android Apps',
    tag: 'ANDROID',
    desc: 'Pure Kotlin and modern Jetpack Compose. No clunky web wrappers or mysterious battery drain. We build apps that feel instant, work offline with Room database, and sail through Google Play’s review hurdles without a hitch.',
    stack: ['Kotlin', 'Jetpack Compose', 'Room DB', 'Coroutines'],
    points: ['Silky 60fps native UI', 'Offline Room database', 'Google Play compliance'],
  },
  {
    num: '02',
    title: 'Cross-Platform Mobile',
    tag: 'FLUTTER',
    desc: 'One codebase for both iOS and Android that actually looks and feels like a real native app. Powered by Flutter and Dart, with offline SQLite caching, snappy animations, and turnkey store publishing.',
    stack: ['Flutter', 'Dart', 'Riverpod', 'SQLite'],
    points: [
      'iOS & Android in one codebase',
      'Instant startup under 100ms',
      'App Store & Play Store ready',
    ],
  },
  {
    num: '03',
    title: 'Custom Websites & SaaS',
    tag: 'WEB',
    desc: 'Hand-coded web applications, marketing hubs, and SaaS MVPs. Built with React 19 and Next.js for sub-second speeds. We strip out template bloat so every single page is designed to turn visitors into paying clients.',
    stack: ['React 19', 'Next.js', 'TypeScript', 'Tailwind'],
    points: ['Sub-1.2s page loads', 'Clean SEO architecture', 'Full source code ownership'],
  },
  {
    num: '04',
    title: 'Full-Stack & Cloud Architecture',
    tag: 'BACKEND',
    desc: 'Solid, resilient backends that don’t fall over when traffic spikes. PostgreSQL databases locked down with Row-Level Security (RLS), Supabase Edge Functions, and clean APIs where secrets never leak to the browser.',
    stack: ['PostgreSQL', 'Supabase', 'Node.js', 'FastAPI'],
    points: ['Row-Level Security (RLS)', 'Zero client secret leaks', 'Fast REST & GraphQL APIs'],
  },
  {
    num: '05',
    title: 'E-Commerce & Retail POS',
    tag: 'COMMERCE',
    desc: 'High-speed checkouts that don’t lose customers at the payment step. We hook up global rails like Stripe and PayPal alongside local gateways like bKash and Nagad, complete with turnkey cloud thermal printing for physical stores.',
    stack: ['Next.js', 'Stripe', 'bKash/Nagad', 'ESC/POS'],
    points: [
      'Zero platform revenue cuts',
      'Turnkey thermal printing',
      'Automated stock management',
    ],
  },
  {
    num: '06',
    title: 'Autonomous AI Systems',
    tag: 'AI',
    desc: 'Practical AI that actually saves you time and closes deals. Smart voice receptionists for your phone line, private document search (RAG) that cites exact pages, and automated lead triage bots on Telegram and WhatsApp.',
    stack: ['Python', 'FastAPI', 'pgvector', 'Twilio'],
    points: [
      'Phone & chat voice receptionists',
      'Zero-hallucination document search',
      'Instant lead alerts in <600ms',
    ],
  },
  {
    num: '07',
    title: 'Codebase Rescue & Modernization',
    tag: 'RESCUE',
    desc: 'Stuck with messy code from a previous freelancer or a bloated template that keeps crashing? We jump in, audit the architecture honestly, strip out the slow plugins, and fix the core issues without breaking your live users.',
    stack: ['TypeScript', 'Kotlin', 'PostgreSQL', 'Docker'],
    points: ['Honest diagnostic audit', 'Zero-downtime fixes', 'Performance bloat purged'],
  },
  {
    num: '08',
    title: 'AI Integration',
    tag: 'AI',
    desc: 'Chatbots, copilots, and AI-powered SaaS. LLM features wired into your product with your data, your brand voice, and proper guardrails. Not a gimmick bolted on, a capability that works.',
    stack: ['OpenAI', 'Claude', 'Gemini', 'LangChain'],
    points: ['Trained on your data', 'Privacy & guardrails', 'Usage-cost control'],
  },
];

/* the detail shown for the active service — sticky on desktop, inline on mobile */
function Detail({ s, currency = 'USD' }: { s: (typeof services)[0]; currency?: 'USD' | 'BDT' }) {
  const stack =
    s.num === '05'
      ? currency === 'BDT'
        ? ['Next.js', 'bKash', 'PostgreSQL', 'Shopify']
        : ['Next.js', 'Stripe', 'PostgreSQL', 'Shopify']
      : s.stack;

  const points =
    s.num === '05'
      ? currency === 'BDT'
        ? ['bKash, Nagad & Cards', 'Admin dashboard', 'Conversion-tested flows']
        : ['Stripe & PayPal', 'Admin dashboard', 'Conversion-tested flows']
      : s.points;

  return (
    <div>
      <p className="mb-5 text-sm leading-relaxed text-mut">{s.desc}</p>
      <div className="t-label mb-3 text-mut-2">Stack</div>
      <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2.5">
        {stack.map((name) => (
          <span key={name} className="flex items-center gap-2">
            <BrandIcon name={name} size={20} />
            <span className="text-[11px] font-semibold text-ink">{name}</span>
          </span>
        ))}
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        {points.map((p) => (
          <span key={p} className="flex items-center gap-1.5 text-xs font-medium text-mut">
            <Check className="h-3.5 w-3.5 text-verm" /> {p}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Services({
  currency = 'USD',
  onOpenAllServices,
}: {
  currency?: Currency;
  onOpenAllServices?: () => void;
}) {
  const [active, setActive] = useState(0);
  const cur = services[Math.max(active, 0)];

  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Sticky rail: heading + live detail */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div>
                <div className="mb-5 flex items-center gap-3">
            <span className="t-serif text-2xl leading-none text-verm/40">01</span>
            <span className="eyebrow">SERVICES</span>
          </div>
                <h2 className="t-display mb-5 text-5xl text-ink lg:text-7xl">
                  Built to
                  <br />
                  <span className="t-accent-serif text-verm">convert.</span>
                </h2>
                <p className="mb-6 max-w-md leading-relaxed text-mut">
                  Eight core disciplines, one standard: software that pays for itself. Pick a
                  capability to see what's under the hood, or explore our dedicated modular catalog.
                </p>

                <div className="mb-8">
                  <a
                    href="/services"
                    onClick={(e) => {
                      if (onOpenAllServices) {
                        e.preventDefault();
                        onOpenAllServices();
                      }
                    }}
                    className="group inline-flex items-center gap-2 bg-ink px-4 py-2.5 text-xs font-bold text-paper transition-colors hover:bg-verm"
                  >
                    <span>Explore Dedicated Services &amp; Add-Ons Showcase</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>

                {/* desktop live detail */}
                <div className="hard-shadow-sm hidden border-2 border-ink bg-card p-6 lg:block">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="t-mono text-[11px] text-mut">CURRENT FOCUS</span>
                    <span className="t-label border border-line px-2 py-0.5 text-mut-2">
                      {cur.tag}
                    </span>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={Math.max(active, 0)}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                    >
                      <h3 className="t-display mb-4 text-3xl text-ink">
                        {cur.title}
                        <span className="animate-blink text-verm">_</span>
                      </h3>
                      <Detail s={cur} currency={currency} />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          {/* Index rows — hover on desktop, tap to expand on mobile */}
          <div className="space-y-2.5 lg:col-span-7">
            {services.map((s, i) => {
              const on = active === i;
              return (
                <div key={s.num}>
                  <button
                    onMouseEnter={() => setActive(i)}
                    onClick={() => setActive(on && window.innerWidth < 1024 ? -1 : i)}
                    aria-expanded={on}
                    className={`relative w-full overflow-hidden border text-left transition-all duration-300 active:scale-[0.995] ${
                      on
                        ? 'elev-2 border-ink/20 bg-card'
                        : 'border-line-soft bg-transparent hover:border-ink/20 hover:bg-card/60'
                    }`}
                  >
                    {/* active rail: a vermilion rule that grows from the top */}
                    <span
                      aria-hidden
                      className={`absolute top-0 left-0 w-[3px] origin-top bg-verm transition-transform duration-300 ${
                        on ? 'h-full scale-y-100' : 'h-full scale-y-0'
                      }`}
                    />
                    <div className="flex items-center gap-4 px-5 py-4 lg:py-5">
                      <span
                        className={`t-mono text-xs transition-colors duration-300 ${on ? 'text-verm' : 'text-mut-2'}`}
                      >
                        /{s.num}
                      </span>
                      <span
                        className={`t-display flex-1 text-xl tracking-tight transition-colors duration-300 lg:text-3xl ${on ? 'text-ink' : 'text-mut'}`}
                      >
                        {s.title}
                      </span>
                      <span className="t-label hidden border border-line px-2 py-0.5 text-mut-2 sm:block">
                        {s.tag}
                      </span>
                      <Plus
                        className={`h-4 w-4 shrink-0 transition-transform duration-300 lg:hidden ${on ? 'rotate-45 text-verm' : 'text-mut-2'}`}
                      />
                      <ArrowRight
                        className={`hidden h-4 w-4 shrink-0 transition-all duration-300 lg:block ${on ? 'translate-x-0 text-verm' : '-translate-x-1 text-mut-2 opacity-0'}`}
                      />
                    </div>

                    {/* mobile inline detail */}
                    <div
                      className={`grid transition-all duration-500 lg:hidden ${on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-line px-5 pt-4 pb-5">
                          <Detail s={s} currency={currency} />
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}

            <a
              href="/services"
              onClick={(e) => {
                if (onOpenAllServices) {
                  e.preventDefault();
                  onOpenAllServices();
                }
              }}
              className="group shadow-layered mt-4 flex w-full items-center justify-between border-2 border-ink bg-card p-5 text-left transition-all hover:bg-ink hover:text-paper"
            >
              <div>
                <span className="t-label mb-1 block text-verm">
                  FULL DIRECTORY · 10 DISCIPLINES &amp; ADD-ONS
                </span>
                <span className="t-display block text-xl text-ink transition-colors group-hover:text-paper lg:text-2xl">
                  View All Services &amp; Modular Add-Ons
                </span>
                <span className="text-xs text-mut transition-colors group-hover:text-paper/70">
                  Filter by category, toggle strictly related add-ons, and configure custom specs
                </span>
              </div>
              <span className="ml-4 flex h-11 w-11 shrink-0 items-center justify-center bg-ink text-paper transition-colors group-hover:bg-verm">
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>

            <a
              href="#pricing"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#pricing')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group mt-3 flex items-center justify-between border-2 border-dashed border-line-2 p-5 transition-all hover:border-ink hover:bg-card"
            >
              <span className="t-display text-xl text-ink lg:text-2xl">
                See transparent pricing
              </span>
              <span className="flex h-11 w-11 items-center justify-center bg-ink text-paper transition-colors group-hover:bg-verm">
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
