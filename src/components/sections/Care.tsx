import { Check, ArrowRight, KeyRound, CircleDot, PlusCircle, Hourglass } from 'lucide-react';
import type { Currency } from '../../types';

const plans = [
  {
    name: 'Shield',
    price: '$19',
    bdt: '৳1,990',
    period: '/mo',
    tag: 'SHIELD & HOSTING',
    desc: 'Managed cloud hosting, daily backups, and security patches so you never worry about servers.',
    features: [
      'Managed cloud hosting included',
      'Daily automated offsite backups',
      'SSL renewals & security patches',
      'Domain & DNS management',
      'Small text & photo updates',
      'Priority email & ticket support',
    ],
    tone: 'light' as const,
  },
  {
    name: 'Growth',
    price: '$59',
    bdt: '৳5,990',
    period: '/mo',
    tag: 'ACTIVE STORE & GROWTH',
    desc: 'Everything in Shield, plus bug fixes, speed tuning, and 2 hours of monthly custom edits.',
    features: [
      'Everything in Shield & Hosting',
      'Bug fixes for everything we built',
      'Monthly speed & SEO tune-up',
      '2 hrs/mo of custom improvements',
      'Traffic & conversion insights',
      'Priority WhatsApp direct support',
    ],
    tone: 'dark' as const,
  },
  {
    name: 'On-Demand',
    price: 'Custom',
    period: '',
    tag: 'WHEN YOU NEED MORE',
    desc: 'Big updates, new features, or full product management for large sites, apps, and SaaS.',
    features: [
      'New features & modules',
      'Redesigns & overhauls',
      'Full product management',
      'Dedicated hours blocks',
      'Custom SLA options',
      'Scales with your product',
    ],
    tone: 'accent' as const,
  },
];

const inside = [
  'Everything we shipped, kept working',
  'Security patches & SSL renewals',
  'Backups & uptime monitoring',
  'Domain & hosting renewals',
  'Small tweaks within your hours (Growth)',
];

const outside = [
  'New features, pages, or modules',
  'Redesigns & big version upgrades',
  'Fixing third-party damage',
  'Full product management',
  'Anything not agreed in writing',
];

export default function Care({
  currency = 'USD',
  onEstimate,
  onContact,
}: {
  currency?: Currency;
  onEstimate: () => void;
  onContact: () => void;
}) {
  return (
    <section id="care" className="relative w-full max-w-full overflow-hidden py-28 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <div className="mb-14 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-3">
            <span className="t-serif text-2xl leading-none text-verm/40">10</span>
            <span className="eyebrow">AFTER LAUNCH</span>
          </div>
            <h2 className="t-display text-4xl text-ink sm:text-6xl lg:text-8xl">
              Launch day is
              <br />
              <span className="t-accent-serif text-verm">day one.</span>
            </h2>
          </div>
          <p className="max-w-md leading-relaxed text-mut lg:col-span-5">
            Websites are living things. Care plans keep yours healthy; anything that changes what it{' '}
            <em>is</em> is On-Demand work, priced before we start.
          </p>
        </div>

        {/* the line — visual boundary */}
        <div className="mb-5 grid border-2 border-ink bg-card md:grid-cols-2">
          <div className="p-7 lg:p-8">
            <div className="mb-5 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center bg-lime text-ink">
                <CircleDot className="h-4 w-4" />
              </span>
              <h3 className="t-display text-xl">Inside your plan</h3>
            </div>
            <ul className="space-y-3">
              {inside.map((x) => (
                <li key={x} className="flex items-start gap-2.5 text-sm text-ink">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t-2 border-ink bg-ink p-7 text-paper md:border-t-0 md:border-l-2 lg:p-8">
            <div className="mb-5 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center bg-verm text-paper">
                <PlusCircle className="h-4 w-4" />
              </span>
              <h3 className="t-display text-xl">Outside the plan</h3>
            </div>
            <ul className="space-y-3">
              {outside.map((x) => (
                <li key={x} className="flex items-start gap-2.5 text-sm text-paper/80">
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-verm" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mb-12 max-w-2xl text-xs text-mut">
          The line is simple: if it keeps your product{' '}
          <span className="font-semibold text-ink">healthy</span>, it's in the plan. If it makes
          your product <span className="font-semibold text-ink">different</span>, we price it first,
          in writing, so there's never a surprise.
        </p>

        {/* plans */}
        <div className="mb-10 grid gap-5 md:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative flex flex-col border-2 border-ink p-7 ${
                p.tone === 'dark'
                  ? 'hard-shadow-verm bg-ink text-paper'
                  : p.tone === 'accent'
                    ? 'hard-shadow-sm bg-cobalt text-paper'
                    : 'hard-shadow-sm bg-card'
              }`}
            >
              {p.tone === 'dark' && (
                <span className="t-label absolute -top-3.5 left-7 bg-lime px-3 py-1.5 text-ink">
                  RECOMMENDED
                </span>
              )}
              <div className={`t-label mb-2 ${p.tone === 'light' ? 'text-mut' : 'text-paper/90'}`}>
                {p.tag}
              </div>
              <div className="mb-2 flex items-baseline gap-2">
                <h3 className="t-display text-3xl">{p.name}</h3>
                <span
                  className={`t-display text-2xl ${p.tone === 'light' ? 'text-verm' : 'text-lime'}`}
                >
                  {currency === 'USD' ? p.price : 'bdt' in p ? p.bdt : p.price}
                </span>
                <span className={`text-sm ${p.tone === 'light' ? 'text-mut' : 'text-paper/90'}`}>
                  {p.period}
                </span>
              </div>
              <p className={`mb-6 text-sm ${p.tone === 'light' ? 'text-mut' : 'text-paper/90'}`}>
                {p.desc}
              </p>
              <ul className="mb-7 flex-1 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${p.tone === 'light' ? 'text-verm' : 'text-lime'}`}
                    />
                    <span className={p.tone === 'light' ? 'text-ink' : 'text-paper/90'}>{f}</span>
                  </li>
                ))}
              </ul>
              {p.tone === 'accent' ? (
                <button
                  onClick={onContact}
                  className="group flex items-center justify-center gap-2 bg-ink py-3 text-sm font-semibold tracking-wide text-paper transition-colors hover:bg-paper hover:text-ink"
                >
                  Discuss scope
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              ) : (
                <button
                  onClick={onContact}
                  className={`group flex items-center justify-center gap-2 py-3 text-sm font-semibold tracking-wide transition-colors ${
                    p.tone === 'dark'
                      ? 'bg-verm text-paper hover:bg-lime hover:text-ink'
                      : 'bg-ink text-paper hover:bg-verm'
                  }`}
                >
                  Choose {p.name}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* fair-use strip */}
        <div className="mb-16 grid gap-px border-2 border-ink bg-line sm:grid-cols-3">
          {[
            {
              icon: Hourglass,
              t: 'Hours don\u2019t roll over',
              d: 'Growth\u2019s 2 hrs/month reset monthly, so plan changes accordingly.',
            },
            {
              icon: CircleDot,
              t: 'Support covers your live project',
              d: 'Not new builds or other people\u2019s code. That\u2019s On-Demand work.',
            },
            {
              icon: KeyRound,
              t: 'Nothing starts without approval',
              d: 'On-Demand work is quoted and confirmed in writing first. Always.',
            },
          ].map((f) => (
            <div key={f.t} className="flex gap-3 bg-card p-5">
              <f.icon className="mt-0.5 h-4 w-4 shrink-0 text-verm" />
              <div>
                <div className="text-sm font-semibold text-ink">{f.t}</div>
                <div className="mt-1 text-xs leading-relaxed text-mut">{f.d}</div>
              </div>
            </div>
          ))}
        </div>

        {/* third-party costs */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="t-display mb-4 text-3xl text-ink lg:text-4xl">
              The bills we <span className="text-verm">don’t</span> hide.
            </h3>
            <p className="mb-6 max-w-md text-sm leading-relaxed text-mut">
              These go straight to the providers at cost. We set them up and never mark them up. Or
              hand us the keys and we’ll manage every renewal for you.
            </p>
            <button
              onClick={onEstimate}
              className="group hard-shadow-sm flex items-center gap-3 bg-ink py-2.5 pr-2 pl-6 text-sm font-semibold tracking-wide text-paper transition-colors hover:bg-verm"
            >
              Estimate my costs
              <span className="flex h-9 w-9 items-center justify-center bg-paper text-ink transition-transform group-hover:rotate-45">
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>
          </div>
          <div className="lg:col-span-7">
            <div className="divide-y divide-line border-2 border-ink bg-card">
              {[
                ['Domain name', '$10–20', '/year'],
                ['Hosting', '$5–40', '/month'],
                ['Business email', '~$6', '/seat · month'],
                ['SSL certificate', 'Free', 'we configure it'],
                ['Apple App Store', '$99', '/year'],
                ['Google Play', '$25', 'one-time'],
                ['Gateway fees', 'Provider\u2019s', 'never marked up'],
              ].map(([k, v, u]) => (
                <div key={k} className="grid grid-cols-3 items-center px-6 py-3.5 text-sm">
                  <span className="font-medium text-ink">{k}</span>
                  <span className="t-mono text-verm">{v}</span>
                  <span className="text-right text-xs text-mut">{u}</span>
                </div>
              ))}
            </div>
            <div className="t-label mt-4 flex items-center gap-3 text-mut">
              <KeyRound className="h-3.5 w-3.5 text-verm" />
              Fully-managed option: we handle every renewal &amp; bill for you
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
