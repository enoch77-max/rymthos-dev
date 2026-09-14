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
  Compass,
  Terminal,
  Layers,
} from 'lucide-react';
import BrandIcon from './BrandIcon';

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
      className="absolute inset-0 bg-[#0b0e15] text-white overflow-hidden"
      style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}
    >
      {/* header */}
      <div className="flex items-center justify-between px-4 h-8 border-b border-white/6">
        <span className="font-bold text-[11px] tracking-tight">100ToolCrate</span>
        <div className="hidden sm:flex items-center gap-3 text-[7px] text-white/50">
          <span className="text-white font-semibold">Home</span>
          <span className="flex items-center gap-0.5 text-white/80">
            Categories <ChevronDown className="w-2 h-2" />
          </span>
          <span>Blog</span>
          <span>About</span>
          <span>Contact</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-5 h-5 rounded-md border border-white/15 flex items-center justify-center">
            <Sun className="w-2.5 h-2.5 text-white/70" />
          </span>
          <span className="w-5 h-5 rounded-md border border-white/15 flex items-center justify-center">
            <Menu className="w-2.5 h-2.5 text-white/70" />
          </span>
        </div>
      </div>

      {/* hero */}
      <div className="text-center px-6 pt-4">
        <h4 className="font-extrabold text-[21px] leading-[1.08] tracking-tight bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
          The Utility Crate for Modern Creators
        </h4>
        <p className="text-[7px] text-white/45 mt-1.5 max-w-[340px] mx-auto leading-snug">
          100+ free online tools for developers, designers, and students. No bloat, no ads, just
          precision engineering.
        </p>

        {/* search */}
        <div className="mt-3 mx-auto max-w-[360px] flex items-center bg-[#141926] border border-white/10 rounded-full pl-4 pr-1 h-8">
          <span className="text-[7px] text-white/35 flex-1 text-left">
            Search for a tool... (e.g., 'JSON Format', 'Compress JPG')
          </span>
          <span className="w-6 h-6 rounded-full bg-cyan-400 flex items-center justify-center shadow-[0_0_10px_rgba(34,211,238,0.6)] pulse-dot">
            <Search className="w-3 h-3 text-[#062a33]" strokeWidth={3} />
          </span>
        </div>

        {/* category pills */}
        <div className="mt-3 flex flex-wrap justify-center gap-1.5">
          {pills.map((p) => (
            <span key={p.n} className={`text-[6.5px] font-bold px-2 py-1 rounded-full ${p.c}`}>
              {p.n}
            </span>
          ))}
        </div>
      </div>

      {/* modules */}
      <div className="px-4 mt-3">
        <div className="flex items-center justify-between mb-1.5">
          <span className="font-bold text-[10px]">Most Used Modules</span>
          <span className="text-[7px] text-white/40">View All →</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="bg-[#11151f] border border-white/8 rounded-lg p-2.5">
            <div className="flex items-start justify-between mb-1.5">
              <span className="w-6 h-6 rounded-md bg-purple-500/20 flex items-center justify-center">
                <Minimize2 className="w-3 h-3 text-purple-400" />
              </span>
              <span className="text-[5.5px] font-bold text-purple-300 bg-purple-500/15 px-1.5 py-0.5 rounded-full tracking-wider">
                IMAGE
              </span>
            </div>
            <div className="text-[8.5px] font-bold">Image Compressor</div>
            <div className="text-[6px] text-white/40 leading-snug mt-0.5">
              Lossless & lossy compression for PNG, JPEG, and WebP.
            </div>
          </div>
          <div className="bg-[#11151f] border border-white/8 rounded-lg p-2.5">
            <div className="flex items-start justify-between mb-1.5">
              <span className="w-6 h-6 rounded-md bg-teal-500/20 flex items-center justify-center">
                <Braces className="w-3 h-3 text-teal-400" />
              </span>
              <span className="text-[5.5px] font-bold text-teal-300 bg-teal-500/15 px-1.5 py-0.5 rounded-full tracking-wider">
                DEVELOPER
              </span>
            </div>
            <div className="text-[8.5px] font-bold">JSON Formatter</div>
            <div className="text-[6px] text-white/40 leading-snug mt-0.5">
              Validate, format, and beautify your JSON data instantly.
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-1.5 right-2 t-label bg-white text-black px-1.5 py-0.5 tracking-widest">
        LIVE
      </div>
    </div>
  );
}

function SalahCompanionPreview() {
  const prayers = [
    { name: 'Fajr', time: '04:32' },
    { name: 'Dhuhr', time: '12:02' },
    { name: 'Asr', time: '15:28', active: true },
    { name: 'Maghrib', time: '18:14' },
    { name: 'Isha', time: '19:30' },
  ];
  return (
    <div className="h-[210px] bg-[#070e17] text-white p-4 flex flex-col justify-between font-sans select-none overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-bold tracking-tight text-white">Salah Companion</span>
          <span className="text-[9px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded font-mono">
            FLUTTER
          </span>
        </div>
        <span className="text-[10px] text-white/50 font-mono">Dhaka · Qibla 282° NW</span>
      </div>

      <div className="grid grid-cols-12 gap-3 items-center my-auto">
        <div className="col-span-7 bg-white/[0.04] border border-white/10 p-3 rounded-lg">
          <div className="text-[9px] text-white/50 uppercase tracking-widest font-mono mb-1">
            Upcoming Prayer
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black text-emerald-400">Asr</span>
            <span className="text-xs text-white/70 font-mono">in 01h 14m</span>
          </div>
          <div className="text-[10px] text-white/60 mt-1 font-mono">Next: Maghrib at 18:14</div>
        </div>

        <div className="col-span-5 bg-white/[0.04] border border-white/10 p-2.5 rounded-lg flex flex-col items-center text-center">
          <Compass className="w-6 h-6 text-cyan-400 animate-spin-slow mb-1" />
          <span className="text-[10px] font-bold text-white">282° NW</span>
          <span className="text-[8px] text-white/40 font-mono">Kaaba: 4,821 km</span>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-1.5 pt-2 border-t border-white/10">
        {prayers.map((pr) => (
          <div
            key={pr.name}
            className={`p-1.5 rounded text-center border ${
              pr.active
                ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-300'
                : 'bg-white/[0.02] border-white/5 text-white/60'
            }`}
          >
            <div className="text-[8px] font-mono uppercase">{pr.name}</div>
            <div className="text-[10px] font-bold mt-0.5">{pr.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FullStackArchitecturePreview() {
  return (
    <div className="h-[210px] bg-[#0c1017] text-white p-4 flex flex-col justify-between font-mono select-none overflow-hidden text-xs">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-xs font-bold tracking-tight text-white font-sans">
            Full-Stack Database &amp; API Engine
          </span>
          <span className="text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.5 rounded font-mono">
            MCP SETUP
          </span>
        </div>
        <span className="text-[10px] text-white/50 font-sans">PostgreSQL · Supabase · Node</span>
      </div>

      <div className="bg-black/50 border border-white/10 p-2.5 rounded text-[10px] leading-relaxed text-emerald-300/90 overflow-hidden font-mono space-y-1 my-auto">
        <div className="text-white/40">// Zero leaked keys · 100% Row-Level Security</div>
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

      <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[9px] text-white/60">
        <span className="flex items-center gap-1 text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          Zero Leaked Secrets · Strict RLS
        </span>
        <span className="text-white/40">Zod-Validated Server Actions</span>
      </div>
    </div>
  );
}

function MobileArchitecturePreview() {
  return (
    <div className="h-[210px] bg-[#070e17] text-white p-4 flex flex-col justify-between font-sans select-none overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs font-bold tracking-tight text-white">
            Multi-Platform Mobile Pipeline
          </span>
          <span className="text-[9px] bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-1.5 py-0.5 rounded font-mono">
            FLUTTER · RN · KOTLIN
          </span>
        </div>
        <span className="text-[10px] text-cyan-400/80 font-mono">60 FPS Hardware Accelerated</span>
      </div>

      <div className="grid grid-cols-3 gap-2 my-auto font-mono">
        <div className="bg-white/[0.04] border border-white/10 p-2 rounded-lg text-center">
          <div className="text-[8px] text-cyan-400 uppercase font-bold">Flutter</div>
          <div className="text-[11px] font-bold text-white mt-1">Cross-Platform</div>
          <div className="text-[8px] text-white/50 mt-0.5">iOS + Android</div>
        </div>
        <div className="bg-white/[0.04] border border-white/10 p-2 rounded-lg text-center">
          <div className="text-[8px] text-purple-400 uppercase font-bold">React Native</div>
          <div className="text-[11px] font-bold text-white mt-1">Unified TS</div>
          <div className="text-[8px] text-white/50 mt-0.5">Expo / Bare CLI</div>
        </div>
        <div className="bg-white/[0.04] border border-white/10 p-2 rounded-lg text-center">
          <div className="text-[8px] text-lime uppercase font-bold">Kotlin</div>
          <div className="text-[11px] font-bold text-white mt-1">Android Native</div>
          <div className="text-[8px] text-white/50 mt-0.5">Pure Jetpack</div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[9px] text-white/50 font-mono">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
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
      solution: 'One fast, custom-engineered codebase with 100+ utilities, instant client-side execution, and zero clutter.',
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
      problem: 'Most mobile utility apps track users, collect location history, and force intrusive ads.',
      solution: 'A private, 100% offline Flutter app with zero backend and zero external data transmission.',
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
      problem: 'Cheap developers leave databases unprotected, hardcode API secrets in client bundles, and crash under concurrent traffic.',
      solution: '100% Row-Level Security on every table, Zod-validated server inputs, automated migrations via MCP, and transactional payment integrity.',
      result: 'Bank-grade data isolation, zero client key leaks, and seamless scalability without rewriting your backend.',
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
      problem: 'Sluggish hybrid webview wrappers that feel clunky, lag on Android, and get rejected by Apple and Google store reviewers.',
      solution: 'Native-compiled UI in Flutter, React Native, or Native Kotlin with platform-specific touch ergonomics and offline persistence.',
      result: 'Buttery 60fps feel, instant store compliance, and reliable push/offline workflows.',
    },
  },
];

const statusStyle: Record<string, string> = {
  Live: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/40',
  'Open Source': 'bg-cobalt/10 text-cobalt border-cobalt/40',
  'Production Core': 'bg-lime/20 text-ink border-lime font-bold',
  'Core Discipline': 'bg-cobalt/10 text-cobalt border-cobalt/40',
};

export default function Projects() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="projects" className="relative py-28 lg:py-36">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <div className="t-label text-verm mb-5">(05) · SELECTED WORK</div>
            <h2 className="t-display text-6xl lg:text-8xl text-ink">
              Proof,
              <br />
              not promises.
            </h2>
          </div>
          <p className="text-mut max-w-sm leading-relaxed">
            Live products and active builds, each one custom-architected, security-audited, and
            measured against how real people actually use it. Tap any card for the story behind it.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {projects.map((p, i) => {
            const isOpen = open === i;
            return (
              <div
                key={p.num}
                className={`relative col-span-1 lg:col-span-6 ${p.span} bg-card border-2 border-ink p-7 lg:p-9 flex flex-col justify-between hover-raise cursor-pointer`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <div className="flex items-start justify-between mb-8">
                  <span
                    className={`w-12 h-12 ${p.accent} ${p.accent === 'bg-ink' ? 'text-paper' : p.accent === 'bg-lime' ? 'text-ink' : 'text-paper'} t-display text-lg flex items-center justify-center`}
                  >
                    {p.num}
                  </span>
                  <span
                    className={`flex items-center gap-1.5 t-label border px-2.5 py-1 ${statusStyle[p.status]}`}
                  >
                    {p.status === 'Live' && <Globe className="w-3 h-3" />}
                    {p.status === 'Open Source' && <Code2 className="w-3 h-3" />}
                    {p.status === 'Production Core' && <Terminal className="w-3 h-3" />}
                    {p.status === 'Core Discipline' && <Layers className="w-3 h-3" />}
                    {p.status}
                  </span>
                </div>

                {/* abstract product window */}
                <div className="mb-7 border-2 border-ink bg-card overflow-hidden">
                  <div className="flex items-center gap-1.5 px-3 py-2 border-b-2 border-ink bg-paper-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-verm" />
                    <span className="w-2.5 h-2.5 rounded-full bg-lime" />
                    <span className="w-2.5 h-2.5 rounded-full bg-ink/15" />
                    <span className="ml-2 t-mono text-[10px] text-mut truncate">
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
                    <div className="relative h-[210px] overflow-hidden">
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
                    <div className="relative h-20 p-3.5 overflow-hidden">
                      <span className="absolute -right-1 -bottom-7 t-display text-[6.5rem] leading-none text-paper-2 select-none pointer-events-none">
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
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <h3 className="t-display text-3xl lg:text-5xl text-ink">{p.title}</h3>
                    <span className="t-mono text-xs text-mut-2 shrink-0">{p.year}</span>
                  </div>
                  <div className="t-label text-mut-2 mb-4">{p.type}</div>
                  <p className="text-sm text-mut leading-relaxed max-w-lg mb-6">{p.desc}</p>

                  <div className="flex items-center gap-2 mb-6">
                    {p.stack.map((s) => (
                      <div
                        key={s}
                        className="bg-paper border border-line rounded-lg p-1.5"
                        title={s}
                      >
                        <BrandIcon name={s} size={20} />
                      </div>
                    ))}
                    <span className="t-mono text-[10px] text-mut-2 ml-2">
                      {p.stack.join(' · ')}
                    </span>
                  </div>

                  {/* expandable case study */}
                  <div
                    className={`grid transition-all duration-500 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t-2 border-dashed border-line-2 pt-5 grid sm:grid-cols-3 gap-4">
                        {[
                          { icon: Target, label: 'Problem', text: p.cs.problem },
                          { icon: Wrench, label: 'Solution', text: p.cs.solution },
                          { icon: TrendingUp, label: 'Result', text: p.cs.result },
                        ].map((c) => (
                          <div key={c.label}>
                            <div className="flex items-center gap-1.5 t-label text-verm mb-2">
                              <c.icon className="w-3 h-3" /> {c.label}
                            </div>
                            <p className="text-xs text-mut leading-relaxed">{c.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-6">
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
                        className="w-10 h-10 border-2 border-ink flex items-center justify-center bg-paper hover:bg-ink hover:text-paper transition-colors"
                        title={p.repo ? 'View source' : 'Visit live'}
                      >
                        {p.repo ? (
                          <Code2 className="w-4 h-4" />
                        ) : (
                          <ExternalLink className="w-4 h-4" />
                        )}
                      </a>
                    )}
                    <span
                      className={`w-10 h-10 border-2 border-ink flex items-center justify-center bg-paper transition-all ${isOpen ? 'bg-verm text-paper border-verm rotate-180' : ''}`}
                    >
                      <ChevronDown className="w-4 h-4" />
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
