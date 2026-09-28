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
      className="relative py-28 lg:py-36 bg-paper-2 border-y-2 border-ink overflow-hidden w-full max-w-full"
    >
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
            <div className="t-label text-verm mb-4">(04) · HOW WE WORK</div>
            <h2 className="t-display text-4xl sm:text-6xl lg:text-8xl text-ink leading-[0.95]">
              Built from scratch.
              <br />
              <span className="text-verm">Completely for you.</span>
            </h2>
          </div>
          <p className="text-mut max-w-md text-base lg:text-lg leading-relaxed">
            We don&apos;t download templates or slap your logo on a hijacked theme. We partner with you,
            understand your vision, and engineer every flow from the ground up.
          </p>
        </div>

        {/* The Stark Reality Contrast Banner */}
        <div className="mb-20 border-2 border-ink bg-card hard-shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b-2 border-ink bg-paper-2 flex flex-wrap items-center justify-between gap-4">
            <span className="t-label text-ink font-bold">
              THE HARD TRUTH · TWO WAYS SOFTWARE GETS BUILT
            </span>
            <span className="t-mono text-xs bg-verm text-paper px-2.5 py-0.5 font-bold">
              WHY CHEAP DEVS FAIL YOUR BUSINESS
            </span>
          </div>

          <div className="grid md:grid-cols-2 divide-y-2 md:divide-y-0 md:divide-x-2 divide-ink">
            {/* The Cheap Dev Trap */}
            <div className="p-6 lg:p-8 bg-paper/40 space-y-4">
              <div className="flex items-center gap-2.5 text-verm font-bold text-sm tracking-wide">
                <XCircle className="w-5 h-5 shrink-0" />
                THE &quot;CHEAP DEV &amp; TEMPLATE RESELLER&quot; TRAP
              </div>
              <p className="text-xs sm:text-sm text-mut leading-relaxed">
                You ask for a website or app. They buy or pirate a bloated WordPress/Elementor theme,
                swap your logo and text, and call it &quot;custom software.&quot;
              </p>
              <div className="space-y-2 pt-2 border-t border-line">
                {[
                  'Crashes on mobile devices and takes 8+ seconds to load',
                  'Exposed database keys, zero security hardening, vulnerable to hacks',
                  'Dozens of third-party plugins that break when anything updates',
                  'Zero understanding of your customers — generates no sales',
                ].map((pt, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-mut">
                    <span className="text-verm font-bold mt-0.5">✕</span>
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* The Rymthos Bespoke Standard */}
            <div className="p-6 lg:p-8 bg-ink text-paper space-y-4">
              <div className="flex items-center gap-2.5 text-lime font-bold text-sm tracking-wide">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                THE RYMTHOS PARTNERSHIP STANDARD
              </div>
              <p className="text-xs sm:text-sm text-paper/80 leading-relaxed">
                We talk to you, document your exact requirements into a PRD, design around your
                unique brand, and build clean, hand-crafted code from scratch.
              </p>
              <div className="space-y-2 pt-2 border-t border-paper/20">
                {[
                  'Sub-second load times & 100/100 mobile touch ergonomics',
                  'PostgreSQL/Supabase backend with strict Row-Level Security via MCP',
                  'Native mobile in Flutter, React Native, or Android Native Kotlin',
                  'You own 100% of your source code, domain, and repo forever',
                ].map((pt, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-paper/90">
                    <span className="text-lime font-bold mt-0.5">✓</span>
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* The Visual Mind-Map / Connected Step Flow */}
        <div className="relative">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="t-label text-verm">THE INTERACTION FLOW</span>
              <h3 className="t-display text-2xl sm:text-3xl text-ink mt-1">
                How we work together, step-by-step.
              </h3>
            </div>
            <span className="hidden sm:inline-flex items-center gap-2 t-mono text-xs text-mut bg-paper border border-line px-3 py-1.5">
              <Sparkles className="w-3.5 h-3.5 text-verm" />
              Click any step to inspect deliverables
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {workflowSteps.map((step, idx) => {
              const isSelected = activeStep === idx;
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  onClick={() => setActiveStep(idx)}
                  className={`relative cursor-pointer transition-all duration-300 border-2 p-6 sm:p-7 flex flex-col justify-between ${
                    isSelected
                      ? 'bg-ink text-paper border-ink hard-shadow-verm -translate-y-1'
                      : 'bg-card text-ink border-ink hard-shadow-sm hover-raise'
                  }`}
                >
                  {/* Step header */}
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-10 h-10 border-2 flex items-center justify-center transition-colors ${
                            isSelected
                              ? 'bg-lime text-ink border-lime'
                              : 'bg-paper-2 text-ink border-ink'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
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
                            ? 'border-paper/30 text-paper/70 bg-paper/10'
                            : 'border-line text-mut bg-paper'
                        }`}
                      >
                        {step.time}
                      </span>
                    </div>

                    <div
                      className={`t-label text-[10px] tracking-widest mb-1.5 ${
                        isSelected ? 'text-paper/50' : 'text-mut-2'
                      }`}
                    >
                      {step.phase} · {step.tag}
                    </div>

                    <h4 className="t-display text-2xl sm:text-3xl mb-3 leading-snug">
                      {step.title}
                    </h4>

                    <p
                      className={`text-xs sm:text-sm leading-relaxed mb-6 ${
                        isSelected ? 'text-paper/80' : 'text-mut'
                      }`}
                    >
                      {step.whatWeDo}
                    </p>
                  </div>

                  {/* Step deliverable footer */}
                  <div
                    className={`pt-4 border-t ${
                      isSelected ? 'border-paper/20' : 'border-line'
                    }`}
                  >
                    <div
                      className={`t-label text-[10px] mb-1 ${
                        isSelected ? 'text-lime' : 'text-verm'
                      }`}
                    >
                      DELIVERABLE
                    </div>
                    <div
                      className={`text-xs font-semibold ${
                        isSelected ? 'text-paper' : 'text-ink'
                      }`}
                    >
                      {step.deliverable}
                    </div>
                    <div
                      className={`text-[11px] italic mt-2 ${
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
          <div className="mt-8 bg-paper border-2 border-ink p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-lime border border-ink pulse-dot" />
              <span className="text-xs sm:text-sm font-semibold text-ink">
                Selected: Step {workflowSteps[activeStep].num} — {workflowSteps[activeStep].title}
              </span>
            </div>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group inline-flex items-center gap-2 t-label text-verm hover:text-ink font-bold transition-colors"
            >
              Start at Step 01 with a free strategy call
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
