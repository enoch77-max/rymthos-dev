import BrandLogo from '../ui/BrandLogo';
import { STACK_GROUPS } from '../../data/stack';

export default function Stack() {
  return (
    <section id="stack" className="sec stack">
      <div className="shell">
        <div className="sec-head" data-reveal>
          <span className="sec-head__left">03 / The stack</span>
          <span className="sec-head__right">Production-grade · chosen per project</span>
        </div>
        <div className="head--work" data-reveal>
          <h2 className="t-h2">The right tool for your product — not the trendy one.</h2>
          <p className="lede" style={{ maxWidth: '44ch' }}>
            Brand glyphs are self-hosted and locally recognisable to the people reading them.
            Groups mirror how non-technical clients think.
          </p>
        </div>

        <div className="stack__grid">
          {STACK_GROUPS.map((group, n) => (
            <article
              key={group.id}
              className="stk"
              data-reveal
              style={{ '--d': `${(n % 3) * 0.07}s` } as React.CSSProperties}
            >
              <header>
                <h3>
                  <b style={{ color: 'var(--color-mut-2)', fontVariantNumeric: 'tabular-nums', fontWeight: 600, fontSize: '0.9em', marginRight: 8 }}>
                    {String(n + 1).padStart(2, '0')}
                  </b>
                  {group.label}
                </h3>
                <p>{group.line}</p>
              </header>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>
                    <BrandLogo name={item} size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
