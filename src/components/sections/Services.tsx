import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { Currency } from '../../types';
import { BUILD_KINDS, type BuildKind } from '../../data/builder';

const ORDER: BuildKind[] = ['website', 'store', 'mobile', 'webapp', 'ai', 'other'];

export default function Services({
  currency = 'USD',
  onStart,
  onNavigateServices,
}: {
  currency?: Currency;
  onStart?: (kind: BuildKind) => void;
  onNavigateServices?: () => void;
}) {
  const kinds = ORDER.map((id) => BUILD_KINDS.find((k) => k.id === id)).filter(
    (k): k is (typeof BUILD_KINDS)[number] => Boolean(k)
  );

  return (
    <section id="services" className="sec sv">
      <div className="shell">
        <div className="sec-head" data-reveal>
          <span className="sec-head__left">02 / What you can build</span>
          <span className="sec-head__right">Starting scope · no hourly billing</span>
        </div>
        <div className="head--work" data-reveal>
          <h2 className="t-h2">
            One studio. Every layer — <em>priced before you commit.</em>
          </h2>
          <p className="lede" style={{ maxWidth: '44ch' }}>
            Design, front-end, back-end, mobile and AI — one accountable team. Configure in the
            builder and the price updates live.
          </p>
        </div>

        <div className="sv__index" data-reveal>
          {kinds.map((kind, n) => {
            const isOther = kind.id === 'other';
            const tiers = kind.tiers ?? [];
            const cheapest = tiers.length ? tiers.reduce((a, b) => (b.usd < a.usd ? b : a)) : undefined;
            const price = cheapest
              ? currency === 'USD'
                ? `$${cheapest.usd}`
                : `৳${cheapest.bdt.toLocaleString('en-US')}`
              : null;
            const bullets = (cheapest?.lines ?? []).slice(0, 3);
            return (
              <button
                key={kind.id}
                type="button"
                className="sv-row"
                onClick={() => onStart?.(kind.id)}
                aria-label={
                  isOther
                    ? 'Describe a custom project in the builder'
                    : `Configure a ${kind.label} project, starting from ${price ?? 'custom scope'}`
                }
              >
                <span className="sv-row__n">{String(n + 1).padStart(2, '0')}</span>
                <span style={{ minWidth: 0 }}>
                  <span className="sv-row__top">
                    <h3>{isOther ? 'Something else' : kind.label}</h3>
                    <span className="sv-row__go" aria-hidden>
                      <ArrowUpRight size={17} />
                    </span>
                  </span>
                  <span className="sv-row__line">
                    {isOther ? 'Describe it in your own words — we scope it honestly.' : kind.line}
                  </span>
                  <span className="sv-row__meta">
                    <span className="sv-row__price">
                      {isOther ? 'Custom scope' : price ? `From ${price}` : 'Custom scope'}
                    </span>
                    {cheapest && <span>{cheapest.days}</span>}
                  </span>
                  {bullets.length > 0 ? (
                    <span className="sv-row__chips">
                      {bullets.map((b) => (
                        <span key={b}>{b}</span>
                      ))}
                    </span>
                  ) : null}
                </span>
              </button>
            );
          })}
          <div
            className="sv-row__more"
            style={{ '--d': '.06s' } as CSSProperties}
            data-reveal="fade"
          >
            <button type="button" className="text-link" onClick={onNavigateServices}>
              Browse the full service &amp; add-on catalogue <ArrowRight size={14} aria-hidden />
            </button>
            <span style={{ color: 'var(--color-mut-2)', fontSize: '0.8125rem' }}>
              Prices shown are starting points — final quote agreed in writing.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
