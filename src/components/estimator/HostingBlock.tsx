import { useState } from 'react';
import { ArrowUpRight, Cloud, Server } from 'lucide-react';
import type { Currency } from '../../types';
import {
  DIRECT_DEPLOY_FEE_BDT,
  DIRECT_DEPLOY_FEE_USD,
  HOSTINGER_AFFILIATE_URL,
  HOSTINGER_WEB_PARTNER_ACTIVE,
  HOSTINGER_VPS_PARTNER_ACTIVE,
  HOSTINGER_VPS_URL,
  INFRA_PLANS,
  MANAGED_SERVICE_FEE_BDT,
  MANAGED_SERVICE_FEE_USD,
  money,
  money2,
  type InfraKind,
} from '../../data/estimate';

export default function HostingBlock({
  currency,
  onEstimate,
}: {
  currency: Currency;
  onEstimate?: () => void;
}) {
  const [kind, setKind] = useState<InfraKind>('shared');
  const [mode, setMode] = useState<'managed' | 'direct'>('managed');
  const plans = INFRA_PLANS.filter((p) => p.kind === kind);
  const managedFee = money(MANAGED_SERVICE_FEE_USD[kind], MANAGED_SERVICE_FEE_BDT[kind], currency);
  const directFee = money(DIRECT_DEPLOY_FEE_USD[kind], DIRECT_DEPLOY_FEE_BDT[kind], currency);
  const M2 = (usd: number, bdt: number) => money2(usd, bdt, currency);
  const affiliateUrl =
    kind === 'vps'
      ? HOSTINGER_VPS_PARTNER_ACTIVE
        ? HOSTINGER_VPS_URL
        : 'https://www.hostinger.com/vps-hosting'
      : HOSTINGER_WEB_PARTNER_ACTIVE
        ? HOSTINGER_AFFILIATE_URL
        : 'https://www.hostinger.com/web-hosting';

  return (
    <section className="hosting-section" aria-label="Hosting, VPS and server setup">
      <div className="hosting-section__head">
        <div>
          <span className="pill pill-ink">Hostinger infrastructure</span>
          <h3 className="t-h2" style={{ marginTop: 14, maxWidth: '18ch', fontSize: 'clamp(1.9rem, 3.4vw, 2.6rem)' }}>
            Choose where your product lives.
          </h3>
          <p className="lede" style={{ marginTop: 14, maxWidth: '46ch' }}>
            Exact provider pricing, zero markup. Your hosting, domain and AI usage stay in your own
            Hostinger, Stripe or provider accounts — you see the real bill.
          </p>
        </div>
        <button type="button" className="btn btn-secondary" onClick={onEstimate}>
          Configure in builder <ArrowUpRight size={15} aria-hidden />
        </button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 26 }}>
        {(['shared', 'vps'] as const).map((k) => {
          const on = kind === k;
          return (
            <button
              key={k}
              type="button"
              aria-pressed={on}
              onClick={() => setKind(k)}
              className={`btn-small ${on ? 'btn-small--dark' : ''}`}
              style={
                on
                  ? { background: 'var(--color-ink)', color: '#fff' }
                  : { background: '#fff', border: '1px solid var(--color-line-3)' }
              }
            >
              {k === 'vps' ? <Server size={14} aria-hidden /> : <Cloud size={14} aria-hidden />}
              {k === 'vps' ? 'Cloud VPS (apps & APIs)' : 'Web Hosting (sites & stores)'}
            </button>
          );
        })}
      </div>

      <div style={{ display: 'grid', gap: 14, marginTop: 22 }} className="hosting-grid">
        {plans.map((p) => (
          <article key={p.id} className="hosting-plan arch-card">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <span className="t-label" style={{ color: 'var(--color-red)', fontSize: 11 }}>{p.tag}</span>
                <span style={{ color: 'var(--color-mut-2)', fontSize: 12 }}>1–{p.terms[p.terms.length - 1]} yr terms</span>
              </div>
              <h4 style={{ marginTop: 12, fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 400, letterSpacing: '-0.02em', lineHeight: 1 }}>
                {p.name}
              </h4>
              <div style={{ marginTop: 12, display: 'flex', alignItems: 'baseline', gap: 7 }}>
                <strong className="t-num" style={{ fontFamily: 'var(--font-display)', fontSize: '2.6rem', fontWeight: 400, letterSpacing: '-0.03em' }}>
                  {M2(p.monthlyUsd, p.monthlyBdt)}
                </strong>
                <span style={{ color: 'var(--color-mut-2)', fontSize: 12 }}>/month equiv.</span>
              </div>
              <p style={{ marginTop: 6, color: 'var(--color-red)', fontSize: 12.5, fontWeight: 600 }}>
                1–4-year promotional pricing, billed annually upfront
              </p>
              <p style={{ marginTop: 10, color: 'var(--color-mut)', fontSize: 13.5, lineHeight: 1.55 }}>{p.bestFor}</p>
              <ul style={{ display: 'grid', gap: 8, marginTop: 18, paddingTop: 14, paddingLeft: 0, borderTop: '1px solid var(--color-line)', listStyle: 'none' }}>
                {p.specs.map((s) => (
                  <li key={s} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, color: 'var(--tx-2)' }}>
                    <Cloud size={13} style={{ color: 'var(--color-red)', flexShrink: 0, marginTop: 3 }} aria-hidden />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--color-line)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <a
                href={affiliateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
                style={{ fontSize: 13 }}
              >
                View on Hostinger ↗
              </a>
              <button type="button" className="text-link" style={{ fontSize: 13, color: 'var(--color-red)' }} onClick={onEstimate}>
                Configure in builder
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="hosting-modes arch-card" style={{ marginTop: 28, padding: 24, background: 'var(--color-paper)' }}>
        <span className="pill pill-red">Two setup options</span>
        <h4 className="t-h2" style={{ marginTop: 12, maxWidth: '20ch', fontSize: 'clamp(1.6rem, 3.4vw, 2.2rem)' }}>
          Pick the style that fits you best.
        </h4>
        <p style={{ marginTop: 10, color: 'var(--color-mut)', maxWidth: 52, WebkitLineClamp: 3, display: '-webkit-box', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          Exact Hostinger rate · Zero markup. We never touch your billing.
        </p>
        <div style={{ display: 'grid', gap: 10, marginTop: 20 }} className="hosting-modes__grid">
          {(['managed', 'direct'] as const).map((m) => {
            const on = mode === m;
            const fee = m === 'managed' ? managedFee : directFee;
            return (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className="bd-mode arch-card"
                style={on ? { borderColor: 'var(--color-ink)', background: '#fffdf8' } : {}}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 26,
                      height: 26,
                      borderRadius: 7,
                      background: on ? 'var(--color-red)' : 'var(--color-ink)',
                      color: '#fff',
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    {m === 'managed' ? 'A' : 'B'}
                  </span>
                  <strong>{m === 'managed' ? 'Have the studio handle it' : 'Buy directly from Hostinger'}</strong>
                </div>
                <small style={{ display: 'block', marginTop: 6, color: 'var(--tx-3)' }}>
                  {m === 'managed'
                    ? 'The studio arranges the selected Hostinger plan internally; pricing stays visible.'
                    : 'You purchase in your own Hostinger account. We deploy it.'}
                </small>
                <strong style={{ marginTop: 12, color: m === 'managed' ? 'var(--color-red)' : 'var(--color-ink)' }}>
                  +{fee} one-time
                </strong>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
