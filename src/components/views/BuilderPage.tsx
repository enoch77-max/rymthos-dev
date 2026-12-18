import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Currency, LegalDoc } from '../../types';
import { EMAIL, WA_NUMBER } from '../../lib/lead';
import { deliverBrief } from '../../lib/sendBrief';
import TypeStep from '../builder/TypeStep';
import QuestionsStep from '../builder/QuestionsStep';
import AddonsStep from '../builder/AddonsStep';
import HostingStep from '../builder/HostingStep';
import CareStep from '../builder/CareStep';
import SendStep, { type SendForm } from '../builder/SendStep';
import EstimateSheet, { type SheetGroup } from '../builder/EstimateSheet';
import { CurrencySwitch } from '../ui/Studio';
import { OFFERS } from '../../data/offers';
import {
  BUILD_KINDS,
  BUILDER_ADDONS,
  CARE_PLANS,
  HOST_PLANS,
  SCOPE_QUESTIONS,
  MANAGED_FEE_USD,
  MANAGED_FEE_BDT,
  DIRECT_FEE_USD,
  DIRECT_FEE_BDT,
  budgetForUsd,
  money,
  OFFER_TO_BUILD,
  type BuildKind,
  type HostingKind,
  type PurchaseMode,
  type Tier,
} from '../../data/builder';

const CONTACT_TYPE: Record<BuildKind, string> = {
  website: 'Website',
  ai: 'AI System',
  store: 'E-Commerce',
  mobile: 'Mobile App',
  webapp: 'Web App',
  other: 'Other',
};

const KIND_SYNONYMS: Record<string, BuildKind> = {
  website: 'website',
  site: 'website',
  landing: 'website',
  portfolio: 'website',
  ai: 'ai',
  automation: 'ai',
  store: 'store',
  ecommerce: 'store',
  'e-commerce': 'store',
  mobile: 'mobile',
  app: 'mobile',
  webapp: 'webapp',
  'web-app': 'webapp',
  saas: 'webapp',
  other: 'other',
};

/** ?kind=store&tier=starter (also accepts ?type= and a #hash). */
function readPreselect(search: string, hash: string): { kind?: BuildKind; tierId: string } {
  const q = new URLSearchParams(search);
  const raw = (q.get('kind') || q.get('type') || hash.replace('#', '')).toLowerCase();
  return { kind: KIND_SYNONYMS[raw], tierId: q.get('tier') || q.get('plan') || '' };
}

const STEPS = [
  { label: 'Project', title: 'What are you building?' },
  { label: 'Details', title: 'A few details' },
  { label: 'Add-ons', title: 'Choose optional extras' },
  { label: 'Hosting', title: 'Where will it run?' },
  { label: 'Care', title: 'Support after launch' },
  { label: 'Send', title: 'Review and send' },
];
const LAST = STEPS.length - 1;

function moveSelection(event: KeyboardEvent<HTMLElement>) {
  const { key, target } = event;
  if (!(target instanceof HTMLButtonElement) || target.getAttribute('role') !== 'radio') return;
  const delta =
    key === 'ArrowDown' || key === 'ArrowRight'
      ? 1
      : key === 'ArrowUp' || key === 'ArrowLeft'
        ? -1
        : 0;
  if (!delta) return;
  const group = target.closest('[role=radiogroup]');
  if (!group) return;
  event.preventDefault();
  const buttons = Array.from(group.querySelectorAll<HTMLButtonElement>('button[role=radio]'));
  const next = buttons[(buttons.indexOf(target) + delta + buttons.length) % buttons.length];
  next.focus();
  next.click();
}

export default function BuilderPage({
  currency,
  onCurrencyChange,
  onBackHome,
  onOpenLegal,
}: {
  currency: Currency;
  onCurrencyChange: (value: Currency) => void;
  onBackHome: () => void;
  onOpenLegal?: (doc: LegalDoc) => void;
}) {
  const location = useLocation();

  const [kind, setKind] = useState<BuildKind>('website');
  const [tierId, setTierId] = useState('');
  const [extraTier, setExtraTier] = useState<Tier | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [otherNote, setOtherNote] = useState('');
  const [addons, setAddons] = useState<string[]>([]);
  const [hostKind, setHostKind] = useState<HostingKind>('none');
  const [planId, setPlanId] = useState('business');
  const [years, setYears] = useState(1);
  const [mode, setMode] = useState<PurchaseMode>('managed');
  const [careId, setCareId] = useState('self');
  const [careAnnual, setCareAnnual] = useState(true);

  const [active, setActive] = useState(0);
  const [form, setForm] = useState<SendForm>({ name: '', email: '', note: '' });
  const [hp, setHp] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'fallback'>('idle');

  // Apply a deep-linked package after mount (keeps server and client markup identical).
  useEffect(() => {
    const pre = readPreselect(location.search, location.hash);
    const params = new URLSearchParams(location.search);
    const offer = OFFERS.find((item) => item.id === params.get('offer'));
    const host = HOST_PLANS.find((item) => item.id === params.get('host'));
    const care = CARE_PLANS.find((item) => item.id === params.get('care'));
    setKind(offer ? OFFER_TO_BUILD[offer.id][0] : (pre.kind ?? 'website'));
    setTierId(offer?.id ?? pre.tierId);
    setExtraTier(
      offer
        ? {
            id: offer.id,
            name: offer.name,
            days: offer.days,
            usd: offer.usd,
            bdt: offer.bdt,
            lines: offer.features.map(([line]) => line),
          }
        : null
    );
    if (host) {
      setHostKind(host.kind);
      setPlanId(host.id);
      setActive(3);
    }
    if (care) {
      setCareId(care.id);
      setCareAnnual(false);
      setActive(4);
    }
    setAnswers({});
    setAddons([]);
  }, [location.search, location.hash]);

  const kindDef = BUILD_KINDS.find((k) => k.id === kind) ?? BUILD_KINDS[0];
  const tiers =
    extraTier && OFFER_TO_BUILD[extraTier.id][0] === kind
      ? [
          extraTier,
          ...kindDef.tiers.filter((item) => item.id !== extraTier.id && item.usd !== extraTier.usd),
        ]
      : kindDef.tiers;
  const tier = tiers.find((t) => t.id === tierId) ?? tiers[0];
  const pickedAddons = useMemo(
    () => BUILDER_ADDONS.filter((a) => addons.includes(a.id) && a.kinds.includes(kind)),
    [addons, kind]
  );
  const kindPlans = HOST_PLANS.filter((p) => p.kind === hostKind);
  const hostPlan =
    hostKind === 'none' ? undefined : (kindPlans.find((p) => p.id === planId) ?? kindPlans[0]);
  const carePlan = CARE_PLANS.find((c) => c.id === careId) ?? CARE_PLANS[0];
  const M = (usd: number, bdt: number) => money(usd, bdt, currency);

  /* ------------------------------- navigation ------------------------------- */
  const goTo = (i: number) => {
    if (status !== 'sending') setActive(i);
  };
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    const id = requestAnimationFrame(() => {
      const title = document.getElementById('step-title');
      title?.focus({ preventScroll: true });
      document.getElementById('builder-steps')?.scrollIntoView({ block: 'start' });
    });
    return () => cancelAnimationFrame(id);
  }, [active]);

  /* -------------------------------- selection ------------------------------- */
  const pickKind = (k: BuildKind) => {
    if (k === kind) return;
    setKind(k);
    setTierId('');
    setAnswers({});
    setAddons([]);
  };
  const pickHostKind = (k: HostingKind) => {
    setHostKind(k);
    const first = HOST_PLANS.find((p) => p.kind === k);
    if (first) {
      setPlanId(first.id);
      setYears(1);
    }
  };
  const pickPlan = (id: string) => {
    const p = HOST_PLANS.find((x) => x.id === id);
    setPlanId(id);
    if (p && !p.terms.includes(years)) setYears(p.terms[0]);
  };

  /* --------------------------------- pricing -------------------------------- */
  const t = useMemo(() => {
    const build = tier?.usd ?? 0;
    const buildBdt = tier?.bdt ?? 0;
    const addUsd = pickedAddons.reduce((s, a) => s + a.usd, 0);
    const addBdt = pickedAddons.reduce((s, a) => s + a.bdt, 0);
    const project = build + addUsd;
    const projectBdt = buildBdt + addBdt;

    const feeTable =
      mode === 'managed' ? [MANAGED_FEE_USD, MANAGED_FEE_BDT] : [DIRECT_FEE_USD, DIRECT_FEE_BDT];
    const feeUsd = hostPlan ? feeTable[0][hostPlan.kind] : 0;
    const feeBdt = hostPlan ? feeTable[1][hostPlan.kind] : 0;
    const hostUsd = hostPlan ? hostPlan.monthlyUsd * 12 * years : 0;
    const hostBdt = hostPlan ? hostPlan.monthlyBdt * 12 * years : 0;
    const viaStudio = hostPlan && mode === 'managed';
    const hostInTotal = viaStudio ? hostUsd : 0;
    const hostInTotalBdt = viaStudio ? hostBdt : 0;

    const total = project + feeUsd + hostInTotal;
    const totalBdt = projectBdt + feeBdt + hostInTotalBdt;
    const half = Math.round(project / 2);
    const halfBdt = Math.round(projectBdt / 2);
    return {
      build,
      buildBdt,
      project,
      projectBdt,
      feeUsd,
      feeBdt,
      hostUsd,
      hostBdt,
      total,
      totalBdt,
      due: half + feeUsd + hostInTotal,
      dueBdt: halfBdt + feeBdt + hostInTotalBdt,
      balance: project - half,
      balanceBdt: projectBdt - halfBdt,
      care: careAnnual ? carePlan.annualUsd : carePlan.monthlyUsd,
      careBdt: careAnnual ? carePlan.annualBdt : carePlan.monthlyBdt,
    };
  }, [tier, pickedAddons, hostPlan, years, mode, carePlan, careAnnual]);

  const hostLabel = hostPlan
    ? `${hostPlan.name} ${hostPlan.kind === 'vps' ? '' : 'hosting'}`.trim()
    : '';
  const careUnit = careAnnual ? '/yr' : '/mo';
  const totalText = tier
    ? M(t.total, t.totalBdt)
    : t.total
      ? `Quote + ${M(t.total, t.totalBdt)}`
      : 'Custom quote';

  /* ---------------------------------- brief --------------------------------- */
  const briefMessage = () => {
    const answered = SCOPE_QUESTIONS[kind]
      .filter((q) => answers[q.id])
      .map((q) => `- ${q.label}: ${answers[q.id]}`);
    return [
      `PROJECT: ${kindDef.label}, ${tier ? `${tier.name} (${M(t.build, t.buildBdt)}, ${tier.days})` : 'custom scope'}`,
      kind === 'other' && otherNote ? `Description: ${otherNote}` : '',
      answered.length ? `Scope:\n${answered.join('\n')}` : '',
      pickedAddons.length
        ? `Add-ons:\n${pickedAddons.map((a) => `- ${a.name} (+${M(a.usd, a.bdt)})`).join('\n')}`
        : 'Add-ons: none',
      hostPlan
        ? `Hosting: ${hostLabel}, ${years} yr, ${M(t.hostUsd, t.hostBdt)} at provider rate (${mode === 'managed' ? 'arranged by the studio' : 'bought directly by me'}) + ${M(t.feeUsd, t.feeBdt)} ${mode === 'managed' ? 'setup' : 'deployment'}`
        : 'Hosting: I have my own',
      `Care: ${carePlan.name}${carePlan.monthlyUsd > 0 ? `, ${M(t.care, t.careBdt)}${careUnit}` : ' (free)'}`,
      `One-time total: ${totalText}`,
      tier
        ? `Due to start: ${M(t.due, t.dueBdt)}. After preview approval: ${M(t.balance, t.balanceBdt)}`
        : '',
      form.note ? `\nNote: ${form.note}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const directBrief = () => [form.name, form.email, briefMessage()].filter(Boolean).join('\n');
  const whatsapp = () =>
    window.open(
      `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Hello Rymthos, here is my project brief:\n\n${directBrief()}`)}`,
      '_blank',
      'noopener,noreferrer'
    );
  const email = () => {
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Project: ${kindDef.label}`)}&body=${encodeURIComponent(directBrief())}`;
  };

  const submit = async () => {
    if (status === 'sending' || hp) return;
    setStatus('sending');
    const delivered = await deliverBrief({
      name: form.name,
      email: form.email,
      type: CONTACT_TYPE[kind],
      budget: t.project ? budgetForUsd(t.project) : 'Not sure yet',
      message: briefMessage(),
    });
    setStatus(delivered ? 'sent' : 'fallback');
    window.scrollTo(0, 0);
  };

  const projectName = tier ? `${kindDef.label}: ${tier.name}` : 'Custom project';
  const recap: [string, string][] = [
    ['Project', projectName],
    ['Details', kind === 'other' ? otherNote : Object.values(answers).filter(Boolean).join(', ')],
    ['Add-ons', pickedAddons.map((addon) => addon.name).join(', ')],
    ['Hosting', hostPlan ? `${hostLabel}, ${years} yr (${mode})` : 'My own hosting'],
    [
      'Care',
      carePlan.monthlyUsd ? `${carePlan.name}, ${M(t.care, t.careBdt)}${careUnit}` : 'Self-serve',
    ],
    ['One-time total', totalText],
    ['Due to start', tier ? M(t.due, t.dueBdt) : 'To be confirmed'],
  ];

  /* ------------------------------- price sheet ------------------------------ */
  const groups: SheetGroup[] = [];
  {
    const projectLines = [];
    if (tier)
      projectLines.push({
        label: tier.name,
        detail: `${kindDef.label} · ${tier.days}`,
        price: M(t.build, t.buildBdt),
      });
    else
      projectLines.push({
        label: 'Custom project',
        detail: 'Quoted after we read your brief',
        price: 'Quote',
      });
    pickedAddons.forEach((a) =>
      projectLines.push({
        label: a.name,
        detail: 'Add-on · one-time',
        price: `+${M(a.usd, a.bdt)}`,
      })
    );
    groups.push({ title: 'Project', lines: projectLines });
    if (hostPlan) {
      groups.push({
        title: 'Hosting',
        lines: [
          {
            label: hostLabel,
            detail: `${years} ${years === 1 ? 'year' : 'years'} prepaid · ${mode === 'managed' ? 'provider rate, no markup' : 'you pay Hostinger directly'}`,
            price: mode === 'managed' ? M(t.hostUsd, t.hostBdt) : `${M(t.hostUsd, t.hostBdt)}*`,
          },
          {
            label: mode === 'managed' ? 'Setup & renewal tracking' : 'Deployment',
            detail: 'One-time',
            price: M(t.feeUsd, t.feeBdt),
          },
        ],
      });
    }
    if (carePlan.monthlyUsd > 0) {
      groups.push({
        title: 'After launch',
        lines: [
          {
            label: carePlan.name,
            detail: careAnnual ? 'Billed yearly' : 'Billed monthly',
            price: `${M(t.care, t.careBdt)}${careUnit}`,
          },
        ],
      });
    }
    if (tier) {
      const schedule = [
        {
          label: 'Due to start',
          detail: !hostPlan
            ? '50% of the project'
            : mode === 'managed'
              ? '50% of the project + hosting & setup'
              : '50% of the project + deployment',
          price: M(t.due, t.dueBdt),
          strong: true,
        },
        {
          label: 'After you approve the preview',
          detail: 'Remaining 50%',
          price: M(t.balance, t.balanceBdt),
        },
      ];
      if (hostPlan && mode === 'direct')
        schedule.push({
          label: '* Paid to Hostinger',
          detail: 'In your own account, not to us',
          price: M(t.hostUsd, t.hostBdt),
        });
      groups.push({ title: 'When you pay', lines: schedule });
    }
  }

  const sheetNote = [
    tier ? `${M(t.due, t.dueBdt)} to start` : '',
    carePlan.monthlyUsd > 0 ? `+ ${M(t.care, t.careBdt)}${careUnit} care` : '',
  ]
    .filter(Boolean)
    .join(' · ');

  /* --------------------------------- success -------------------------------- */
  if (status === 'sent' || status === 'fallback') {
    return (
      <div className="bd-page">
        <div className="bd-wrap bd-done">
          {status === 'sent' && <Check size={42} aria-hidden />}
          <h1 className="title">
            {status === 'sent' ? 'Project received.' : 'Send your brief directly.'}
          </h1>
          <p className="body-copy" role="status">
            {status === 'sent'
              ? `Thanks, ${form.name}. Expect a written scope and fixed quote within one business day.`
              : 'We could not deliver your brief. You can still send all your selections by WhatsApp or email.'}
          </p>
          <dl className="bd-send__recap">
            <div>
              <dt>Project</dt>
              <dd>{projectName}</dd>
            </div>
            <div>
              <dt>One-time total</dt>
              <dd>{totalText}</dd>
            </div>
            {tier && (
              <div>
                <dt>Due to start</dt>
                <dd>{M(t.due, t.dueBdt)}</dd>
              </div>
            )}
          </dl>
          {status === 'sent' && (
            <ol className="bd-done__next">
              <li>
                <b>1</b>We read your brief and confirm the scope in writing.
              </li>
              <li>
                <b>2</b>You approve the fixed quote. No payment before that.
              </li>
              <li>
                <b>3</b>50% starts the build. The rest is due after you test the preview.
              </li>
            </ol>
          )}
          <div className="bd-done__actions">
            <button type="button" className="button button-small" onClick={onBackHome}>
              <ArrowLeft size={14} aria-hidden /> Back to home
            </button>
            <button type="button" className="inline-action" onClick={whatsapp}>
              WhatsApp <ArrowUpRight aria-hidden />
            </button>
            <button type="button" className="inline-action" onClick={email}>
              Email <ArrowUpRight aria-hidden />
            </button>
            <button type="button" className="inline-action" onClick={() => setStatus('idle')}>
              Edit project
            </button>
          </div>
        </div>
      </div>
    );
  }

  const stepBody = (i: number) => {
    switch (i) {
      case 0:
        return (
          <TypeStep
            currency={currency}
            kind={kind}
            tiers={tiers}
            tierId={tier?.id ?? ''}
            otherNote={otherNote}
            onKind={pickKind}
            onTier={setTierId}
            onOtherNote={setOtherNote}
          />
        );
      case 1:
        return SCOPE_QUESTIONS[kind].length ? (
          <QuestionsStep
            kind={kind}
            answers={answers}
            onAnswer={(id, v) => setAnswers((p) => ({ ...p, [id]: v }))}
          />
        ) : (
          <p className="bd-hint">
            Your description in step 1 covers this. Add anything else in the note on the last step.
          </p>
        );
      case 2:
        return BUILDER_ADDONS.some((a) => a.kinds.includes(kind)) ? (
          <AddonsStep
            kind={kind}
            currency={currency}
            picked={addons}
            onToggle={(id) =>
              setAddons((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))
            }
          />
        ) : (
          <p className="bd-hint">
            For a custom project we will suggest relevant add-ons in the quote.
          </p>
        );
      case 3:
        return (
          <HostingStep
            currency={currency}
            kind={hostKind}
            planId={hostPlan?.id ?? planId}
            years={years}
            mode={mode}
            onKind={pickHostKind}
            onPlan={pickPlan}
            onYears={setYears}
            onMode={setMode}
          />
        );
      case 4:
        return (
          <CareStep
            currency={currency}
            planId={careId}
            annual={careAnnual}
            onPlan={setCareId}
            onBilling={setCareAnnual}
          />
        );
      default:
        return (
          <SendStep
            form={form}
            recap={recap.filter(([, value]) => !!value)}
            sending={status === 'sending'}
            honeypot={hp}
            onHoneypot={setHp}
            onChange={(patch) => setForm((f) => ({ ...f, ...patch }))}
            onSubmit={submit}
            onOpenLegal={onOpenLegal}
          />
        );
    }
  };

  return (
    <div className="bd-page shell" data-review={active === LAST}>
      <header className="bd-header">
        <div>
          <h1 className="title">
            Project <em className="accent-type">builder</em>
          </h1>
          <p className="body-copy">Choose what you need. Your estimate updates as you go.</p>
        </div>
        <CurrencySwitch currency={currency} onChange={onCurrencyChange} />
      </header>

      <nav className="bd-prog" id="builder-steps" aria-label="Builder steps">
        {STEPS.map((step, i) => (
          <button
            key={step.label}
            type="button"
            disabled={status === 'sending'}
            onClick={() => goTo(i)}
            aria-current={i === active ? 'step' : undefined}
            data-complete={i < active}
          >
            <span className="step-number" aria-hidden="true">
              {i < active ? <Check size={15} /> : `0${i + 1}`}
            </span>
            {step.label}
            {i === active && <motion.span layoutId="builder-position" className="tab-line" />}
          </button>
        ))}
      </nav>

      <div className="bd-layout">
        <section
          className="bd-step"
          aria-labelledby="step-title"
          key={active}
          onKeyDown={moveSelection}
        >
          <h2 id="step-title" tabIndex={-1}>
            {STEPS[active].title}
          </h2>
          {stepBody(active)}
          <div className="bd-nav">
            {active > 0 && (
              <button type="button" className="back-link" onClick={() => goTo(active - 1)}>
                <ArrowLeft aria-hidden /> Back
              </button>
            )}
            {active < LAST && (
              <button
                type="button"
                className="button button-small"
                onClick={() => goTo(active + 1)}
              >
                Continue to {STEPS[active + 1].label.toLowerCase()} <ArrowRight aria-hidden />
              </button>
            )}
          </div>
        </section>
        <EstimateSheet
          groups={groups}
          totalLabel="One-time total"
          total={totalText}
          note={sheetNote || undefined}
          primaryLabel={
            active === LAST
              ? status === 'sending'
                ? 'Sending...'
                : 'Send my project'
              : 'Review & send'
          }
          onPrimary={() => {
            if (active === LAST)
              (document.getElementById('bd-send-form') as HTMLFormElement | null)?.requestSubmit();
            else goTo(LAST);
          }}
          onWhatsApp={whatsapp}
          onEmail={email}
        />
      </div>
    </div>
  );
}
