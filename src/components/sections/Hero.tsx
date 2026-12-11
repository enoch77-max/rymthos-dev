import { useState, type CSSProperties, type KeyboardEvent } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import Count from '../ui/Count';
import Magnetic from '../ui/Magnetic';
import { Device } from '../lab/Device';
import Roam from '../lab/Roam';
import Orbit from '../lab/Orbit';
import Sona from '../lab/Sona';
import '../lab/playground.css';

const d = (v: string) => ({ '--d': v }) as CSSProperties;

type AppId = 'roam' | 'orbit' | 'sona';

const APPS: { id: AppId; name: string; category: string; line: string }[] = [
  { id: 'roam', name: 'Roam', category: 'Travel', line: 'A photographic trail guide with a working map.' },
  { id: 'orbit', name: 'Orbit', category: 'Finance', line: 'A calmer wallet: send, track, freeze a card.' },
  { id: 'sona', name: 'Sona', category: 'Music', line: 'An ambient player with its own soundtrack.' },
];

export default function Hero({ onStart }: { onStart?: () => void }) {
  const [app, setApp] = useState<AppId>('roam');
  const index = APPS.findIndex((item) => item.id === app);
  const active = APPS[index] ?? APPS[0];

  const cycle = (step: number) => setApp(APPS[(index + step + APPS.length) % APPS.length].id);
  const onTabKeys = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    cycle(event.key === 'ArrowRight' ? 1 : -1);
    (event.currentTarget.querySelectorAll('button')[index] as HTMLButtonElement | undefined)?.focus();
  };

  return (
    <section id="home" className="hero hero--studio">
      <div className="hero__bg" aria-hidden>
        <span className="hero__glow hero__glow--a" />
        <span className="hero__glow hero__glow--b" />
        <span className="hero__grid" />
      </div>

      <div className="shell">
        <div className="hero__inner hero__inner--split">
          <div className="hero__copy">
            <p className="hero__status rise">
              <span className="live-dot" aria-hidden />
              Open for new projects
              <i className="l-sep" aria-hidden />
              <span className="l-sub">Replies within one business day</span>
            </p>

            <h1 className="hero__h1">
              <span className="sr-only">
                Web development, mobile apps and AI automation studio — Rymthos Dev
              </span>
              <span className="hero__title" aria-hidden="true">
                <span className="mask-line">
                  <span style={d('.06s')}>
                    Interfaces people <em>trust,</em>
                  </span>
                </span>
                <span className="mask-line">
                  <span style={d('.2s')}>engineered to scale.</span>
                </span>
              </span>
            </h1>

            <p className="lede hero__lede rise" style={d('.5s')}>
              Rymthos is an independent studio designing websites, Flutter apps and practical AI
              workflows — with a <b>written scope</b>, a live preview before the balance, and{' '}
              <b>full code ownership</b>.
            </p>

            <div className="hero__actions rise" style={d('.62s')}>
              <Magnetic>
                <button type="button" className="btn btn-primary" onClick={onStart}>
                  Start a project <ArrowRight size={17} aria-hidden />
                </button>
              </Magnetic>
              <Magnetic strength={0.18}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() =>
                    document
                      .getElementById('app-demos')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                  }
                >
                  Explore the app demos <ArrowDown size={16} aria-hidden />
                </button>
              </Magnetic>
            </div>

            <p className="hero__note rise" style={d('.72s')}>
              Written quote within 24 hours · 50% due only after you approve the preview
            </p>
          </div>

          <section
            id="app-demos"
            className="hero-app rise"
            style={d('.5s')}
            aria-label="Interactive mobile app demos"
          >
            <div className="hero-app__head">
              <span className="hero-app__eyebrow">
                <span className="live-dot" aria-hidden />
                App demos · live prototypes
              </span>
              <span className="hero-app__count">03 apps</span>
            </div>

            <div className="hero-app__stage">
              <div className="hero-app__halo" aria-hidden />
              <div className="hero-app__device" key={app}>
                <Device app={app}>
                  {app === 'roam' ? (
                    <Roam />
                  ) : app === 'orbit' ? (
                    <Orbit />
                  ) : (
                    <Sona visible={app === 'sona'} />
                  )}
                </Device>
              </div>
            </div>

            <div
              className="hero-app__tabs"
              role="group"
              aria-label="Preview a mobile app concept"
              onKeyDown={onTabKeys}
            >
              {APPS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={app === item.id}
                  onClick={() => setApp(item.id)}
                >
                  <span>{item.category}</span>
                  {item.name}
                </button>
              ))}
            </div>

            <div className="hero-app__foot">
              <p aria-live="polite">{active.line}</p>
              <button type="button" className="hero-app__link" onClick={() => cycle(1)}>
                Next app <ArrowRight size={14} aria-hidden />
              </button>
            </div>
          </section>
        </div>

        <dl className="facts">
          <div className="fact">
            <dd>5–14</dd>
            <dt>days to a first working release</dt>
          </div>
          <div className="fact">
            <dd>50/50</dd>
            <dt>pay half only after the preview is approved</dt>
          </div>
          <div className="fact">
            <dd>
              <Count to={100} suffix="%" />
            </dd>
            <dt>code and account ownership, handed over</dt>
          </div>
          <div className="fact">
            <dd>
              <Count to={30} />
            </dd>
            <dt>days of free fixes after launch</dt>
          </div>
        </dl>
      </div>
    </section>
  );
}
