import {
  AppWindow,
  Bot,
  Check,
  PanelsTopLeft,
  PencilLine,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';
import { BUILD_KINDS, money, type BuildKind, type Tier } from '../../data/builder';
import type { Currency } from '../../types';

const icons = {
  website: PanelsTopLeft,
  ai: Bot,
  store: ShoppingBag,
  mobile: Smartphone,
  webapp: AppWindow,
  other: PencilLine,
};

export default function TypeStep({
  currency,
  kind,
  tiers,
  tierId,
  otherNote,
  onKind,
  onTier,
  onOtherNote,
}: {
  currency: Currency;
  kind: BuildKind;
  tiers: Tier[];
  tierId: string;
  otherNote: string;
  onKind: (k: BuildKind) => void;
  onTier: (id: string) => void;
  onOtherNote: (v: string) => void;
}) {
  const active = BUILD_KINDS.find((k) => k.id === kind) ?? BUILD_KINDS[0];

  return (
    <>
      <div className="bd-kinds" role="radiogroup" aria-label="Project type">
        {BUILD_KINDS.map((k) => {
          const on = k.id === kind;
          const from = k.tiers[0];
          const Icon = icons[k.id];
          return (
            <button
              key={k.id}
              type="button"
              role="radio"
              tabIndex={on ? 0 : -1}
              aria-checked={on}
              onClick={() => onKind(k.id)}
              className={`bd-kind tone-${k.tone} ${on ? 'is-on' : ''}`}
            >
              <Icon size={23} strokeWidth={1.7} />
              <span className="bd-kind__copy">
                <strong>{k.label}</strong>
                <small>
                  {from ? `From ${money(from.usd, from.bdt, currency)}` : 'Custom quote'}
                </small>
              </span>
              <span className="bd-kind__check" aria-hidden>
                {on && <Check size={13} strokeWidth={3.2} />}
              </span>
            </button>
          );
        })}
      </div>

      {active.id === 'other' ? (
        <label className="bd-other">
          Describe your project
          <textarea
            rows={4}
            value={otherNote}
            onChange={(e) => onOtherNote(e.target.value)}
            placeholder="What it is, who uses it, and the one thing it must do really well."
          />
        </label>
      ) : (
        <div className="bd-tiers" role="radiogroup" aria-label={`${active.label} packages`}>
          <h3>Choose a package</h3>
          {tiers.map((t) => {
            const on = t.id === tierId;
            return (
              <button
                key={t.id}
                type="button"
                role="radio"
                tabIndex={on ? 0 : -1}
                aria-checked={on}
                onClick={() => onTier(t.id)}
                className={`bd-tier ${on ? 'is-on' : ''}`}
              >
                <span className="bd-tier__head">
                  <span className="bd-kind__check" aria-hidden>
                    {on && <Check size={13} strokeWidth={3} />}
                  </span>
                  <strong>{t.name}</strong>
                  <span className="bd-tier__days">{t.days}</span>
                </span>
                <ul>
                  {t.lines.map((line) => (
                    <li key={line}>
                      <Check size={13} strokeWidth={2.4} aria-hidden />
                      {line}
                    </li>
                  ))}
                </ul>
                <span className="bd-tier__price">
                  <strong>{money(t.usd, t.bdt, currency)}</strong>
                </span>
              </button>
            );
          })}
        </div>
      )}
    </>
  );
}
