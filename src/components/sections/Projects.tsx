import { useState } from 'react';
import {
  ExternalLink,
  Code2,
  Globe,
  ChevronDown,
  Target,
  Wrench,
  TrendingUp,
  Search,
  Sun,
  Menu,
  Minimize2,
  Braces,
  Terminal,
  Layers,
} from 'lucide-react';
import BrandIcon from '../ui/BrandIcon';
import salahCompanionPreview from '../../assets/salah-companion-preview.webp';

/* Faithful replica of 100toolcrate.com (the live site blocks iframe embedding) */
function ToolCratePreview() {
  const pills = [
    { n: 'All Tools', c: 'bg-cyan-400 text-[#062a33] shadow-[0_0_12px_rgba(34,211,238,0.55)]' },
    { n: 'Image Tools', c: 'border border-purple-400/40 text-purple-300' },
    { n: 'Dev Tools', c: 'border border-teal-400/40 text-teal-300' },
    { n: 'PDF Utilities', c: 'border border-rose-400/40 text-rose-300' },
    { n: 'Text Tools', c: 'border border-yellow-400/40 text-yellow-300' },
    { n: 'SEO Tools', c: 'border border-green-400/40 text-green-300' },
    { n: 'QR Tools', c: 'border border-indigo-400/40 text-indigo-300' },
    { n: 'Calculators', c: 'border border-amber-400/40 text-amber-300' },
  ];
  return (
    <div
      className="absolute inset-0 overflow-hidden bg-[#0b0e15] text-white"
      style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}
    >
      {/* header */}
      <div className="flex h-8 items-center justify-between border-b border-white/6 px-4">
        <span className="text-[11px] font-bold tracking-tight">100ToolCrate</span>
        <div className="hidden items-center gap-3 text-[7px] text-white/50 sm:flex">
          <span className="font-semibold text-white">Home</span>
          <span className="flex items-center gap-0.5 text-white/80">
            Categories <ChevronDown className="h-2 w-2" />
          </span>
          <span>Blog</span>
          <span>About</span>
          <span>Contact</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="flex h-5 w-5 items-center justify-center rounded-md border border-white/15">
            <Sun className="h-2.5 w-2.5 text-white/70" />
          </span>
          <span className="flex h-5 w-5 items-center justify-center rounded-md border border-white/15">
            <Menu className="h-2.5 w-2.5 text-white/70" />
          </span>
        </div>
      </div>

      {/* hero */}
      <div className="px-6 pt-4 text-center">
        <div className="bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-[21px] leading-[1.08] font-extrabold tracking-tight text-transparent">
          The Utility Crate for Modern Creators
        </div>
        <p className="mx-auto mt-1.5 max-w-[340px] text-[7px] leading-snug text-white/45">
          100+ free online tools for developers, designers, and students. No bloat, no ads, just
          precision engineering.
        </p>

        {/* search */}
        <div className="mx-auto mt-3 flex h-8 max-w-[360px] items-center rounded-full border border-white/10 bg-[#141926] pr-1 pl-4">
          <span className="flex-1 text-left text-[7px] text-white/60">
            Search for a tool... (e.g., 'JSON Format', 'Compress JPG')
          </span>
          <span className="pulse-dot flex h-6 w-6 items-center justify-center rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.6)]">
            <Search className="h-3 w-3 text-[#062a33]" strokeWidth={3} />
          </span>
        </div>

        {/* category pills */}
        <div className="mt-3 flex flex-wrap justify-center gap-1.5">
          {pills.map((p) => (
            <span key={p.n} className={`rounded-full px-2 py-1 text-[6.5px] font-bold ${p.c}`}>
              {p.n}
            </span>
          ))}
        </div>
      </div>

      {/* modules */}
      <div className="mt-3 px-4">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-[10px] font-bold">Most Used Modules</span>
          <span className="text-[7px] text-white/60">View All →</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-white/8 bg-[#11151f] p-2.5">
            <div className="mb-1.5 flex items-start justify-between">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-purple-500/20">
                <Minimize2 className="h-3 w-3 text-purple-400" />
              </span>
              <span className="rounded-full bg-purple-500/15 px-1.5 py-0.5 text-[5.5px] font-bold tracking-wider text-purple-300">
                IMAGE
              </span>
            </div>
            <div className="text-[8.5px] font-bold">Image Compressor</div>
            <div className="mt-0.5 text-[6px] leading-snug text-white/60">
              Lossless & lossy compression for PNG, JPEG, and WebP.
            </div>
          </div>
          <div className="rounded-lg border border-white/8 bg-[#11151f] p-2.5">
            <div className="mb-1.5 flex items-start justify-between">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-teal-500/20">
                <Braces className="h-3 w-3 text-teal-400" />
              </span>
              <span className="rounded-full bg-teal-500/15 px-1.5 py-0.5 text-[5.5px] font-bold tracking-wider text-teal-300">
                DEVELOPER
              </span>
            </div>
            <div className="text-[8.5px] font-bold">JSON Formatter</div>
            <div className="mt-0.5 text-[6px] leading-snug text-white/60">
              Validate, format, and beautify your JSON data instantly.
            </div>
          </div>
        </div>
      </div>

      <div className="t-label absolute right-2 bottom-1.5 bg-white px-1.5 py-0.5 tracking-widest text-black">
        LIVE
      </div>
    </div>
  );
}

function SalahCompanionPreview() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#131314] select-none">
      <img
        src={salahCompanionPreview}
        alt="Salah Companion Early Access on Google Play"
        width={800}
        height={823}
        className="h-full w-full object-contain"
        loading="lazy"
        decoding="async"
        onError={(e) => {
          const t = e.currentTarget;
          if (t.src !== '/salah-companion-preview.png') {
            t.src = '/salah-companion-preview.png';
          }
        }}
      />
    </div>
  );
}

function FullStackArchitecturePreview() {
  return (
    <div className="flex h-[210px] flex-col justify-between overflow-hidden bg-[#0c1017] p-4 font-mono text-xs text-white select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="font-sans text-xs font-bold tracking-tight text-white">
            Full-Stack Database &amp; API Engine
          </span>
          <span className="rounded border border-emerald-500/30 bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[9px] text-emerald-300">
            MCP SETUP
          </span>
        </div>
        <span className="font-sans text-[10px] text-white/50">PostgreSQL · Supabase · Node</span>
      </div>

      <div className="my-auto space-y-1 overflow-hidden rounded border border-white/10 bg-black/50 p-2.5 font-mono text-[10px] leading-relaxed text-emerald-300/90">
        <div className="text-white/60">// Zero leaked keys · 100% Row-Level Security</div>
        <div>
          <span className="text-purple-400">ALTER TABLE</span> public.orders{' '}
          <span className="text-purple-400">ENABLE ROW LEVEL SECURITY</span>;
        </div>
        <div>
          <span className="text-purple-400">CREATE POLICY</span> &quot;owner_isolation&quot;{' '}
          <span className="text-purple-400">ON</span> orders
        </div>
        <div className="pl-3 text-cyan-300">
          <span className="text-purple-400">FOR ALL USING</span> (auth.uid() = customer_id);
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[9px] text-white/60">
        <span className="flex items-center gap-1 text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Zero Leaked Secrets · Strict RLS
        </span>
        <span className="text-white/60">Zod-Validated Server Actions</span>
      </div>
    </div>
  );
}

function MobileArchitecturePreview() {
  return (
    <div className="flex h-[210px] flex-col justify-between overflow-hidden bg-[#070e17] p-4 font-sans text-white select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
          <span className="text-xs font-bold tracking-tight text-white">
            Multi-Platform Mobile Pipeline
          </span>
          <span className="rounded border border-cyan-500/30 bg-cyan-500/20 px-1.5 py-0.5 font-mono text-[9px] text-cyan-300">
            FLUTTER · RN · KOTLIN
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400/80">60 FPS Hardware Accelerated</span>
      </div>

      <div className="my-auto grid grid-cols-3 gap-2 font-mono">
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-center">
          <div className="text-[8px] font-bold text-cyan-400 uppercase">Flutter</div>
          <div className="mt-1 text-[11px] font-bold text-white">Cross-Platform</div>
          <div className="mt-0.5 text-[8px] text-white/50">iOS + Android</div>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-center">
          <div className="text-[8px] font-bold text-purple-400 uppercase">React Native</div>
          <div className="mt-1 text-[11px] font-bold text-white">Unified TS</div>
          <div className="mt-0.5 text-[8px] text-white/50">Expo / Bare CLI</div>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-center">
          <div className="text-[8px] font-bold text-lime uppercase">Kotlin</div>
          <div className="mt-1 text-[11px] font-bold text-white">Android Native</div>
          <div className="mt-0.5 text-[8px] text-white/50">Pure Jetpack</div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[9px] text-white/50">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span className="text-white/70">Offline SQLite · Push · Biometrics</span>
        </div>
        <span className="text-lime">Store Submission Ready</span>
      </div>
    </div>
  );
}

const projects = [
  {
    num: '01',
    title: '100ToolCrate',
    year: '2024',
    type: 'Tooling Platform',
    status: 'Live' as const,
    span: 'lg:col-span-7',
    desc: '100+ browser tools like converters, generators, and calculators, all built for speed, search, and zero friction. Hand-built client-side architecture with zero bloated dependencies.',
    stack: ['React', 'TypeScript', 'Tailwind'],
    url: 'https://100toolcrate.com',
    repo: false,
    accent: 'bg-verm',
    live: true,
    mobile: false,
    cs: {
      problem: 'Tool sites are usually slow, ad-riddled, and filled with tracking scripts.',
      solution:
        'One fast, custom-engineered codebase with 100+ utilities, instant client-side execution, and zero clutter.',
      result: 'Sub-second loads, strong organic search footprint, tools people bookmark.',
    },
  },
  {
    num: '02',
    title: 'Salah Companion',
    year: '2024',
    type: 'Mobile App',
    status: 'Open Source' as const,
    span: 'lg:col-span-5',
    desc: 'Prayer times, Qibla, Quran reader, and dhikr counter in one clean Flutter app. No backend, no trackers, zero data collection. Every line of code is open source and auditable.',
    stack: ['Flutter'],
    url: 'https://github.com/enoch77-max/Salah_Companion',
    repo: true,
    accent: 'bg-cobalt',
    mobile: true,
    live: false,
    cs: {
      problem:
        'Most mobile utility apps track users, collect location history, and force intrusive ads.',
      solution:
        'A private, 100% offline Flutter app with zero backend and zero external data transmission.',
      result: 'Auditable codebase, 60fps fluid UI, and total user privacy by architecture.',
    },
  },
  {
    num: '03',
    title: 'Full-Stack & DB Setup',
    year: '2026',
    type: 'Backend & Database Systems',
    status: 'Production Core' as const,
    span: 'lg:col-span-6',
    desc: 'Bespoke backend and database setups using Model Context Protocol (MCP) server tooling. Strict Row-Level Security (RLS), custom REST & GraphQL APIs, and bulletproof payment webhooks with zero client secret exposure.',
    stack: ['PostgreSQL', 'Node.js', 'Express', 'GraphQL'],
    url: null,
    repo: false,
    accent: 'bg-lime',
    live: false,
    mobile: false,
    cs: {
      problem:
        'Cheap developers leave databases unprotected, hardcode API secrets in client bundles, and crash under concurrent traffic.',
      solution:
        '100% Row-Level Security on every table, Zod-validated server inputs, automated migrations via MCP, and transactional payment integrity.',
      result:
        'Bank-grade data isolation, zero client key leaks, and seamless scalability without rewriting your backend.',
    },
  },
  {
    num: '04',
    title: 'Native & Hybrid Mobile',
    year: '2026',
    type: 'Mobile Engineering',
    status: 'Core Discipline' as const,
    span: 'lg:col-span-6',
    desc: 'Production-ready mobile applications built with Flutter, React Native, and Android Native (Kotlin). Native 60fps performance, offline-first local storage, background push notifications, and end-to-end store publishing.',
    stack: ['Flutter', 'React Native', 'Kotlin'],
    url: null,
    repo: false,
    accent: 'bg-ink',
    live: false,
    mobile: true,
    cs: {
      problem:
        'Sluggish hybrid webview wrappers that feel clunky, lag on Android, and get rejected by Apple and Google store reviewers.',
      solution:
        'Native-compiled UI in Flutter, React Native, or Native Kotlin with platform-specific touch ergonomics and offline persistence.',
      result: 'Buttery 60fps feel, instant store compliance, and reliable push/offline workflows.',
    },
  },
];

const statusStyle: Record<string, string> = {
  Live: 'bg-emerald-500/10 text-emerald-800 border-emerald-500/40',
  'Open Source': 'bg-cobalt/10 text-cobalt border-cobalt/40',
  'Production Core': 'bg-lime/20 text-ink border-lime font-bold',
  'Core Discipline': 'bg-cobalt/10 text-cobalt border-cobalt/40',
};

export default function Projects() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="projects" className="relative w-full max-w-full overflow-hidden py-28 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-5 flex items-center gap-3">
            <span className="t-serif text-2xl leading-none text-verm/40">05</span>
            <span className="eyebrow">SELECTED WORK</span>
          </div>
            <h2 className="t-display text-4xl text-ink sm:text-6xl lg:text-8xl">
              Proof,
              <br />
              <span className="t-accent-serif">not promises.</span>
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed text-mut">
            Live products and active builds, each one custom-architected, security-audited, and
            measured against how real people actually use it. Tap any card for the story behind it.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {projects.map((p, i) => {
            const isOpen = open === i;
            return (
              <div
                key={p.num}
                className={`relative col-span-1 lg:col-span-6 ${p.span} hover-raise flex cursor-pointer flex-col justify-between border-2 border-ink bg-card p-7 lg:p-9`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <div className="mb-8 flex items-start justify-between">
                  <span
                    className={`h-12 w-12 ${p.accent} ${p.accent === 'bg-ink' ? 'text-paper' : p.accent === 'bg-lime' ? 'text-ink' : 'text-paper'} t-display flex items-center justify-center text-lg`}
                  >
                    {p.num}
                  </span>
                  <span
                    className={`t-label flex items-center gap-1.5 border px-2.5 py-1 ${statusStyle[p.status]}`}
                  >
                    {p.status === 'Live' && <Globe className="h-3 w-3" />}
                    {p.status === 'Open Source' && <Code2 className="h-3 w-3" />}
                    {p.status === 'Production Core' && <Terminal className="h-3 w-3" />}
                    {p.status === 'Core Discipline' && <Layers className="h-3 w-3" />}
                    {p.status}
                  </span>
                </div>

                {/* abstract product window */}
                <div className="mb-7 overflow-hidden border-2 border-ink bg-card">
                  <div className="flex items-center gap-1.5 border-b-2 border-ink bg-paper-2 px-3 py-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-verm" />
                    <span className="h-2.5 w-2.5 rounded-full bg-lime" />
                    <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                    <span className="t-mono ml-2 truncate text-[10px] text-mut">
                      {p.repo
                        ? 'open source · flutter'
                        : p.url
                          ? p.url.replace(/^https?:\/\//, '').replace(/\/.*$/, '')
                          : 'in development'}
                    </span>
                  </div>
                  {p.num === '01' ? (
                    /* faithful replica — the live site blocks iframe embedding */
                    <div className="relative h-[248px] overflow-hidden">
                      <ToolCratePreview />
                    </div>
                  ) : p.num === '02' ? (
                    <div className="relative h-[248px] overflow-hidden bg-[#131314]">
                      <SalahCompanionPreview />
                    </div>
                  ) : p.num === '03' ? (
                    <div className="relative h-[210px] overflow-hidden">
                      <FullStackArchitecturePreview />
                    </div>
                  ) : p.num === '04' ? (
                    <div className="relative h-[210px] overflow-hidden">
                      <MobileArchitecturePreview />
                    </div>
                  ) : (
                    <div className="relative h-20 overflow-hidden p-3.5">
                      <span className="t-display pointer-events-none absolute -right-1 -bottom-7 text-[6.5rem] leading-none text-paper-2 select-none">
                        {p.title.charAt(0)}
                      </span>
                      <div className="relative space-y-2">
                        <div className="h-2 w-2/5 bg-line" />
                        <div className="h-2 w-3/5 bg-line" />
                        <div className="h-2 w-1/2 bg-line" />
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <div className="mb-3 flex items-center justify-between gap-4">
                    <h3 className="t-display text-3xl text-ink lg:text-5xl">{p.title}</h3>
                    <span className="t-mono shrink-0 text-xs text-mut-2">{p.year}</span>
                  </div>
                  <div className="t-label mb-4 text-mut-2">{p.type}</div>
                  <p className="mb-6 max-w-lg text-sm leading-relaxed text-mut">{p.desc}</p>

                  <div className="mb-6 flex items-center gap-2">
                    {p.stack.map((s) => (
                      <div
                        key={s}
                        className="rounded-lg border border-line bg-paper p-1.5"
                        title={s}
                      >
                        <BrandIcon name={s} size={20} />
                      </div>
                    ))}
                    <span className="t-mono ml-2 text-[10px] text-mut-2">
                      {p.stack.join(' · ')}
                    </span>
                  </div>

                  {/* expandable case study */}
                  <div
                    className={`grid transition-all duration-500 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                  >
                    <div className="overflow-hidden">
                      <div className="grid gap-4 border-t-2 border-dashed border-line-2 pt-5 sm:grid-cols-3">
                        {[
                          { icon: Target, label: 'Problem', text: p.cs.problem },
                          { icon: Wrench, label: 'Solution', text: p.cs.solution },
                          { icon: TrendingUp, label: 'Result', text: p.cs.result },
                        ].map((c) => (
                          <div key={c.label}>
                            <div className="t-label mb-2 flex items-center gap-1.5 text-verm">
                              <c.icon className="h-3 w-3" /> {c.label}
                            </div>
                            <p className="text-xs leading-relaxed text-mut">{c.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <span className="t-label text-mut group-hover:text-verm">
                    {isOpen ? 'Close case' : 'Read the case'}
                  </span>
                  <div className="flex items-center gap-2">
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex h-10 w-10 items-center justify-center border-2 border-ink bg-paper transition-colors hover:bg-ink hover:text-paper"
                        title={p.repo ? 'View source' : 'Visit live'}
                      >
                        {p.repo ? (
                          <Code2 className="h-4 w-4" />
                        ) : (
                          <ExternalLink className="h-4 w-4" />
                        )}
                      </a>
                    )}
                    <span
                      className={`flex h-10 w-10 items-center justify-center border-2 border-ink bg-paper transition-all ${isOpen ? 'rotate-180 border-verm bg-verm text-paper' : ''}`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
