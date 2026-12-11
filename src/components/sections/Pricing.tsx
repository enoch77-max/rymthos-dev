import { useState, type CSSProperties } from 'react';
import { ArrowRight, Check, Eye, FileText, KeyRound, ShieldCheck } from 'lucide-react';
import type { Currency } from '../../types';
import { listPrice, PLAN_TO_BUILD, type BuildKind } from '../../data/builder';

interface Plan {
  name: string;
  price: number;
  bdtPrice: number;
  days: string;
  bestFor: string;
  features: string[];
  featured?: boolean;
}

const WEB: Plan[] = [
  { name: 'Launch', price: 180, bdtPrice: 20000, days: '5–7 days', bestFor: 'Landing page · Personal brand', features: ['Up to 5 focused sections', 'Mobile-first custom design', 'WhatsApp & contact form', 'Technical SEO + source files'] },
  { name: 'Business Hub', price: 350, bdtPrice: 40000, days: '8–14 days', bestFor: 'Company · Service brand', featured: true, features: ['Up to 12 structured pages', 'Visual CMS or blog editor', 'Booking + lead routing', '30-day defect warranty'] },
  { name: 'Commerce', price: 450, bdtPrice: 50000, days: '10–14 days', bestFor: 'Focused online store', features: ['Catalog & seamless checkout', 'Stripe, bKash & Nagad ready', 'Order & inventory dashboard', 'Automated dispatch alerts'] },
];

const AI: Plan[] = [
  { name: 'AI Concierge', price: 200, bdtPrice: 23000, days: '4–7 days', bestFor: 'FAQs · Lead capture', features: ['Website chat widget', 'Trained on your content', 'Strict guardrails', 'Human handoff included'] },
  { name: 'AI Autopilot', price: 250, bdtPrice: 28000, days: '5–10 days', bestFor: 'Admin · Follow-ups', featured: true, features: ['2–4 connected tools', 'AI summaries + drafts', 'Document extraction', 'Approval checkpoints'] },
  { name: 'AI Receptionist', price: 350, bdtPrice: 40000, days: '7–10 days', bestFor: 'Appointment businesses', features: ['Custom voice + flow', 'Live calendar booking', 'Call summary to your phone', 'Escalation to a person'] },
];

const APPS: Plan[] = [
  { name: 'Mobile MVP', price: 350, bdtPrice: 40000, days: '10–14 days', bestFor: 'Testing one app idea', features: ['Up to 10 agreed screens', 'Flutter app + test build', 'Auth, data & offline basics', 'Store submission guidance'] },
  { name: 'Web App MVP', price: 500, bdtPrice: 55000, days: '10–18 days', bestFor: 'Portal · Dashboard · AI tool', featured: true, features: ['One full user journey', 'Auth, roles, database', 'Live staging environment', 'Deployment + repo handover'] },
  { name: 'Dual Mobile', price: 800, bdtPrice: 90000, days: '14–21 days', bestFor: 'iOS + Android launch', features: ['One shared codebase', 'Push + offline support', 'TestFlight + APK builds', 'Store submission ready'] },
];

const TABS = [
  ['web', 'Websites', WEB],
  ['ai', 'AI & automation', AI],
  ['apps', 'Apps', APPS],
] as const;

const INCLUDED = [
  { icon: FileText, title: 'Fixed scope, in writing', text: 'No hourly meter, no scope creep.' },
  { icon: Eye, title: 'Preview before the balance', text: 'Test the working build first.' },
  { icon: KeyRound, title: 'You own everything', text: 'Code, docs and provider accounts.' },
  { icon: ShieldCheck, title: '30-day defect warranty', text: 'In-scope bugs fixed free.' },
] as const;

export default function Pricing({
  currency = 'USD',
  onCurrencyChange,
  onEstimate,
  onStart,
}: {
  currency?: Currency;
  onCurrencyChange?: (c: Currency) => void;
  onEstimate?: () => void;
  onStart?: (kind: BuildKind, tier: string) => void;
}) {
  const [tab, setTab] = useState<'web' | 'ai' | 'apps'>('web');
  const [localCurrency, setLocalCurrency] = useState<Currency>('USD');
  const active = onCurrencyChange ? currency : localCurrency;
  const plans = TABS.find(([key]) => key === tab)?.[2] ?? WEB;
  const money = (usd: number, bdt: number) =>
    active === 'USD' ? `$${usd}` : `৳${bdt.toLocaleString('en-US')}`;

  return (
    <section id="pricing" className="sec pricing">
      <div className="shell">
        <div className="sec-head" data-reveal>
          <span className="sec-head__left">07 / Starting prices</span>
          <span className="sec-head__right">Fixed · 50/50 · no hidden fees</span>
        </div>
        <div className="head--work" data-reveal>
          <h2 className="t-h2">Clear scope. Clear price.</h2>
          <p className="lede" style={{ maxWidth: '44ch' }}>
            Website, app and AI projects start from a single figure. Your final price is agreed in
            writing before any work begins.
          </p>
        </div>

        <div className="pricing__bar" data-reveal>
          <div className="seg" role="tablist" aria-label="Pricing category">
            {TABS.map(([key, label]) => (
              <button key={key} type="button" role="tab" aria-selected={tab === key} onClick={() => setTab(key)}>
                {label}
              </button>
            ))}
          </div>
          <div className="seg seg--sm" role="group" aria-label="Currency">
            {(['USD', 'BDT'] as const).map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={active === c}
                onClick={() => (onCurrencyChange ? onCurrencyChange(c) : setLocalCurrency(c))}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="plans" key={tab}>
          {plans.map((plan, n) => (
            <article
              key={plan.name}
              className={`plan ${plan.featured ? 'plan--featured' : ''}`}
              style={{ '--i': n } as CSSProperties}
            >
              <div className="plan__top">
                <span className="plan__days">{plan.days}</span>
                {plan.featured && <span className="plan__badge">Balanced scope</span>}
              </div>
              <h3>{plan.name}</h3>
              <p className="plan__fit">{plan.bestFor}</p>
              <div className="plan__price">
                <small>from</small>
                <strong>{money(plan.price, plan.bdtPrice)}</strong>
                <s aria-label="Regular price">
                  {money(listPrice(plan.price), listPrice(plan.bdtPrice))}
                </s>
              </div>
              <ul>
                {plan.features.map((f) => (
                  <li key={f}>
                    <Check size={15} strokeWidth={2.4} aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className={plan.featured ? 'btn btn-ink' : 'btn btn-primary'}
                onClick={() => {
                  const build = PLAN_TO_BUILD[plan.name];
                  if (build) onStart?.(build[0], build[1]);
                  else onEstimate?.();
                }}
              >
                Choose {plan.name} <ArrowRight size={15} aria-hidden />
              </button>
            </article>
          ))}
        </div>

        <ul className="included" data-reveal aria-label="Included in every project">
          {INCLUDED.map((item) => (
            <li key={item.title}>
              <item.icon size={20} strokeWidth={1.6} aria-hidden />
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>

        <div className="pricing__foot" data-reveal>
          <span>
            <b>After launch:</b> manage it yourself, or add a care plan — Shield from $20/month,
            Growth from $60/month.
          </span>
          <button type="button" className="text-link" onClick={onEstimate}>
            Build a custom estimate <ArrowRight size={14} aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
