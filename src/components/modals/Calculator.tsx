import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Globe,
  ShoppingCart,
  Smartphone,
  Code2,
  Check,
  Server,
  Mail,
  Wrench,
  ArrowRight,
  Info,
} from 'lucide-react';
import type { Currency } from '../../types';

type TypeKey = 'website' | 'ecommerce' | 'mobile' | 'webapp';

interface PlanPricing {
  name: string;
  usd: number;
  bdt: number;
}

const TYPES: Record<
  TypeKey,
  { label: string; icon: typeof Globe; blurb: string; plans: PlanPricing[] }
> = {
  website: {
    label: 'Website',
    icon: Globe,
    blurb: 'Brand, portfolio, marketing',
    plans: [
      { name: 'Starter', usd: 179, bdt: 19990 },
      { name: 'Business', usd: 349, bdt: 39990 },
    ],
  },
  ecommerce: {
    label: 'E-Commerce',
    icon: ShoppingCart,
    blurb: 'Online store with payments & dispatch',
    plans: [
      { name: 'Standard Store', usd: 449, bdt: 49990 },
      { name: 'Advanced Commerce', usd: 649, bdt: 74990 },
    ],
  },
  mobile: {
    label: 'Mobile App',
    icon: Smartphone,
    blurb: 'Flutter, React Native, or Kotlin',
    plans: [
      { name: 'Android Only', usd: 349, bdt: 39990 },
      { name: 'iOS Only', usd: 499, bdt: 54990 },
      { name: 'Dual (iOS + Android)', usd: 799, bdt: 89990 },
    ],
  },
  webapp: {
    label: 'Web App',
    icon: Code2,
    blurb: 'Full-Stack / SaaS / DB Setup',
    plans: [
      { name: 'Lean MVP', usd: 899, bdt: 99990 },
      { name: 'Scale Platform', usd: 1599, bdt: 179990 },
    ],
  },
};

const ADDONS: { name: string; usd: number; bdt: number }[] = [
  { name: 'Auto image compression', usd: 49, bdt: 5000 },
  { name: 'WhatsApp & SMS order alerts', usd: 69, bdt: 7500 },
  { name: 'Courier & shipping API dispatch', usd: 69, bdt: 7500 },
  { name: 'Abandoned cart recovery', usd: 99, bdt: 11000 },
  { name: 'Multi-language translation setup', usd: 99, bdt: 11000 },
  { name: 'Live chat widget', usd: 49, bdt: 5000 },
  { name: 'Booking & appointment system', usd: 129, bdt: 14000 },
  { name: 'Extra payment gateway integration', usd: 79, bdt: 8500 },
  { name: 'AI site chatbot assistant', usd: 149, bdt: 16000 },
  { name: 'AI product description writer', usd: 99, bdt: 11000 },
  { name: 'Branding & logo kit', usd: 99, bdt: 11000 },
];

const CARE: { name: string; usd: number; bdt: number; desc: string }[] = [
  { name: 'None', usd: 0, bdt: 0, desc: 'I will manage hosting & updates myself' },
  { name: 'Shield', usd: 19, bdt: 1990, desc: 'Cloud hosting, daily backups, SSL renewals' },
  { name: 'Growth', usd: 59, bdt: 5990, desc: '+ bug fixes, speed tuning & 2h edits/mo' },
];

const getAddonDisplayName = (name: string, curr: 'USD' | 'BDT') => {
  if (name === 'Extra payment gateway integration') {
    return curr === 'USD'
      ? 'Payment gateway (Stripe, PayPal, Apple Pay)'
      : 'পেমেন্ট গেটওয়ে (bKash, Nagad, Rocket, SSLCommerz)';
  }
  if (name === 'Courier & shipping API dispatch') {
    return curr === 'USD'
      ? 'Courier & shipping API (ShipStation, DHL, FedEx)'
      : 'কুরিয়ার এপিআই (Pathao, Steadfast, RedX)';
  }
  return name;
};

interface CalculatorProps {
  onClose: () => void;
  onContact: () => void;
  currency?: Currency;
  onCurrencyChange?: (c: Currency) => void;
}

export default function Calculator({
  onClose,
  onContact,
  currency: externalCurrency,
  onCurrencyChange,
}: CalculatorProps) {
  const [internalCurrency, setInternalCurrency] = useState<Currency>('USD');
  const currency = externalCurrency ?? internalCurrency;
  const setCurrency = onCurrencyChange ?? setInternalCurrency;
  const [type, setType] = useState<TypeKey>('website');
  const [planIdx, setPlanIdx] = useState(0);
  const [addons, setAddons] = useState<number[]>([]);
  const [care, setCare] = useState(1);
  const [hosting, setHosting] = useState(5);
  const [email, setEmail] = useState(false);
  const [billing, setBilling] = useState<'mo' | 'yr'>('mo');

  const toggleAddon = (i: number) =>
    setAddons((a) => (a.includes(i) ? a.filter((x) => x !== i) : [...a, i]));

  const sym = currency === 'USD' ? '$' : '৳';
  const getPrice = (usd: number, bdt: number) => (currency === 'USD' ? usd : bdt);

  const { build, monthly, yearly } = useMemo(() => {
    const selectedPlan = TYPES[type].plans[planIdx] || TYPES[type].plans[0];
    const planCost = getPrice(selectedPlan.usd, selectedPlan.bdt);
    const addonsCost = addons.reduce((s, i) => s + getPrice(ADDONS[i].usd, ADDONS[i].bdt), 0);
    const b = planCost + addonsCost;

    const hostCost = currency === 'USD' ? hosting : hosting * 115;
    const emailCost = email ? (currency === 'USD' ? 6 : 700) : 0;
    const careCost = getPrice(CARE[care].usd, CARE[care].bdt);

    const m = hostCost + emailCost + careCost;
    const domainCost = currency === 'USD' ? 15 : 1800;
    const y = (hostCost + emailCost) * 12 + careCost * 10 + domainCost;

    return { build: b, monthly: m, yearly: y };
  }, [type, planIdx, addons, care, hosting, email, currency]);

  const running = billing === 'mo' ? monthly : yearly;

  return (
    <div className="fixed inset-0 z-[80] overflow-y-auto bg-paper text-ink">
      {/* header */}
      <div className="sticky top-0 z-10 border-b-2 border-ink bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 lg:px-10">
          <button
            onClick={onClose}
            className="group flex items-center gap-2 text-sm font-semibold transition-colors hover:text-red"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to site
          </button>
          <div className="flex items-center gap-3">
            <div className="inline-flex border border-ink bg-card">
              {(['USD', 'BDT'] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  className={`t-label px-3 py-1 transition-colors ${currency === c ? 'bg-red text-white' : 'text-mut hover:text-ink'}`}
                >
                  {c === 'USD' ? '$ USD' : '৳ BDT'}
                </button>
              ))}
            </div>
            <span className="t-display hidden text-lg sm:block">COST CALCULATOR</span>
            <span className="t-label hidden bg-ink px-2 py-1 text-white md:block">
              Estimates only
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-12 lg:grid-cols-12 lg:px-10">
        {/* options */}
        <div className="space-y-12 lg:col-span-7">
          {/* 1 type */}
          <div>
            <Step n="01" t="What are we building?" />
            <div className="grid grid-cols-2 gap-3">
              {(Object.keys(TYPES) as TypeKey[]).map((k) => {
                const T = TYPES[k];
                const active = type === k;
                return (
                  <button
                    key={k}
                    onClick={() => {
                      setType(k);
                      setPlanIdx(0);
                    }}
                    className={`border p-4 text-left transition-all ${
                      active
                        ? 'shadow-[3px_3px_0_0_var(--color-red)] border-ink bg-ink text-white'
                        : 'border-ink bg-card hover:-translate-y-0.5'
                    }`}
                  >
                    <T.icon className={`mb-3 h-5 w-5 ${active ? 'text-white' : 'text-red'}`} />
                    <div className="font-semibold">{T.label}</div>
                    <div className={`mt-0.5 text-xs ${active ? 'text-white/60' : 'text-mut'}`}>
                      {T.blurb}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2 plan */}
          <div>
            <Step n="02" t="Which tier?" />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {TYPES[type].plans.map((p, i) => (
                <button
                  key={p.name}
                  onClick={() => setPlanIdx(i)}
                  className={`border p-4 text-left transition-all ${
                    planIdx === i
                      ? 'shadow-[3px_3px_0_0_var(--color-ink)] border-ink bg-red'
                      : 'border-ink bg-card hover:-translate-y-0.5'
                  }`}
                >
                  <div className="mb-1 text-sm font-semibold">{p.name}</div>
                  <div className="t-display text-xl">
                    {sym}
                    {getPrice(p.usd, p.bdt).toLocaleString()}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 3 addons */}
          <div>
            <Step n="03" t="Anything extra?" hint="optional power-packs" />
            <div className="grid gap-2 sm:grid-cols-2">
              {ADDONS.map((a, i) => {
                const on = addons.includes(i);
                return (
                  <button
                    key={a.name}
                    onClick={() => toggleAddon(i)}
                    className={`group flex items-center gap-3 border px-3.5 py-2.5 text-left transition-all ${
                      on
                        ? 'border-ink bg-ink text-white'
                        : 'border-line-2 bg-card hover:-translate-y-px hover:border-ink'
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center border transition-colors ${
                        on ? 'border-red bg-red' : 'border-mut-2 group-hover:border-ink'
                      }`}
                    >
                      {on && <Check className="h-3 w-3 text-white" strokeWidth={3} />}
                    </span>
                    <span className="flex-1 text-[13px] leading-snug font-medium">
                      {getAddonDisplayName(a.name, currency)}
                    </span>
                    <span
                      className={`t-mono tabular shrink-0 text-[11px] ${on ? 'text-white' : 'text-mut-2'}`}
                    >
                      +{sym}
                      {getPrice(a.usd, a.bdt).toLocaleString()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4 care */}
          <div>
            <Step n="04" t="After-launch care" />
            <div className="grid gap-3 sm:grid-cols-3">
              {CARE.map((c, i) => (
                <button
                  key={c.name}
                  onClick={() => setCare(i)}
                  className={`border p-4 text-left transition-all ${
                    care === i
                      ? 'shadow-[3px_3px_0_0_var(--color-ink)] border-ink bg-ink text-white'
                      : 'border-ink bg-card hover:-translate-y-0.5'
                  }`}
                >
                  <Wrench className={`mb-2 h-4 w-4 ${care === i ? 'text-white' : 'text-red'}`} />
                  <div className="flex items-baseline gap-1.5 text-sm font-semibold">
                    {c.name}{' '}
                    {c.usd > 0 && (
                      <span className="t-mono text-xs text-red">
                        {sym}
                        {getPrice(c.usd, c.bdt).toLocaleString()}/mo
                      </span>
                    )}
                  </div>
                  <div className={`mt-1 text-[11px] ${care === i ? 'text-white/60' : 'text-mut'}`}>
                    {c.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 5 running */}
          <div>
            <Step n="05" t="Running costs" hint="infrastructure at provider cost" />
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    v: 5,
                    l: 'Managed basic cloud',
                    d: currency === 'USD' ? '~$5/mo for sites' : '~৳550/mo',
                  },
                  {
                    v: 25,
                    l: 'Pro scalable cloud',
                    d: currency === 'USD' ? '~$25/mo for stores & apps' : '~৳2,800/mo',
                  },
                ].map((h) => (
                  <button
                    key={h.v}
                    onClick={() => setHosting(h.v)}
                    className={`border p-4 text-left transition-all ${
                      hosting === h.v
                        ? 'shadow-[3px_3px_0_0_var(--color-ink)] border-ink bg-red'
                        : 'border-ink bg-card hover:-translate-y-0.5'
                    }`}
                  >
                    <Server className="mb-2 h-4 w-4" />
                    <div className="text-sm font-semibold">{h.l}</div>
                    <div className="mt-0.5 text-[11px] text-mut">{h.d}</div>
                  </button>
                ))}
              </div>
              <button
                onClick={() => setEmail(!email)}
                className={`flex w-full items-center justify-between border-2 p-4 transition-all ${
                  email ? 'border-ink bg-ink text-white' : 'border-line-2 bg-card hover:border-ink'
                }`}
              >
                <span className="flex items-center gap-3 text-sm font-medium">
                  <Mail className={`h-4 w-4 ${email ? 'text-white' : 'text-red'}`} />
                  Business email (you@yourbrand.com)
                </span>
                <span className="t-mono text-xs">
                  {currency === 'USD' ? '+~$6/seat/mo' : '+~৳700/seat/mo'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* summary */}
        <div className="lg:col-span-5">
          <div className="shadow-[3px_3px_0_0_var(--color-red)] border border-ink bg-ink p-8 text-white lg:sticky lg:top-24">
            <div className="t-label mb-6 text-white/50">YOUR ESTIMATE ({currency})</div>

            <div className="mb-1 flex items-end justify-between">
              <span className="text-sm text-white/60">One-time build</span>
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={build}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="t-display text-4xl text-white lg:text-5xl"
                >
                  {sym}
                  {build.toLocaleString()}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="mb-6 text-[11px] text-white/40">
              {TYPES[type].plans[planIdx]?.name} {TYPES[type].label}
              {addons.length > 0 && ` + ${addons.length} add-on${addons.length > 1 ? 's' : ''}`}
            </div>

            <div className="mb-6 border-t border-dashed border-paper/20 pt-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-white/60">Running costs</span>
                <div className="inline-flex border border-paper/20">
                  {(['mo', 'yr'] as const).map((b) => (
                    <button
                      key={b}
                      onClick={() => setBilling(b)}
                      className={`t-label px-3 py-1.5 transition-colors ${billing === b ? 'bg-paper text-ink' : 'text-white/50'}`}
                    >
                      {b === 'mo' ? 'Monthly' : 'Yearly'}
                    </button>
                  ))}
                </div>
              </div>
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={`${running}-${billing}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="t-display block text-right text-3xl text-white lg:text-4xl"
                >
                  {sym}
                  {Math.round(running).toLocaleString()}
                  <span className="text-base text-white/50">/{billing}</span>
                </motion.span>
              </AnimatePresence>
              <div className="mt-2 space-y-1 text-[11px] text-white/40">
                <div>
                  Hosting + Care {CARE[care].usd > 0 && '(includes 2 months free on yearly)'}
                </div>
                {billing === 'yr' && <div>Includes domain registration at cost</div>}
              </div>
            </div>

            <button
              onClick={onContact}
              className="group flex w-full items-center justify-center gap-3 bg-red py-3.5 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-red hover:text-ink"
            >
              Get my exact quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <div className="mt-5 flex gap-2 text-[11px] leading-relaxed text-white/40">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              Estimates only. Your final quote is fixed in writing before we build. Zero surprise
              fees, ever.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Step({ n, t, hint }: { n: string; t: string; hint?: string }) {
  return (
    <div className="mb-4 flex items-baseline gap-3">
      <span className="t-mono text-xs text-red">{n}</span>
      <h3 className="t-display text-2xl">{t}</h3>
      {hint && <span className="t-label text-mut-2">· {hint}</span>}
    </div>
  );
}
