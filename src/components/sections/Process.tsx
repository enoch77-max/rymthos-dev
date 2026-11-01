import { useState } from 'react';
import {
  Compass,
  FileSpreadsheet,
  Palette,
  Terminal,
  ShieldCheck,
  KeyRound,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Sparkles,
} from 'lucide-react';

const workflowSteps = [
  {
    num: '01',
    phase: 'DISCOVERY',
    title: 'Vision & Goal Sync',
    time: 'Day 1',
    icon: Compass,
    tag: 'STRATEGY CALL',
    whatWeDo:
      'We talk directly with you — zero account managers. We uncover your business bottlenecks, your customers, and what this digital product actually needs to achieve.',
    deliverable: 'Clarity on business goals & scope alignment',
    highlight: 'No assumptions. We listen before anything else.',
  },
  {
    num: '02',
    phase: 'BLUEPRINT',
    title: 'Requirement PRD',
    time: 'Day 1–2',
    icon: FileSpreadsheet,
    tag: 'MUTUAL PLANNING',
    whatWeDo:
      'We document every user flow, button action, database entity, and checkout step into a crisp Product Requirement Document (PRD). We review it together so we share the exact same mental picture.',
    deliverable: 'Structured PRD & guaranteed fixed quote',
    highlight: 'Zero scope creep. You know what you get before we code.',
  },
  {
    num: '03',
    phase: 'DESIGN',
    title: 'Brand-First Custom UX',
    time: 'Day 2–3',
    icon: Palette,
    tag: 'TAILORED AESTHETICS',
    whatWeDo:
      'We don\u2019t cram your brand into someone else\u2019s mold. We design high-contrast, conversion-focused layouts with 5-state component resilience (Default, Hover, Skeleton, Empty, Error).',
    deliverable: 'Interactive prototype & design signoff',
    highlight: '100% bespoke design crafted for your audience.',
  },
  {
    num: '04',
    phase: 'BUILD',
    title: 'Full-Stack Precision Build',
    time: 'Day 3–7',
    icon: Terminal,
    tag: 'HAND-CRAFTED CODE',
    whatWeDo:
      'Hand-crafted frontend, robust backend, and database setup (PostgreSQL/Supabase via modern MCP tooling). Cross-platform mobile in Flutter or React Native, or high-performance native Android in Kotlin.',
    deliverable: 'Live staging link delivered on schedule',
    highlight: 'Built from scratch completely only for you.',
  },
  {
    num: '05',
    phase: 'SECURITY',
    title: 'Hardening & Stress Testing',
    time: 'Day 7–8',
    icon: ShieldCheck,
    tag: 'DEFECT SHIELD',
    whatWeDo:
      'Testing across real iOS & Android devices, SSL verification, strict Row-Level Security (RLS) policies on your database, and sandbox payment testing to ensure zero money leaks.',
    deliverable: 'Zero critical vulnerabilities & sub-second speed',
    highlight: 'Tested against real customer drop-off risks.',
  },
  {
    num: '06',
    phase: 'HANDOVER',
    title: 'Sovereign Launch & Care',
    time: 'Day 8–10',
    icon: KeyRound,
    tag: '100% OWNERSHIP',
    whatWeDo:
      'Full repository transfer to your GitHub. You own 100% of the code, domain, and assets with zero lock-in. Backed by 30 days of free defect fixes post-launch.',
    deliverable: 'Full source code ownership & walkthrough video',
    highlight: 'Launch day is the start of our partnership.',
  },
];

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="process"
      className="surface-paper relative w-full max-w-full overflow-hidden border-y border-line-2 py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        {/* Section Header */}
        <div className="mb-16 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3">
            <span className="t-serif text-2xl leading-none text-verm/40">04</span>
            <span className="eyebrow">HOW WE WORK</span>
          </div>
            <h2 className="t-display text-4xl leading-[0.95] text-ink sm:text-6xl lg:text-8xl">
              Built from scratch.
              <br />
              <span className="t-accent-serif text-verm">Completely for you.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-mut lg:text-lg">
            We don&apos;t download templates or slap your logo on a hijacked theme. We partner with
            you, understand your vision, and engineer every flow from the ground up.
          </p>
        </div>

        {/* The Stark Reality Contrast Banner */}
        <div className="hard-shadow-sm mb-20 overflow-hidden border-2 border-ink bg-card">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink bg-paper-2 px-6 py-4">
            <span className="t-label font-bold text-ink">
              THE HARD TRUTH · TWO WAYS SOFTWARE GETS BUILT
            </span>
            <span className="t-mono bg-verm px-2.5 py-0.5 text-xs font-bold text-paper">
              WHY CHEAP DEVS FAIL YOUR BUSINESS
            </span>
          </div>

          <div className="grid divide-y-2 divide-ink md:grid-cols-2 md:divide-x-2 md:divide-y-0">
            {/* The Cheap Dev Trap */}
            <div className="space-y-4 bg-paper/40 p-6 lg:p-8">
              <div className="flex items-center gap-2.5 text-sm font-bold tracking-wide text-verm">
                <XCircle className="h-5 w-5 shrink-0" />
                THE &quot;CHEAP DEV &amp; TEMPLATE RESELLER&quot; TRAP
              </div>
              <p className="text-xs leading-relaxed text-mut sm:text-sm">
                You ask for a website or app. They buy or pirate a bloated WordPress/Elementor
                theme, swap your logo and text, and call it &quot;custom software.&quot;
              </p>
              <div className="space-y-2 border-t border-line pt-2">
                {[
                  'Crashes on mobile devices and takes 8+ seconds to load',
                  'Exposed database keys, zero security hardening, vulnerable to hacks',
                  'Dozens of third-party plugins that break when anything updates',
                  'Zero understanding of your customers — generates no sales',
                ].map((pt, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-mut">
                    <span className="mt-0.5 font-bold text-verm">✕</span>
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* The Rymthos Bespoke Standard */}
            <div className="space-y-4 bg-ink p-6 text-paper lg:p-8">
              <div className="flex items-center gap-2.5 text-sm font-bold tracking-wide text-lime">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                THE RYMTHOS PARTNERSHIP STANDARD
              </div>
              <p className="text-xs leading-relaxed text-paper/80 sm:text-sm">
                We talk to you, document your exact requirements into a PRD, design around your
                unique brand, and build clean, hand-crafted code from scratch.
              </p>
              <div className="space-y-2 border-t border-paper/20 pt-2">
                {[
                  'Sub-second load times & 100/100 mobile touch ergonomics',
                  'PostgreSQL/Supabase backend with strict Row-Level Security',
                  'Native mobile in Flutter, React Native, or Android Native Kotlin',
                  'You own 100% of your source code, domain, and repo forever',
                ].map((pt, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-paper/90">
                    <span className="mt-0.5 font-bold text-lime">✓</span>
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* The Visual Mind-Map / Connected Step Flow */}
        <div className="relative">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <span className="t-label text-verm">THE INTERACTION FLOW</span>
              <h3 className="t-display mt-1 text-2xl text-ink sm:text-3xl">
                How we work together, step-by-step.
              </h3>
            </div>
            <span className="t-mono hidden items-center gap-2 border border-line bg-paper px-3 py-1.5 text-xs text-mut sm:inline-flex">
              <Sparkles className="h-3.5 w-3.5 text-verm" />
              Click any step to inspect deliverables
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {workflowSteps.map((step, idx) => {
              const isSelected = activeStep === idx;
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  onClick={() => setActiveStep(idx)}
                  className={`relative flex cursor-pointer flex-col justify-between border-2 p-6 transition-all duration-300 sm:p-7 ${
                    isSelected
                      ? 'hard-shadow-verm -translate-y-1 border-ink bg-ink text-paper'
                      : 'hard-shadow-sm hover-raise border-ink bg-card text-ink'
                  }`}
                >
                  {/* Step header */}
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-10 w-10 items-center justify-center border-2 transition-colors ${
                            isSelected
                              ? 'border-lime bg-lime text-ink'
                              : 'border-ink bg-paper-2 text-ink'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span
                          className={`t-mono text-xs font-bold ${
                            isSelected ? 'text-lime' : 'text-verm'
                          }`}
                        >
                          STEP {step.num}
                        </span>
                      </div>
                      <span
                        className={`t-label border px-2.5 py-1 ${
                          isSelected
                            ? 'border-paper/30 bg-paper/10 text-paper/70'
                            : 'border-line bg-paper text-mut'
                        }`}
                      >
                        {step.time}
                      </span>
                    </div>

                    <div
                      className={`t-label mb-1.5 text-[10px] tracking-widest ${
                        isSelected ? 'text-paper/50' : 'text-mut-2'
                      }`}
                    >
                      {step.phase} · {step.tag}
                    </div>

                    <h4 className="t-display mb-3 text-2xl leading-snug sm:text-3xl">
                      {step.title}
                    </h4>

                    <p
                      className={`mb-6 text-xs leading-relaxed sm:text-sm ${
                        isSelected ? 'text-paper/80' : 'text-mut'
                      }`}
                    >
                      {step.whatWeDo}
                    </p>
                  </div>

                  {/* Step deliverable footer */}
                  <div
                    className={`border-t pt-4 ${isSelected ? 'border-paper/20' : 'border-line'}`}
                  >
                    <div
                      className={`t-label mb-1 text-[10px] ${
                        isSelected ? 'text-lime' : 'text-verm'
                      }`}
                    >
                      DELIVERABLE
                    </div>
                    <div
                      className={`text-xs font-semibold ${isSelected ? 'text-paper' : 'text-ink'}`}
                    >
                      {step.deliverable}
                    </div>
                    <div
                      className={`mt-2 text-[11px] italic ${
                        isSelected ? 'text-paper/60' : 'text-mut-2'
                      }`}
                    >
                      &quot;{step.highlight}&quot;
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Flow Summary Bar */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-2 border-ink bg-paper p-5 sm:flex-row">
            <div className="flex items-center gap-3">
              <span className="pulse-dot h-3 w-3 rounded-full border border-ink bg-lime" />
              <span className="text-xs font-semibold text-ink sm:text-sm">
                Selected: Step {workflowSteps[activeStep].num} — {workflowSteps[activeStep].title}
              </span>
            </div>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group t-label inline-flex items-center gap-2 font-bold text-verm transition-colors hover:text-ink"
            >
              Start at Step 01 with a free strategy call
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
