import { Check } from 'lucide-react';
import { BUILDER_ADDONS, money, type BuildKind } from '../../data/builder';
import type { Currency } from '../../types';

export default function AddonsStep({
  kind,
  currency,
  picked,
  onToggle,
}: {
  kind: BuildKind;
  currency: Currency;
  picked: string[];
  onToggle: (id: string) => void;
}) {
  const list = BUILDER_ADDONS.filter((a) => a.kinds.includes(kind));
  if (!list.length) return null;

  return (
    <div className="bd-addons">
      {list.map((a) => {
        const on = picked.includes(a.id);
        return (
          <button
            key={a.id}
            type="button"
            aria-pressed={on}
            onClick={() => onToggle(a.id)}
            className={`bd-addon ${on ? 'is-on' : ''}`}
          >
            <span className="bd-addon__tick" aria-hidden>
              {on && <Check size={12} strokeWidth={3.2} />}
            </span>
            <span className="bd-addon__copy">
              <strong>{a.name}</strong>
              <small>{a.note}</small>
            </span>
            <span className="bd-addon__price">
              <strong>+{money(a.usd, a.bdt, currency)}</strong>
            </span>
          </button>
        );
      })}
    </div>
  );
}
