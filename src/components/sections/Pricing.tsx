import { useState } from 'react';
import { Check, X, ArrowRight, Clock, ShieldCheck, Landmark } from 'lucide-react';
import { allPaymentLogos, type PaymentLogo } from '../ui/PaymentLogo';
import type { Currency } from '../../types';

interface Plan {
  name: string;
  price: number;
  bdtPrice: number;
  market: string;
  bdtMarket: string;
  days: string;
  desc: string;
  features: string[];
  cut: string[];
  featured?: boolean;
}

function getPlanFeatures(p: Plan, currency: Currency): string[] {
  if (p.name === 'E-Commerce') {
    return currency === 'USD'
      ? [
          'Unlimited products & inventory',
          'Stripe, PayPal, Apple Pay, Google Pay & Cards',
          'Automated shipping & courier dispatch flow',
          'Admin sales dashboard',
          'Discount & coupon engine',
          'Unlimited revision rounds',
        ]
      : [
          'Unlimited products & inventory',
          'bKash, Nagad, Rocket, Cards (Visa/MC) & COD',
          'Steadfast, Pathao & RedX courier API dispatch',
          'Admin sales dashboard',
          'Discount & coupon engine',
          'Unlimited revision rounds',
        ];
  }
  return p.features;
}

const web: Plan[] = [
  {
    name: 'Starter',
    price: 179,
    bdtPrice: 19990,
    market: '$800+',
    bdtMarket: '৳85,000+',
    days: '7–10 days',
    desc: 'Portfolio, landing page, or high-trust personal brand site.',
    features: [
      'Up to 5 custom pages',
      'Mobile-first responsive design',
      'Contact form + Google Map',
      'On-page SEO structure',
      '2 revision rounds',
    ],
    cut: ['Headless CMS', 'E-commerce checkout'],
  },
  {
    name: 'Business',
    price: 349,
    bdtPrice: 39990,
    market: '$2,500+',
    bdtMarket: '৳280,000+',
    days: '10–14 days',
    featured: true,
    desc: 'Conversion-focused marketing hub for growing brands and companies.',
    features: [
      'Up to 15 pages',
      'Headless CMS + blog',
      'Lead capture & analytics',
      'Sub-second speed optimization',
      'Polished micro-animations',
      '5 revision rounds',
    ],
    cut: ['E-commerce checkout'],
  },
  {
    name: 'E-Commerce',
    price: 499,
    bdtPrice: 54990,
    market: '$3,500+',
    bdtMarket: '৳400,000+',
    days: '10–14 days',
    desc: 'A complete store processing real payments and dispatching orders from day one.',
    features: [
      'Unlimited products & inventory',
      'Stripe / PayPal / bKash / Nagad',
      'Courier & order dispatch flow',
      'Admin sales dashboard',
      'Discount & coupon engine',
      'Unlimited revision rounds',
    ],
    cut: [],
  },
];

const mobile: Plan[] = [
  {
    name: 'Android App',
    price: 349,
    bdtPrice: 39990,
    market: '$3,000+',
    bdtMarket: '৳350,000+',
    days: '7–10 days',
    desc: 'Single-platform Android app engineered for reach in Native Kotlin or Flutter with rapid Play Store deployment.',
    features: [
      'Android (Google Play)',
      'Native Kotlin or Flutter',
      'Up to 10 screens',
      'Push notifications',
      'Auth + cloud database',
      'Offline mode (SQLite)',
      'Play Store submission support',
      '3 revisions',
    ],
    cut: ['Apple App Store'],
  },
  {
    name: 'iOS App',
    price: 499,
    bdtPrice: 54990,
    market: '$4,500+',
    bdtMarket: '৳500,000+',
    days: '10–14 days',
    desc: 'Bespoke iOS app built to strict Apple Human Interface Guidelines in Flutter or React Native.',
    features: [
      'Apple iOS App Store',
      'Flutter or React Native',
      'Up to 10 screens',
      'Apple HIG compliance',
      'TestFlight staging build',
      'Auth + cloud database',
      'App Store submission support',
      '3 revisions',
    ],
    cut: ['Google Play Store'],
  },
  {
    name: 'iOS + Android',
    price: 799,
    bdtPrice: 89990,
    market: '$8,000+',
    bdtMarket: '৳900,000+',
    days: '14–21 days',
    featured: true,
    desc: 'Both platforms, every feature users expect, published end-to-end with unified Flutter or React Native engine.',
    features: [
      'Both iOS + Android',
      'Unified Flutter or React Native',
      'Unlimited screens',
      'Push notifications on both',
      'Auth + realtime database',
      'Offline local storage',
      'Both stores submission support',
      '5 revisions',
    ],
    cut: [],
  },
];

export default function Pricing({
  currency = 'USD',
  onCurrencyChange,
  onEstimate,
}: {
  currency?: Currency;
  onCurrencyChange?: (c: Currency) => void;
  onEstimate: () => void;
}) {
  const [tab, setTab] = useState<'web' | 'mobile'>('web');
  const [localCurrency, setLocalCurrency] = useState<Currency>('USD');
  const activeCurrency = onCurrencyChange ? currency : localCurrency;
  const setCurr = (c: Currency) => (onCurrencyChange ? onCurrencyChange(c) : setLocalCurrency(c));

  const plans = tab === 'web' ? web : mobile;

  const compare = [
    [
      'Typical agency',
      activeCurrency === 'USD' ? '$3,000–$10,000' : '৳350,000–৳1,000,000',
      '2–4 months',
    ],
    [
      'Freelance marketplaces',
      activeCurrency === 'USD' ? '$500–$2,000' : '৳60,000–৳240,000',
      'Unpredictable',
    ],
    [
      'Template resellers',
      activeCurrency === 'USD' ? '$200–$600' : '৳25,000–৳70,000',
      'Generic output',
    ],
    [
      'Rymthos Dev',
      activeCurrency === 'USD' ? 'Starts with $179' : 'Starts with ৳19,990',
      '7–14 days',
    ],
  ];

  const go = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="pricing"
      className="relative w-full max-w-full overflow-hidden border-y-2 border-ink bg-paper-2 py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <div className="mb-14 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-3">
            <span className="t-serif text-2xl leading-none text-verm/40">07</span>
            <span className="eyebrow">PRICING</span>
          </div>
            <h2 className="t-display text-4xl text-ink sm:text-6xl lg:text-8xl">
              Agency craft.
              <br />
              <span className="t-accent-serif text-verm">Startup price.</span>
            </h2>
          </div>
          <div className="flex flex-col gap-6 lg:col-span-5">
            <p className="leading-relaxed text-mut">
              Flat fees, zero hourly surprises. Built with modern, AI-accelerated engineering to
              ship in days what legacy agencies take months to deliver.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {/* category switch */}
              <div className="inline-flex border-2 border-ink bg-card">
                {(['web', 'mobile'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`t-label px-5 py-2.5 transition-colors ${tab === t ? 'bg-ink text-paper' : 'text-mut hover:text-ink'}`}
                  >
                    {t === 'web' ? 'Websites' : 'Mobile apps'}
                  </button>
                ))}
              </div>

              {/* currency switch */}
              <div className="inline-flex border-2 border-ink bg-card">
                {(['USD', 'BDT'] as const).map((c) => (
                  <button
                    key={c}
                    onClick={() => setCurr(c)}
                    className={`t-label px-3.5 py-2.5 transition-colors ${activeCurrency === c ? 'bg-verm text-paper' : 'text-mut hover:text-ink'}`}
                  >
                    {c === 'USD' ? '$ USD' : '৳ BDT'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* why our rates are fair — senior craft without agency waste */}
        <div className="hard-shadow-sm mb-10 border-2 border-ink bg-card p-6 lg:p-8">
          <div className="mb-6 flex flex-col justify-between gap-4 border-b-2 border-ink pb-4 md:flex-row md:items-center">
            <div>
              <span className="t-label text-verm">HOW WE OPERATE</span>
              <h3 className="t-display mt-1 text-2xl text-ink lg:text-3xl">
                Why our rates look impossible next to old-school agencies.
              </h3>
            </div>
            <span className="t-mono self-start border border-ink bg-lime px-3 py-1 text-xs font-semibold text-ink md:self-auto">
              HIGH-VELOCITY MODERN ARCHITECTURE
            </span>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="border-l-2 border-line pl-4">
              <div className="mb-1 text-sm font-semibold text-ink">Old-School Agency</div>
              <div className="mb-2 font-mono text-xs text-verm">40-person payroll · $6k–$15k</div>
              <p className="text-xs leading-relaxed text-mut">
                You pay for 6 weeks of Zoom meetings, bloated middle-management salaries, and
                unnecessary billing delays.
              </p>
            </div>
            <div className="border-l-2 border-line pl-4">
              <div className="mb-1 text-sm font-semibold text-ink">
                Template Resellers &amp; Fake Firms
              </div>
              <div className="mb-2 font-mono text-xs text-mut">Recycled Themes · $300–$1,500</div>
              <p className="text-xs leading-relaxed text-mut">
                Pirated WordPress themes, bloated plugins, zero security hardening, slow mobile
                loading, and zero actual sales.
              </p>
            </div>
            <div className="border-l-2 border-verm bg-ink p-4 pl-4 text-paper">
              <div className="mb-1 text-sm font-semibold text-paper">Rymthos Dev</div>
              <div className="mb-2 font-mono text-xs text-lime">
                Bespoke Hand-Crafted Code · Starts with{' '}
                {activeCurrency === 'USD' ? '$179' : '৳19,990'}
              </div>
              <p className="text-xs leading-relaxed text-paper/70">
                Senior engineering craft with zero agency overhead. Hand-built from scratch with
                modern architecture tooling. 7–14 day delivery and 100% code ownership.
              </p>
            </div>
          </div>
        </div>

        {/* commitment strip */}
        <div className="mb-10 grid gap-px border-2 border-ink bg-line sm:grid-cols-3">
          {[
            [
              'Zero hidden charges',
              'on any base plan. The number you see is the exact number on your agreement.',
            ],
            [
              '7-day minimum speed lock',
              'staging link delivered on schedule, or we discount $50 / ৳5,000.',
            ],
            [
              'Provider fees at cost',
              'domains, hosting, Apple ($99/yr) & Google ($25) licenses billed by them, never marked up.',
            ],
          ].map(([t, d]) => (
            <div key={t} className="bg-card p-5">
              <div className="mb-1 text-sm font-semibold text-ink">{t}</div>
              <div className="text-xs leading-relaxed text-mut">{d}</div>
            </div>
          ))}
        </div>

        {/* plans */}
        <div className="mb-16 grid gap-5 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`card-lift relative flex flex-col overflow-hidden border-2 p-6 sm:p-8 ${
                p.featured
                  ? 'surface-ink shadow-layered-verm border-ink text-paper'
                  : 'shadow-layered border-ink bg-card'
              }`}
            >
              {p.featured && (
                <span className="t-label absolute -top-3.5 left-8 bg-verm px-3 py-1.5 text-paper">
                  MOST POPULAR
                </span>
              )}
              <div className="mb-1 flex items-baseline justify-between">
                <h3 className="t-display text-3xl">{p.name}</h3>
                <span
                  className={`t-mono text-xs line-through ${p.featured ? 'text-paper/60' : 'text-mut'}`}
                >
                  {activeCurrency === 'USD' ? p.market : p.bdtMarket}
                </span>
              </div>
              <p className={`mb-6 text-sm ${p.featured ? 'text-paper/60' : 'text-mut'}`}>
                {p.desc}
              </p>

              <div className="mb-1 flex items-end gap-2">
                <span className="t-serif-display text-[3.25rem] leading-none sm:text-6xl lg:text-[4.25rem]">
                  {activeCurrency === 'USD' ? `$${p.price}` : `৳${p.bdtPrice.toLocaleString()}`}
                </span>
                <span className={`mb-2 text-sm ${p.featured ? 'text-paper/50' : 'text-mut'}`}>
                  one-time
                </span>
              </div>
              <div className={`t-label mb-7 flex items-center gap-2 ${p.featured ? 'text-verm-bright' : 'text-verm'}`}>
                <Clock className="h-3.5 w-3.5" /> {p.days}
              </div>

              <ul className="mb-7 flex-1 space-y-2.5">
                {getPlanFeatures(p, activeCurrency).map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${p.featured ? 'text-verm-bright' : 'text-verm'}`}
                      strokeWidth={2.5}
                    />
                    <span className={p.featured ? 'text-paper/90' : 'text-ink'}>{f}</span>
                  </li>
                ))}
                {p.cut.map((f) => (
                  <li
                    key={f}
                    className={`flex items-start gap-2.5 text-sm ${p.featured ? 'text-paper/60' : 'text-mut'}`}
                  >
                    <X className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={go}
                className={`group flex w-full items-center justify-center gap-2 py-3.5 text-sm font-semibold tracking-wide transition-colors ${
                  p.featured
                    ? 'bg-verm text-paper hover:bg-paper hover:text-ink'
                    : 'bg-ink text-paper hover:bg-verm'
                }`}
              >
                Start {p.name}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          ))}
        </div>

        {/* comparison table */}
        <div className="border-2 border-ink bg-card">
          <div className="t-label border-b-2 border-ink bg-paper-2 px-4 py-3.5 text-mut sm:px-6 sm:py-4">
            Market comparison · average business software &amp; website
          </div>
          <div className="divide-y divide-line">
            {compare.map(([who, price, time], i) => (
              <div
                key={who}
                className={`grid grid-cols-3 items-center gap-2 px-3 py-3.5 text-xs sm:px-6 sm:py-4 sm:text-sm ${i === 3 ? 'bg-ink text-paper' : ''}`}
              >
                <span
                  className={`min-w-0 font-semibold break-words ${i === 3 ? 'text-verm-bright' : 'text-ink'}`}
                >
                  {who}
                </span>
                <span className={`min-w-0 break-words ${i === 3 ? 'text-paper' : 'text-mut'}`}>
                  {price}
                </span>
                <span
                  className={`min-w-0 text-right break-words ${i === 3 ? 'text-paper' : 'text-mut'}`}
                >
                  {time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* calculator CTA */}
        <div className="hard-shadow-verm mt-8 flex flex-col gap-5 border-2 border-ink bg-ink p-6 text-paper md:flex-row md:items-center md:justify-between lg:p-8">
          <div>
            <div className="t-display mb-1 text-2xl lg:text-3xl">Want the full picture?</div>
            <p className="text-sm text-paper/60">
              Mix plans, add-ons, care, and hosting in the interactive calculator and see your exact
              number before you ever talk to us.
            </p>
          </div>
          <button
            onClick={onEstimate}
            className="group flex shrink-0 items-center gap-3 bg-lime py-2.5 pr-2 pl-6 text-sm font-semibold tracking-wide text-ink transition-colors hover:bg-verm hover:text-paper"
          >
            Open calculator
            <span className="flex h-9 w-9 items-center justify-center bg-ink text-lime transition-transform group-hover:rotate-45">
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        </div>

        <p className="mt-5 text-sm text-mut">
          No package quite fits?{' '}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="font-semibold text-ink underline decoration-verm decoration-2 underline-offset-4 transition-colors hover:text-verm"
          >
            Tell us your vision
          </a>{' '}
          We’ll build the quote around it, not the other way round.
        </p>

        {/* pay your way */}
        <div className="hard-shadow-sm mt-10 border-2 border-ink bg-paper p-5 sm:p-6 lg:p-7">
          <div className="flex flex-col justify-between gap-4 border-b border-ink/15 pb-5 md:flex-row md:items-center">
            <div>
              <div className="mb-1 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full border border-ink bg-lime" />
                <span className="t-label text-xs font-bold tracking-wider text-ink uppercase">
                  Transparent Milestone Payment
                </span>
              </div>
              <h4 className="text-lg font-bold tracking-tight text-ink sm:text-xl">
                Pay your way. 50% to start, 50% upon final delivery.
              </h4>
            </div>
            <div className="flex flex-col gap-0.5 font-mono text-xs text-mut md:items-end">
              <span>Zero processor markup · 100% tokenized checkout</span>
              <span className="font-semibold text-ink">
                {activeCurrency === 'USD'
                  ? 'International Invoicing (USD, EUR, GBP)'
                  : 'Bangladeshi Taka (BDT) & Corporate Invoicing'}
              </span>
            </div>
          </div>

          {/* Primary Online Checkout Rails */}
          <div className="mt-5">
            <div className="mb-3 font-mono text-[11px] font-semibold tracking-wider text-mut uppercase">
              {activeCurrency === 'USD'
                ? 'Supported International Payment Gateways & Digital Wallets'
                : 'বাংলাদেশি পেমেন্ট মেথড ও লোকাল গেটওয়ে (Direct BD Rails)'}
            </div>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              {(activeCurrency === 'USD'
                ? allPaymentLogos.filter((p: PaymentLogo) =>
                    [
                      'Stripe',
                      'PayPal',
                      'Apple Pay',
                      'Google Pay',
                      'Visa',
                      'Mastercard',
                      'Wise',
                      'American Express',
                    ].includes(p.name)
                  )
                : allPaymentLogos.filter((p: PaymentLogo) =>
                    ['bKash', 'Nagad', 'Rocket', 'SSLCommerz', 'Visa', 'Mastercard'].includes(
                      p.name
                    )
                  )
              ).map((p: PaymentLogo) => (
                <div
                  key={p.name}
                  className="bg-paper-light flex items-center justify-center border-2 border-ink/20 px-3.5 py-2 transition-all hover:-translate-y-0.5 hover:border-ink hover:bg-paper"
                  title={p.name}
                >
                  {p.node}
                </div>
              ))}
            </div>
          </div>

          {/* High-Visibility Graphical Settlement Cards: Bank Wire & Crypto */}
          <div className="mt-6 border-t border-ink/15 pt-5">
            <div className="mb-3 font-mono text-[11px] font-semibold tracking-wider text-mut uppercase">
              Direct Universal Settlement (Zero Gateway Surcharge)
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {/* Bank Wire Card */}
              <div className="hard-shadow-sm flex items-start gap-3.5 border-2 border-ink bg-card p-4 transition-all hover:-translate-y-0.5">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-ink bg-ink text-paper">
                  <Landmark className="h-5 w-5 text-lime" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold tracking-tight text-ink">
                      Bank Wire Transfer
                    </span>
                    <span className="bg-ink px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-wide text-lime uppercase">
                      Invoice
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-mut">
                    {activeCurrency === 'USD'
                      ? 'SWIFT wire transfer for USD, EUR, GBP. Direct account settlement with legal corporate invoice.'
                      : 'BEFTN, NPSB ও RTGS এর মাধ্যমে সরাসরি ব্যাংক ট্রান্সফার। প্রোপরাইটরশিপ ও কর্পোরেট ইনভয়েস অন্তর্ভুক্ত।'}
                  </p>
                  <div className="mt-2 font-mono text-[10px] font-semibold text-ink/70">
                    SWIFT · BEFTN · NPSB · RTGS
                  </div>
                </div>
              </div>

              {/* Crypto Payments Card */}
              <div className="hard-shadow-sm flex items-start gap-3.5 border-2 border-ink bg-card p-4 transition-all hover:-translate-y-0.5">
                <div className="mt-1 flex shrink-0 items-center -space-x-2">
                  <div
                    className="z-30 flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-ink bg-[#26A17B] shadow-sm"
                    title="Tether USDT"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-label="Tether USDT">
                      <path
                        fill="#fff"
                        d="M13.2 8.7h3.1V7H7.7v1.7h3.1c-2.3.1-4.1.8-4.1 1.7 0 .8 1.4 1.5 3.5 1.7v5.3h1.6v-5.3c2.1-.2 3.5-.9 3.5-1.7 0-.9-1.8-1.6-4.1-1.7zm0 2.8c-1.8-.1-3.1-.6-3.1-1.1 0-.6 1.3-1 3.1-1.1v2.2z"
                      />
                    </svg>
                  </div>
                  <div
                    className="z-20 flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-ink bg-[#F7931A] shadow-sm"
                    title="Bitcoin BTC"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-label="Bitcoin BTC">
                      <path
                        fill="#fff"
                        d="M15.4 10.3c.3-1.8-.9-2.8-2.6-3.4l.5-2.1-1.3-.3-.5 2.1c-.3-.1-.7-.2-1.1-.3l.5-2.1-1.3-.3-.5 2.1c-.3-.1-.6-.1-.9-.2l-1.8-.4-.4 1.4s1 .2 1 .2c.5.1.7.5.7.8l-.7 2.9c0 .1.1.1.1.2l-.1-.1-1 4.1c-.1.2-.3.4-.6.3 0 0-1-.2-1-.2l-.7 1.6 1.7.4c.3.1.6.2.9.2l-.5 2.2 1.3.3.5-2.1c.4.1.7.2 1.1.3l-.5 2.1 1.3.3.5-2.1c2.4.5 4.1.3 4.8-1.9.6-1.8 0-2.8-1.2-3.5 1-.2 1.6-.9 1.8-2.3zm-3.2 5.1c-.4 1.8-3.4.8-4.3.6l.8-3.1c1 .2 4.1.7 3.5 2.5zm.4-5.2c-.4 1.6-2.9.8-3.7.6l.7-2.9c.8.2 3.4.6 3 2.3z"
                      />
                    </svg>
                  </div>
                  <div
                    className="z-10 flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-ink bg-[#627EEA] shadow-sm"
                    title="Ethereum ETH"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-label="Ethereum ETH">
                      <path fill="#fff" fillOpacity=".6" d="M12 4.5v5.8l4.9 2.2L12 4.5z" />
                      <path fill="#fff" d="M12 4.5 7.1 12.5l4.9-2.2V4.5z" />
                      <path fill="#fff" fillOpacity=".6" d="M12 15.3v4.2l4.9-6.8L12 15.3z" />
                      <path fill="#fff" d="M12 19.5v-4.2L7.1 12.7 12 19.5z" />
                    </svg>
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold tracking-tight text-ink">
                      Crypto Payments Accepted
                    </span>
                    <span className="bg-[#1b7a5c] px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-wide text-white uppercase">
                      0% Fees
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-mut">
                    {activeCurrency === 'USD'
                      ? 'Instant settlement in USDT (TRC-20 / ERC-20), Bitcoin, and Ethereum. Zero processor holdbacks & immutable on-chain receipt.'
                      : 'USDT, Bitcoin এবং Ethereum ক্রিপ্টো পেমেন্ট গ্রহণ করা হয়। কোনো অতিরিক্ত গেটওয়ে ফি নেই।'}
                  </p>
                  <div className="mt-2 font-mono text-[10px] font-semibold text-ink/70">
                    USDT · BTC · ETH · TRC20 · ERC20
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* the guarantee */}
        <div className="relative mt-12 overflow-hidden border-2 border-ink bg-ink p-6 text-paper sm:p-8 lg:p-10">
          <div className="absolute -right-16 -bottom-20 h-64 w-64 rounded-full bg-lime/10 blur-[100px]" />
          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="flex items-center gap-5 lg:col-span-3 lg:block">
              <div className="flex h-24 w-24 shrink-0 -rotate-6 flex-col items-center justify-center rounded-full border-2 border-lime">
                <span className="t-display text-3xl leading-none text-lime">30</span>
                <span className="t-label mt-0.5 text-lime">DAYS</span>
              </div>
              <h3 className="t-display text-3xl leading-tight lg:text-4xl">
                The Rymthos
                <br />
                Guarantee
              </h3>
            </div>
            <ul className="space-y-3 lg:col-span-6">
              {[
                'Speed-Lock Commitment: We deliver your interactive staging link within 7 business days or discount $50 / ৳5,000 off your balance.',
                '30-Day Defect Shield: If anything we built breaks or underperforms in the first 30 days, we fix it free. No invoices, no excuses.',
                'Store Submission Support: For mobile apps, we handle store submission and provide up to 2 rounds of Apple/Google compliance patches included free.',
                '100% Code & Asset Sovereignty: You own 100% of your source code, repo, and design the moment final payment lands.',
              ].map((g) => (
                <li
                  key={g}
                  className="flex items-start gap-3 text-sm leading-relaxed text-paper/80"
                >
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                  {g}
                </li>
              ))}
            </ul>
            <div className="lg:col-span-3 lg:text-right">
              <button
                onClick={() =>
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="group inline-flex items-center gap-3 bg-lime py-2.5 pr-2 pl-6 text-sm font-bold tracking-wide text-ink transition-colors hover:bg-paper"
              >
                Start risk-free
                <span className="flex h-9 w-9 items-center justify-center bg-ink text-lime transition-transform group-hover:rotate-45">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
              <p className="t-label mt-3 text-paper/40">No deposit until you have seen the plan</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
