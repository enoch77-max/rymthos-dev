import { useCurrency } from '../../hooks';
import type { Currency } from '../../types';

/**
 * HERO
 * Rebuilt to match the reference design exactly:
 *   · mono index strip, hairline, then the two-line display headline
 *   · accent asterisk to the left of the first line
 *   · red filled primary CTA with hard ink offset, underlined secondary CTA
 *   · three product cards below, staggered for depth
 *   · mono footer strip with a scroll cue
 */
export default function Hero({
  currency,
  onNavigate,
}: {
  currency?: Currency;
  onNavigate?: (anchor: string) => void;
}) {
  const { currency: cur } = useCurrency();
  const active = currency ?? cur;

  const go = (anchor: string) => {
    if (onNavigate) {
      onNavigate(anchor);
      return;
    }
    document.querySelector(anchor)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative w-full pt-6 lg:pt-8">
      <div className="shell">
        {/* ---- index strip ---- */}
        <div className="flex items-baseline justify-between gap-6 border-b border-line pb-4">
          <span className="t-label flex items-center gap-2 text-mut">
            <span className="h-2 w-2 shrink-0 bg-red" aria-hidden />
            Independent design &amp; engineering
          </span>
          <span className="t-label hidden text-mut-2 sm:block">Bangladesh &nbsp;/&nbsp; Worldwide</span>
        </div>

        {/* ---- headline ----
            The whole type block sits on an indent rail (as in the reference);
            the product cards below run the full width. */}
        <div className="hero-indent relative pt-12 pb-10 lg:pt-16 lg:pb-14">
          {/* accent asterisk, sitting in the left margin of the first line */}
          <span
            aria-hidden
            className="absolute top-[calc(3rem+0.12em)] left-0 text-red lg:top-[calc(4rem+0.12em)]"
            style={{ lineHeight: 0 }}
          >
            <svg
              width="clamp(20px,2.6vw,38px)"
              height="clamp(20px,2.6vw,38px)"
              viewBox="0 0 24 24"
              className="animate-spin-slow"
            >
              <path
                d="M12 0c.5 6.2 5.3 11 11.5 11.5C17.3 12 12.5 16.8 12 23c-.5-6.2-5.3-11-11.5-11.5C6.7 11 11.5 6.2 12 0z"
                fill="currentColor"
              />
            </svg>
          </span>

          <h1 className="t-display text-[clamp(2.4rem,6.4vw,5.6rem)]">
            <span className="clip-mask block">
              <span className="clip-line" style={{ '--d': '0.05s' } as React.CSSProperties}>
                Not just built.
              </span>
            </span>
            <span className="clip-mask block">
              <span
                className="clip-line text-red"
                style={{ '--d': '0.15s' } as React.CSSProperties}
              >
                Built to work.
              </span>
            </span>
          </h1>

          <p
            className="rise t-body mt-7 max-w-[44ch] text-[1.0625rem] leading-[1.62] lg:text-[1.1875rem]"
            style={{ '--d': '0.25s' } as React.CSSProperties}
          >
            Custom websites, mobile apps, and the systems behind them. One engineering partner.
            From the first idea to a product you own.
          </p>

          {/* ---- CTAs ---- */}
          <div
            className="rise mt-9 flex flex-wrap items-center gap-x-10 gap-y-6"
            style={{ '--d': '0.35s' } as React.CSSProperties}
          >
            <button onClick={() => go('#work')} className="btn-primary group">
              See the work
              <span className="btn-primary__arrow">
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" aria-hidden>
                  <path d="M8 3v10M4 9l4 4 4-4" />
                </svg>
              </span>
            </button>
            <button onClick={() => go('#contact')} className="btn-ghost group">
              Tell me what you&apos;re building
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden>
                <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* ---- product cards: full-bleed row, staggered ---- */}
      <div className="shell">
        <div className="grid gap-4 pb-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          <ProductCard
            index="01"
            eyebrow="Web"
            label="100ToolCrate"
            delay="0.45s"
            tilt="-0.6deg"
          >
            {/* mini browser render */}
            <div className="border border-line-2 bg-white">
              <div className="flex items-center border-b border-line px-3 py-1.5">
                <span className="font-mono text-[8px] tracking-wide text-mut-2">
                  100toolcrate.com
                </span>
              </div>
              <div className="px-5 pt-7 pb-6 text-center">
                <p className="font-mono text-[7px] tracking-[0.18em] text-mut-2 uppercase">
                  100ToolCrate
                </p>
                <p className="mt-2.5 font-display text-[16px] leading-[1.15] font-bold tracking-[-0.03em] text-ink">
                  Less searching.
                  <br />
                  More doing.
                </p>
                <div className="mt-3 flex items-center justify-between border border-line px-2 py-1.5 text-left">
                  <span className="font-mono text-[7px] text-mut-2">Find your next useful tool</span>
                  <span className="font-mono text-[7px] text-mut-2">⌄</span>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  {['JSON Formatter', 'Image Tools', 'Calculators', 'Converters'].map((t) => (
                    <div key={t} className="border border-line px-1.5 py-1.5">
                      <span className="font-mono text-[6px] tracking-wide text-mut-2 uppercase">
                        {t}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-3 px-1 pb-1 font-mono text-[10.5px] tracking-[0.13em] text-mut uppercase">
              100+ browser utilities. One focused platform.
            </p>
          </ProductCard>

          <ProductCard
            index="02"
            eyebrow="Mobile"
            label="Salah Companion"
            delay="0.55s"
            tilt="0.4deg"
            lift
          >
            <div className="mx-auto max-w-[172px]">
              <div className="flex flex-col items-center rounded-t-[20px] border border-line-3 bg-white px-3 pt-5 pb-7 text-center">
                <p className="font-mono text-[6px] tracking-[0.2em] text-mut-2 uppercase">
                  Salah companion
                </p>
                <div className="mt-1.5 flex justify-end">
                  <span className="h-4 w-2.5 rounded-[2px] border border-line-3" />
                </div>
                <p className="mt-1 font-display text-[15px] leading-[1.1] font-bold tracking-[-0.03em] text-ink">
                  Your daily
                  <br />
                  companion.
                </p>
                <p className="mt-3 font-display text-[26px] leading-none font-bold tracking-[-0.04em] text-red">
                  05:12
                </p>
                <p className="mt-2 font-mono text-[6px] tracking-[0.14em] text-mut-2 uppercase">
                  Fajr · Prayer times
                </p>
              </div>
              <div className="rounded-b-[6px] border-x border-b border-line-3 bg-paper-2 px-2 py-1.5 text-center">
                <span className="font-mono text-[6px] tracking-[0.12em] text-mut uppercase">
                  Offline first. Privacy always.
                </span>
              </div>
            </div>
            <p className="mt-3 px-1 pb-1 font-mono text-[10.5px] tracking-[0.13em] text-mut uppercase">
              Flutter. Open source. Yours to inspect.
            </p>
          </ProductCard>

          <ProductCard
            index="03"
            eyebrow="Systems"
            label="Architecture"
            delay="0.65s"
            tilt="0.5deg"
          >
            <div className="bg-ink px-4 py-7 text-paper">
              <p className="font-mono text-[7px] tracking-[0.2em] text-paper/50 uppercase">
                What&apos;s under the hood
              </p>
              <div className="mt-3 space-y-1.5">
                <div className="border border-paper/25 py-1 text-center font-mono text-[7px] tracking-[0.14em] uppercase">
                  Your application
                </div>
                <div className="text-center font-mono text-[8px] text-red">↓</div>
                <div className="grid grid-cols-3 gap-1">
                  {['Auth', 'API', 'Payments'].map((t) => (
                    <div
                      key={t}
                      className="border border-paper/25 py-1 text-center font-mono text-[6.5px] tracking-[0.1em] uppercase"
                    >
                      {t}
                    </div>
                  ))}
                </div>
                <div className="text-center font-mono text-[8px] text-red">↓</div>
                <div className="border border-paper/25 py-1 text-center font-mono text-[7px] tracking-[0.14em] uppercase">
                  Secure data layer
                </div>
              </div>
            </div>
            <p className="mt-3 px-1 pb-1 font-mono text-[10.5px] tracking-[0.13em] text-mut uppercase">
              Architecture that supports the experience.
            </p>
          </ProductCard>
        </div>
      </div>

      {/* ---- footer strip ---- */}
      <div className="shell">
        <div className="flex items-center justify-between gap-6 border-t border-line py-4">
          <span className="t-label text-mut-2">Design with intent. Engineer with care.</span>
          <button
            onClick={() => go('#work')}
            className="t-label group flex items-center gap-2 text-mut-2 transition-colors hover:text-ink"
          >
            Scroll to inspect
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" className="transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden>
              <path d="M8 2v11M4 9l4 4 4-4" />
            </svg>
          </button>
        </div>
      </div>
      {/* keep the currency hook wired for the pricing section */}
      <span className="sr-only">{active}</span>
    </section>
  );
}

/** One framed product card with a floating mono header. */
function ProductCard({
  index,
  eyebrow,
  label,
  delay,
  tilt,
  lift,
  children,
}: {
  index: string;
  eyebrow: string;
  label: string;
  delay: string;
  tilt: string;
  lift?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`rise ${lift ? 'lg:-mt-5' : 'lg:mt-1'}`}
      style={{ '--d': delay } as React.CSSProperties}
    >
      <div
        className="group relative flex h-full flex-col border border-line-3 bg-white p-2.5 transition-transform duration-500 ease-out hover:!rotate-0 hover:-translate-y-1"
        style={{ transform: `rotate(${tilt})` }}
      >
        {/* window chrome: three dots, then the index and arrow */}
        <div className="mb-2.5 flex shrink-0 items-center gap-1.5 px-0.5">
          <span className="h-[5px] w-[5px] shrink-0 rounded-full border border-line-3" />
          <span className="h-[5px] w-[5px] shrink-0 rounded-full border border-line-3" />
          <span className="h-[5px] w-[5px] shrink-0 rounded-full border border-line-3" />
          <span className="ml-auto font-mono text-[9.5px] tracking-[0.17em] whitespace-nowrap text-mut-2 uppercase">
            {index} / {eyebrow}
          </span>
          <svg
            width="11"
            height="11"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
            className="ml-1 text-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden
          >
            <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
          </svg>
        </div>
        <div className="flex-1">{children}</div>
        <span className="sr-only">{label}</span>
      </div>
    </div>
  );
}
