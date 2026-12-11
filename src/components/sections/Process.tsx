import { useEffect, useRef } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { CSSProperties } from 'react';

const STEPS = [
  { title: 'Scope', line: 'Deliverables, timeline and fixed price — written down before work starts.', tag: 'Written quote within 24h' },
  { title: 'Deposit', line: '50% reserves your build slot. No hourly meters running in the background.', tag: 'Fixed rate locked' },
  { title: 'Preview', line: 'Test the real, working product on a live staging link before approval.', tag: 'Inspect before balance' },
  { title: 'Handover', line: 'Repository, accounts and a short guide become yours — plus 30 days of fixes.', tag: '30 days of free fixes' },
] as const;

export default function Process({ onStart }: { onStart?: () => void }) {
  const railRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const items = Array.from(rail.children) as HTMLElement[];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((el) => {
        el.classList.add('is-lit');
        el.style.setProperty('--f', '1');
      });
      return;
    }
    let raf = 0;
    const tick = () => {
      raf = 0;
      const line = window.innerHeight * 0.66;
      items.forEach((el, n) => {
        const top = el.getBoundingClientRect().top;
        el.classList.toggle('is-lit', top + 23 < line);
        const next = items[n + 1] as HTMLElement | undefined;
        if (!next) return;
        const span = next.getBoundingClientRect().top - top;
        const f = Math.min(1, Math.max(0, (line - (top + 23)) / Math.max(1, span)));
        el.style.setProperty('--f', f.toFixed(3));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="process" className="sec process">
      <div className="shell process__grid">
        <div className="process__side">
          <div className="sec-head" data-reveal>
            <span className="sec-head__left">05 / Process</span>
            <span className="sec-head__right">All in writing · you approve each step</span>
          </div>
          <h2 className="t-h2" data-reveal>
            A process with <em>no surprises.</em>
          </h2>
          <p className="lede" style={{ maxWidth: '40ch', marginTop: 18 }} data-reveal>
            Four steps, each with something you can see and approve. You always know where the
            project stands and what comes next.
          </p>
          <div style={{ marginTop: 26 }} data-reveal>
            <button type="button" className="btn btn-primary" onClick={onStart}>
              Start with a brief <ArrowRight size={16} aria-hidden />
            </button>
          </div>
        </div>

        <ol className="steps" ref={railRef}>
          {STEPS.map((s, n) => (
            <li className="step" key={s.title} data-reveal style={{ '--d': `${n * 0.07}s` } as CSSProperties}>
              <span className="step__n">{String(n + 1).padStart(2, '0')}</span>
              <div className="step__body">
                <h3>{s.title}</h3>
                <p>{s.line}</p>
                <span className="step__tag">
                  <Check size={12} strokeWidth={2.6} aria-hidden />
                  {s.tag}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
