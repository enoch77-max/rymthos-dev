import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Code2, Smartphone } from 'lucide-react';
import salahPreview from '../../assets/salah-companion-preview.webp';

/* -------------------------------------------------------------------------- */
/*  Live tooler playground — the client actually tries one, not a mock.        */
/* -------------------------------------------------------------------------- */

type WorkJsonType = { ok: boolean; out: string; swatch?: string };

function formatJson(input: string): WorkJsonType {
  try {
    return { ok: true, out: JSON.stringify(JSON.parse(input), null, 2) };
  } catch {
    return { ok: false, out: 'Invalid JSON — check commas, quotes and brackets.' };
  }
}

function convertColor(input: string): WorkJsonType {
  const hex = input.trim().replace(/^#/, '');
  if (!/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex)) {
    return { ok: false, out: 'Enter a hex colour, e.g. #d9381e' };
  }
  const full = hex.length === 3 ? hex.replace(/./g, (c) => c + c) : hex;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return { ok: true, out: `rgb(${r}, ${g}, ${b})`, swatch: `#${full}` };
}

function checkMeta(input: string): WorkJsonType {
  const n = input.trim().length;
  if (!n) return { ok: false, out: 'Type a page title to check its length.' };
  const ok = n <= 60;
  return {
    ok,
    out: `title: ${n} / 60 characters\nstatus: ${ok ? 'Valid — fits in search results' : 'Too long — will be truncated'}`,
  };
}

const TOOLS: { name: string; title: string; sample: string; run: (s: string) => WorkJsonType }[] = [
  {
    name: 'JSON',
    title: 'JSON formatter',
    sample: '{"tools": 100, "signup": false, "uploads": 0, "private": true}',
    run: formatJson,
  },
  { name: 'Color', title: 'Colour converter', sample: '#d9381e', run: convertColor },
  { name: 'Meta', title: 'Meta title checker', sample: 'A faster way to work', run: checkMeta },
];

/** Tiny syntax highlighter — reads JSON output token by token. */
function SyntaxJson({ code }: { code: string }) {
  const parts = code.split(
    /("(?:\\.|[^"\\])*"\s*:?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g
  );
  return (
    <>
      {parts.map((p, n) => {
        if (!p) return null;
        if (p.startsWith('"'))
          return (
            <span key={n} className={p.trimEnd().endsWith(':') ? 'tk-key' : 'tk-str'}>
              {p}
            </span>
          );
        if (/^(true|false|null)$/.test(p))
          return (
            <span key={n} className="tk-lit">
              {p}
            </span>
          );
        if (/^-?\d/.test(p))
          return (
            <span key={n} className="tk-num">
              {p}
            </span>
          );
        return p;
      })}
    </>
  );
}

function ToolCrateInteractive() {
  const [active, setActive] = useState(0);
  const [values, setValues] = useState(() => TOOLS.map((t) => t.sample));
  const tool = TOOLS[active];
  const result = tool.run(values[active]);

  return (
    <div className="win">
      <div className="win__bar">
        <span className="win__dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className="win__url">100toolcrate.com</span>
      </div>
      <div className="win__body">
        <div className="tc__head">
          <strong className="tc__brand">
            <b>100</b>ToolCrate
          </strong>
          <span className="tc__count">100+ free utilities</span>
        </div>
        <div className="tc__tabs" role="tablist" aria-label="Try a tool">
          {TOOLS.map((t, n) => (
            <button
              key={t.name}
              type="button"
              role="tab"
              aria-selected={active === n}
              onClick={() => setActive(n)}
            >
              {t.name}
            </button>
          ))}
        </div>
        <div className="tc__panes">
          <label className="tc__pane">
            <span>Input — try editing it</span>
            <textarea
              spellCheck={false}
              aria-label={`${tool.title} input`}
              value={values[active]}
              onChange={(e) =>
                setValues((v) => v.map((x, n) => (n === active ? e.target.value : x)))
              }
            />
          </label>
          <div className={`tc__pane tc__pane--out ${result.ok ? '' : 'tc__pane--err'}`} aria-live="polite">
            <span>Output · {tool.title}</span>
            <pre>
              {result.swatch && <i className="swatch" style={{ background: result.swatch }} />}
              {tool.name === 'JSON' && result.ok ? <SyntaxJson code={result.out} /> : result.out}
            </pre>
          </div>
        </div>
        <p className="tc__note">
          A working preview — runs entirely in your browser, exactly like the live site.
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

interface Case {
  n: string;
  title: string;
  status: string;
  summary: string;
  tags: string[];
  meta: [string, string][];
  href: string;
  action: string;
  secondary?: string;
  caseStudy: string;
  flip?: boolean;
  vis: string;
  visual: ReactNode;
}

const CASES: Case[] = [
  {
    n: '01',
    title: '100ToolCrate',
    status: 'Live',
    summary: '100+ free browser tools. No signup, no upload — answers computed on the device.',
    tags: ['100+ tools', 'Runs in-browser', 'Private by design'],
    meta: [
      ['Type', 'Web platform'],
      ['Stack', 'React · TypeScript · Tailwind'],
      ['Principle', 'Nothing leaves the browser'],
    ],
    href: 'https://100toolcrate.com',
    action: 'Open live site',
    caseStudy: '/work/100toolcrate',
    vis: 'linear-gradient(135deg, #f6e6e1 0%, #f3eee3 100%)',
    visual: <ToolCrateInteractive />,
  },
  {
    n: '02',
    title: 'Salah Companion',
    status: 'Published',
    summary: 'Prayer times that work offline. No ads, no trackers, no account — just the times.',
    tags: ['Offline first', 'On Google Play', 'Public source'],
    meta: [
      ['Type', 'Flutter mobile app'],
      ['Stack', 'Flutter · Dart · SQLite'],
      ['Principle', 'Works with no connection'],
    ],
    href: 'https://play.google.com/store/apps/details?id=com.rymthos.salahcompanion',
    action: 'Google Play',
    secondary: 'https://github.com/enoch77-max/Salah_Companion',
    caseStudy: '/work/salah-companion',
    flip: true,
    vis: 'linear-gradient(135deg, #dfe9e5 0%, #f3eee3 100%)',
    visual: (
      <figure
        style={{
          position: 'relative',
          maxWidth: 460,
          margin: '0 auto',
          border: '1px solid var(--color-line-2)',
          borderRadius: 20,
          background: '#fff',
          boxShadow: 'var(--shadow-lg)',
          overflow: 'hidden',
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: 14,
            left: 14,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 7,
            padding: '7px 13px 7px 10px',
            borderRadius: 999,
            background: 'rgb(14 14 16 / 0.88)',
            backdropFilter: 'blur(8px)',
            color: '#fff',
            fontSize: 12,
            fontWeight: 550,
          }}
        >
          <Smartphone size={13} aria-hidden />
          Live on Google Play
        </span>
        <img
          src={salahPreview}
          alt="Salah Companion listing on Google Play"
          width={800}
          height={823}
          loading="lazy"
          decoding="async"
          style={{ display: 'block', width: '100%', height: 'auto' }}
        />
      </figure>
    ),
  },
];

export default function Work() {
  return (
    <section id="work" className="sec work">
      <div className="shell">
        <div className="sec-head" data-reveal>
          <span className="sec-head__left">01 / Selected work</span>
          <span className="sec-head__right">Live · Inspectable</span>
        </div>
        <div className="head--work" data-reveal>
          <h2 className="t-h2">Real products, open and inspect.</h2>
          <p className="lede" style={{ maxWidth: '44ch' }}>
            Two live products — a web platform and a published Android app. No imaginary clients:
            open them and judge for yourself.
          </p>
        </div>

        <div className="work__list">
          {CASES.map((c) => (
            <article className={`case ${c.flip ? 'case--flip' : ''}`} key={c.title}>
              <div className="case__visual" style={{ '--vis': c.vis } as React.CSSProperties} data-reveal="scale">
                {c.visual}
              </div>
              <div className="case__copy" data-reveal style={{ '--d': '.1s' } as React.CSSProperties}>
                <div className="case__top">
                  <span className="case__index">{c.n}</span>
                  <span className="chip pill-live">
                    <Check size={12} strokeWidth={2.4} aria-hidden />
                    {c.status}
                  </span>
                </div>
                <h3>{c.title}</h3>
                <p className="case__summary">{c.summary}</p>
                <ul className="case__tags" aria-label="Highlights">
                  {c.tags.map((t) => (
                    <li key={t}>
                      <Check size={13} strokeWidth={2.4} aria-hidden />
                      {t}
                    </li>
                  ))}
                </ul>
                <dl className="case__meta">
                  {c.meta.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="case__actions">
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="btn btn--sm btn-primary">
                    {c.action} <ArrowUpRight size={14} aria-hidden />
                  </a>
                  <Link to={c.caseStudy} className="text-link">
                    Read the case study <ArrowUpRight size={13} aria-hidden />
                  </Link>
                  {c.secondary && (
                    <a href={c.secondary} target="_blank" rel="noopener noreferrer" className="text-link">
                      <Code2 size={13} aria-hidden /> Source
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
