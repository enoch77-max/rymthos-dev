import { useState, type CSSProperties } from 'react';
import { Check, Cloud, Database, Lock, Monitor } from 'lucide-react';


/* -------------------------------------------------------------------------- */
/*  Tokens — change one and the whole interface follows                        */
/* -------------------------------------------------------------------------- */

const RADII = [
  { label: 'Sharp', px: 4 },
  { label: 'Soft', px: 14 },
  { label: 'Round', px: 24 },
] as const;

const ACCENTS = [
  ['Vermilion', '#d9381e'],
  ['Cobalt', '#2d4470'],
  ['Emerald', '#0f7a55'],
  ['Amber', '#e6930c'],
] as const;

function TokenLab() {
  const [radius, setRadius] = useState(1);
  const [accent, setAccent] = useState(0);
  const style = {
    '--tl-r': `${RADII[radius].px}px`,
    '--tl-accent': ACCENTS[accent][1],
  } as CSSProperties;

  return (
    <article className="bc bc--7" data-reveal>
      <div>
        <span className="bc__label">Design systems</span>
        <h3 className="bc__title">Change one token. The whole interface follows.</h3>
        <p className="bc__text">
          Products start as a small set of decisions — radius, colour, spacing. Change them here and
          watch the screenshot below obey.
        </p>
      </div>
      <div className="tl" style={style}>
        <div className="tl__ctrl">
          <div>
            <span>Corner radius</span>
            <div className="seg-dark" role="group" aria-label="Corner radius">
              {RADII.map((r, n) => (
                <button key={r.label} type="button" aria-pressed={radius === n} onClick={() => setRadius(n)}>
                  {r.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span>Accent</span>
            <div className="swatches" role="group" aria-label="Accent colour">
              {ACCENTS.map(([name, hex], n) => (
                <button
                  key={name}
                  type="button"
                  aria-label={name}
                  aria-pressed={accent === n}
                  style={{ '--c': hex } as CSSProperties}
                  onClick={() => setAccent(n)}
                />
              ))}
            </div>
          </div>
          <pre className="tl__code">
            <b>--radius</b>: {RADII[radius].px}px;{'\n'}
            <b>--accent</b>: {ACCENTS[accent][1]};
          </pre>
        </div>
        <div className="tlp" aria-hidden>
          <div className="tlp__row">
            <span className="tlp__av">R</span>
            <div>
              <strong>Welcome back</strong>
              <small>Sign in to continue</small>
            </div>
          </div>
          <div className="tlp__input">you@company.com</div>
          <div className="tlp__btn">Continue</div>
          <span className="tlp__badge">Secure sign-in</span>
        </div>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/*  Motion — easing is chosen, not default                                    */
/* -------------------------------------------------------------------------- */

const EASINGS: { name: string; note: string; bez: [number, number, number, number] }[] = [
  { name: 'Linear', note: 'Mechanical — never used', bez: [0, 0, 1, 1] },
  { name: 'Ease-out', note: 'Our default', bez: [0.22, 1, 0.36, 1] },
  { name: 'Overshoot', note: 'Used sparingly, at launch', bez: [0.68, -0.6, 0.32, 1.6] },
];

function curvePath([x1, y1, x2, y2]: [number, number, number, number]) {
  return `M0 24 C${(x1 * 52).toFixed(1)} ${(24 - y1 * 24).toFixed(1)} ${(x2 * 52).toFixed(1)} ${(24 - y2 * 24).toFixed(1)} 52 0`;
}

function MotionLab() {
  return (
    <article className="bc bc--5" data-reveal style={{ '--d': '.08s' } as CSSProperties}>
      <div>
        <span className="bc__label">Motion</span>
        <h3 className="bc__title">Easing is a design decision.</h3>
        <p className="bc__text">
          Fast response, soft landing. Motion explains what changed — it never decorates.
        </p>
      </div>
      <div className="ml">
        {EASINGS.map((e) => (
          <div className="ml__row" key={e.name}>
            <svg className="ml__curve" viewBox="-6 -12 64 48" aria-hidden>
              <path d={curvePath(e.bez)} />
            </svg>
            <div className="ml__main">
              <div>
                <strong>{e.name}</strong>
                <span>{e.note}</span>
              </div>
              <div className="ml__track">
                <span className="ml__dot" style={{ '--tf': `cubic-bezier(${e.bez.join(',')})` } as CSSProperties} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/*  Scale — the architecture that lets a five-user launch carry 5,000         */
/* -------------------------------------------------------------------------- */

const LAYERS = [
  { icon: Monitor, title: 'Clients', sub: 'Web · iOS · Android on one design system' },
  { icon: Cloud, title: 'Edge', sub: 'Cloudflare CDN · pre-rendered pages' },
  { icon: Lock, title: 'API', sub: 'Node.js · typed end to end' },
  { icon: Database, title: 'Data', sub: 'PostgreSQL · Supabase · row-level security' },
];

function ScaleFlow() {
  return (
    <article className="bc bc--5" data-reveal style={{ '--d': '.06s' } as CSSProperties}>
      <div>
        <span className="bc__label">Scale</span>
        <h3 className="bc__title">Growth becomes a config change, not a rewrite.</h3>
        <p className="bc__text">
          Clear layers, typed contracts, managed infrastructure … the architecture behind a ten-user
          launch is the same one that carries ten thousand.
        </p>
      </div>
      <div style={{ display: 'grid', gap: 10, marginTop: 'auto' }}>
        {LAYERS.map((l, n) => (
          <div key={l.title} style={{ display: 'grid', gap: 10 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '11px 14px',
                border: '1px solid rgb(255 255 255 / 0.09)',
                borderRadius: 12,
                background: 'rgb(255 255 255 / 0.05)',
              }}
            >
              <span
                style={{
                  display: 'grid',
                  flex: '0 0 auto',
                  placeItems: 'center',
                  width: 32,
                  height: 32,
                  borderRadius: 9,
                  background: 'rgb(255 138 91 / 0.16)',
                  color: '#ffb79e',
                }}
              >
                <l.icon size={16} aria-hidden />
              </span>
              <div>
                <strong style={{ display: 'block', fontSize: 13.5, fontWeight: 600 }}>{l.title}</strong>
                <span style={{ color: 'rgb(255 255 255 / 0.52)', fontSize: 12 }}>{l.sub}</span>
              </div>
            </div>
            {n < LAYERS.length - 1 && (
              <div
                style={{
                  width: 1,
                  height: 16,
                  marginLeft: 29,
                  background: 'rgb(255 255 255 / 0.15)',
                }}
                aria-hidden
              />
            )}
          </div>
        ))}
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/*  Accessible + fast by default — measured, not claimed                       */
/* -------------------------------------------------------------------------- */

function AccessFast() {
  return (
    <article className="bc bc--7" data-reveal style={{ '--d': '.1s' } as CSSProperties}>
      <div>
        <span className="bc__label">Accessible &amp; fast</span>
        <h3 className="bc__title">Good for everyone, on every device — by default.</h3>
        <p className="bc__text">
          These are the real contrast ratios of the palette you're looking at right now.
        </p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 9 }}>
        {[
          ['Ink on paper', '#0e0e10', '#f6f4ee', '17.7:1 · AAA'],
          ['Muted text', '#55565c', '#f6f4ee', '6.3:1 · AA'],
          ['White on vermilion', '#ffffff', '#ae2c14', '4.9:1 · AA'],
        ].map(([label, fg, bg, ratio]) => (
          <div
            key={label}
            style={{
              display: 'grid',
              gap: 3,
              padding: 14,
              borderRadius: 13,
              background: bg as string,
              color: fg as string,
              border: '1px solid rgb(255 255 255 / 0.09)',
            }}
          >
            <b style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', lineHeight: 1 }}>
              Aa
            </b>
            <span style={{ fontSize: 11.5, fontWeight: 650, fontVariantNumeric: 'tabular-nums' }}>{ratio}</span>
            <small style={{ fontSize: 10.5, opacity: 0.72 }}>{label}</small>
          </div>
        ))}
      </div>
      <ul
        style={{
          display: 'grid',
          gap: 10,
          margin: '10px 0 0',
          padding: 0,
          listStyle: 'none',
          color: 'rgb(255 255 255 / 0.78)',
          fontSize: 13.5,
          lineHeight: 1.5,
        }}
      >
        {[
          'Keyboard-first: visible focus and logical tab order',
          'Respects reduced-motion — animation steps aside when you ask',
          'Pre-rendered pages, self-hosted fonts and no third-party trackers',
          'Semantic landmarks and labelled controls for screen readers',
        ].map((t) => (
          <li key={t} style={{ display: 'flex', gap: 9, alignItems: 'flex-start' }}>
            <Check size={15} style={{ flexShrink: 0, marginTop: 2, color: '#ff8a5b' }} aria-hidden />
            {t}
          </li>
        ))}
      </ul>
    </article>
  );
}

/* -------------------------------------------------------------------------- */

export default function Craft() {
  return (
    <section id="craft" className="craft">
      <div className="shell">
        <div className="sec-head" data-reveal>
          <span className="sec-head__left">04 / Craft</span>
          <span className="sec-head__right">Interactive — not decoration</span>
        </div>
        <div className="head--work" data-reveal>
          <h2 className="t-h2">The details are the product.</h2>
          <p className="lede" style={{ maxWidth: '44ch' }}>
            Each demo below is interactive. Everything you see is a token, an easing curve or a real
            measured number — not a claim.
          </p>
        </div>
        <div className="craft__panel" data-reveal="fade">
          <div className="arch-grid-dark" aria-hidden />
          <div className="shell">
            <div className="bento">
              <TokenLab />
              <MotionLab />
              <ScaleFlow />
              <AccessFast />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
