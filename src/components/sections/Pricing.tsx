import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BUILD_KINDS, CARE_PLANS, money, type BuildKind } from '../../data/builder';
import type { Currency } from '../../types';
import { CurrencySwitch, Reveal } from '../ui/Studio';

function tiers(...ids: BuildKind[]) {
  return ids.flatMap((kind) => {
    const options = BUILD_KINDS.find((definition) => definition.id === kind)?.tiers ?? [];
    return options.map((tier) => ({
      ...tier,
      name: kind === 'webapp' && tier.id === 'mvp' ? 'Web App MVP' : tier.name,
      href: `/builder?kind=${kind}&tier=${tier.id}`,
    }));
  });
}

const PRICING = [
  { label: 'Websites & stores', items: tiers('website', 'store') },
  { label: 'Apps', items: tiers('mobile', 'webapp') },
  { label: 'AI automation', items: tiers('ai') },
  {
    label: 'Care',
    items: CARE_PLANS.map((care) => ({
      ...care,
      days: 'After launch',
      usd: care.monthlyUsd,
      bdt: care.monthlyBdt,
      href: `/builder?care=${care.id}`,
    })),
  },
];

interface Props {
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
}

export default function Pricing({ currency, onCurrencyChange }: Props) {
  const { hash } = useLocation();
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (hash === '#care') setActive(3);
  }, [hash]);

  return (
    <section id="pricing" className="sec pricing" aria-labelledby="pricing-title">
      <div className="shell">
        <Reveal className="intro-row">
          <h2 className="title" id="pricing-title">
            Project <em className="accent-type">pricing</em>
          </h2>
          <CurrencySwitch currency={currency} onChange={onCurrencyChange} />
        </Reveal>
        <div className="tabs" role="group" aria-label="Pricing category">
          {PRICING.map(({ label }, i) => (
            <button
              type="button"
              key={label}
              aria-pressed={active === i}
              id={i === 3 ? 'care' : undefined}
              onClick={() => setActive(i)}
            >
              {label}
              {active === i && (
                <motion.span
                  className="tab-line"
                  layoutId="price-tab"
                  transition={{ type: 'spring', stiffness: 390, damping: 34 }}
                />
              )}
            </button>
          ))}
        </div>
        <div className="price-list" key={active} aria-live="polite">
          {PRICING[active].items.map((item) => (
            <Link className="price-line" key={item.href} to={item.href}>
              <div>
                <h3>{item.name}</h3>
                <span className="mono">{item.days}</span>
              </div>
              <ul>
                {item.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <strong key={currency}>
                {item.usd === 0 ? 'Free' : money(item.usd, item.bdt, currency)}
                {active === 3 && item.usd > 0 && <small>/mo</small>}
              </strong>
              <span className="circle" aria-label="Configure in project builder">
                <ArrowUpRight />
              </span>
            </Link>
          ))}
        </div>
        <div className="pricing-close">
          <p className="body-copy">
            {active === 3
              ? 'Care is optional and billed separately from your project. Choose monthly or annual support in the builder.'
              : 'These are starting prices. We confirm a fixed quote in writing before you pay.'}
          </p>
          <Link to="/builder" className="button button-small">
            Get a custom estimate <ArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
