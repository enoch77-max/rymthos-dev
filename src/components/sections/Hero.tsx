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
            Centred type block, as in the reference: two uppercase display
            lines with the accent asterisk tucked into line one's left margin,
            a centred lede, then the CTA pair. The cards below run full width. */}
        <div className="pt-11 pb-10 text-center lg:pt-16 lg:pb-14">
          <h1 className="t-display text-[clamp(2.5rem,7.9vw,6.6rem)] uppercase">
            <span className="clip-mask block">
              <span className="clip-line relative" style={{ '--d': '0.05s' } as React.CSSProperties}>
                <span
                  aria-hidden
                  className="absolute top-[0.06em] -left-[0.66em] inline-block w-[0.48em] text-red"
                  style={{ lineHeight: 0 }}
                >
                  <svg viewBox="0 0 24 24" className="block w-full animate-spin-slow">
                    <path
                      d="M12 0c.5 6.2 5.3 11 11.5 11.5C17.3 12 12.5 16.8 12 23c-.5-6.2-5.3-11-11.5-11.5C6.7 11 11.5 6.2 12 0z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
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
            className="rise t-body hero-lede mx-auto mt-7 text-[1.0625rem] leading-[1.62] lg:mt-8 lg:text-[1.1875rem]"
            style={{ '--d': '0.25s' } as React.CSSProperties}
          >
            <span className="block sm:inline">Custom websites, mobile apps, and the systems behind them.</span>{' '}
            <span className="block sm:inline">One engineering partner. From the first idea to a product you own.</span>
          </p>

          {/* ---- CTAs ---- */}
          <div
            className="rise mt-9 flex flex-wrap items-center justify-center gap-x-9 gap-y-6 lg:mt-10"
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

      {/* ---- product cards ----
          Each card is one window: a chrome bar, a mock that fills the frame
          edge to edge, and a caption on a shared baseline. No nested boxes,
          no floating minis, no dead space. */}
      <div className="shell">
        <div className="grid gap-4 pb-12 sm:grid-cols-3 lg:gap-5">
          <ProductCard index="01" eyebrow="Web" caption="100+ browser utilities. One focused platform." delay="0.45s" tilt="-0.5deg">
            <ToolCrateMock />
          </ProductCard>

          <ProductCard index="02" eyebrow="Mobile" caption="Flutter. Open source. Yours to inspect." delay="0.55s" tilt="-3deg" lift slab>
            <SalahMock />
          </ProductCard>

          <ProductCard index="03" eyebrow="Systems" caption="Architecture that supports the experience." delay="0.65s" tilt="0.4deg">
            <SystemsMock />
          </ProductCard>
        </div>
      </div>

      {/* ---- footer strip ---- */}
      <div className="shell">
        <div className="flex items-center justify-between gap-6 border-t border-line py-4">
          <span className="t-label hidden text-mut-2 sm:block">Design with intent. Engineer with care.</span>
          <button
            onClick={() => go('#work')}
            className="t-label group ml-auto flex items-center gap-2 whitespace-nowrap text-mut-2 transition-colors hover:text-ink"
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

/**
 * One product window. Chrome bar carries traffic dots, index and out-link;
 * the well below is a container so every mock sizes in `cqw` — the same card
 * reads correctly at 1440 and at 390. Caption sits on a hairline so all three
 * share one baseline.
 */
function ProductCard({
  index,
  eyebrow,
  caption,
  delay,
  tilt,
  lift,
  slab,
  children,
}: {
  index: string;
  eyebrow: string;
  caption: string;
  delay: string;
  tilt: string;
  lift?: boolean;
  slab?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`rise ${lift ? 'lg:-mt-8' : 'lg:mt-2'}`}
      style={{ '--d': delay } as React.CSSProperties}
    >
      <div className="group relative h-full" style={{ transform: `rotate(${tilt})` }}>
        {slab && (
          <span
            aria-hidden
            className="absolute inset-0 translate-x-[-7px] translate-y-[8px] bg-ink"
          />
        )}
        <div className="relative flex h-full flex-col overflow-hidden border border-line-3 bg-white transition-transform duration-500 ease-out group-hover:-translate-y-1 [container-type:inline-size]">
          {/* window chrome */}
          <div className="flex shrink-0 items-center gap-[0.9cqw] border-b border-line px-[2.4cqw] py-[1.5cqw]">
            <span className="h-[1.1cqw] w-[1.1cqw] shrink-0 rounded-full border border-line-3" />
            <span className="h-[1.1cqw] w-[1.1cqw] shrink-0 rounded-full border border-line-3" />
            <span className="h-[1.1cqw] w-[1.1cqw] shrink-0 rounded-full border border-line-3" />
            <span className="ml-auto font-mono text-[2.5cqw] tracking-[0.17em] whitespace-nowrap text-mut-2 uppercase">
              {index} / {eyebrow}
            </span>
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="square"
              className="ml-[0.8cqw] w-[2.6cqw] shrink-0 text-ink transition-transform duration-300 group-hover:translate-x-[0.3cqw] group-hover:-translate-y-[0.3cqw]"
              aria-hidden
            >
              <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
            </svg>
          </div>

          {/* the mock fills this well */}
          <div className="relative aspect-[1.3] w-full shrink-0 overflow-hidden [container-type:inline-size]">
            {children}
          </div>

          {/* caption on a shared baseline */}
          <p className="shrink-0 border-t border-line px-[2.4cqw] py-[1.7cqw] font-mono text-[2.5cqw] tracking-[0.12em] text-mut uppercase [container-type:inline-size]">
            {caption}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- mocks ---
   Sticker language: heavy ink outlines, hard offset shadows, saturated slabs,
   oversized ghost type behind. Everything is sized in `cqw` so it holds at
   every card width. */

/** 100ToolCrate — a red sticker slab over sticker chips. */
function ToolCrateMock() {
  const chips = ['JSON', 'Image', 'QR', 'Calculators'];
  return (
    <div className="absolute inset-0 overflow-hidden bg-paper-2">
      {/* ghost numeral, as the reference ghosts $NVDA behind its hero */}
      <span
        aria-hidden
        className="pointer-events-none absolute top-[1cqw] right-[3cqw] font-display text-[44cqw] leading-none font-extrabold text-ink/[0.05] select-none"
      >
        100
      </span>

      <div className="relative flex h-full flex-col justify-center px-[3.6cqw] py-[3.2cqw]">
        {/* red slab */}
        <div className="relative -rotate-[1.6deg] rounded-[2.6cqw] border-[0.62cqw] border-ink bg-red px-[3.4cqw] pt-[2.8cqw] pb-[3cqw] shadow-[0.9cqw_1.1cqw_0_0_var(--color-ink)]">
          <div className="flex items-baseline justify-between gap-[2cqw]">
            <span className="font-mono text-[2.05cqw] tracking-[0.2em] text-white/85 uppercase">
              100toolcrate
            </span>
            <span className="rounded-[6cqw] border-[0.42cqw] border-white/70 px-[1.5cqw] py-[0.5cqw] font-mono text-[1.75cqw] tracking-[0.12em] text-white uppercase">
              100+ tools
            </span>
          </div>
          <p className="mt-[1.6cqw] font-display text-[9.2cqw] leading-[0.88] font-extrabold tracking-[-0.03em] text-white">
            Less searching.
            <br />
            More doing.
          </p>
        </div>

        {/* sticker chips */}
        <div className="mt-[4.2cqw] flex flex-wrap items-center gap-[1.3cqw]">
          {chips.map((c, i) => (
            <span
              key={c}
              className={`rounded-[9cqw] border-[0.5cqw] border-ink bg-white px-[2.2cqw] py-[1cqw] font-mono text-[2cqw] font-semibold tracking-[0.1em] text-ink uppercase shadow-[0.5cqw_0.6cqw_0_0_var(--color-ink)] ${
                i % 2 ? 'rotate-[1.6deg]' : '-rotate-[1.8deg]'
              }`}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Salah Companion — a device with a glowing countdown and sticker badges. */
function SalahMock() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-white">
      {/* sunburst */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'repeating-conic-gradient(from 0deg at 50% 32%, rgba(0,0,0,0.05) 0deg 1.8deg, transparent 1.8deg 8deg)',
        }}
      />
      {/* ghost countdown */}
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-[9cqw] left-1/2 -translate-x-1/2 font-display text-[40cqw] leading-none font-extrabold text-ink/[0.035] select-none"
      >
        05
      </span>

      <div className="relative flex h-full items-center justify-center">
        {/* phone */}
        <div className="relative -rotate-[2deg] w-[46cqw] overflow-hidden rounded-[4.6cqw] border-[0.7cqw] border-ink bg-white shadow-[1cqw_1.2cqw_0_0_var(--color-ink)]">
          {/* status bar — the detail that makes this read as a phone */}
          <div className="flex shrink-0 items-center justify-between border-b border-line px-[2.4cqw] py-[1.4cqw]">
            <span className="font-mono text-[1.7cqw] font-semibold text-ink">9:41</span>
            <span className="h-[1.1cqw] w-[9cqw] rounded-full bg-ink" />
            <span className="font-mono text-[1.7cqw] text-ink/40">▮▮</span>
          </div>

          <div className="flex flex-col items-center px-[2.2cqw] pt-[1.8cqw] pb-[2.4cqw] text-center">
            <span className="font-mono text-[1.9cqw] tracking-[0.2em] text-mut uppercase">
              Salah
            </span>
            <p className="mt-[1.2cqw] font-display text-[6.4cqw] leading-[0.94] font-extrabold tracking-[-0.03em] text-ink">
              Your daily
              <br />
              companion.
            </p>

            {/* countdown slab */}
            <div className="mt-[2.4cqw] w-full rounded-[1.8cqw] border-[0.5cqw] border-ink bg-red py-[1.4cqw] shadow-[0.45cqw_0.55cqw_0_0_var(--color-ink)]">
              <p className="font-display text-[9.6cqw] leading-none font-extrabold tracking-[-0.04em] text-white">
                05:12
              </p>
            </div>

            <span className="mt-[1.8cqw] font-mono text-[1.9cqw] tracking-[0.16em] text-mut uppercase">
              Fajr
            </span>

            <div className="mt-[2.4cqw] flex w-full items-center justify-center gap-[1.2cqw]">
              {['Qibla', 'Quran'].map((t) => (
                <span
                  key={t}
                  className="rounded-[6cqw] border-[0.4cqw] border-ink px-[1.8cqw] py-[0.7cqw] font-mono text-[1.75cqw] tracking-[0.08em] text-ink uppercase"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-[2.6cqw] flex w-full items-center justify-around border-t border-line pt-[1.4cqw]">
              {['Today', 'Qibla', 'Read'].map((t, i) => (
                <span
                  key={t}
                  className={`font-mono text-[1.6cqw] tracking-[0.08em] uppercase ${
                    i === 0 ? 'text-red' : 'text-mut-2'
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* sticker badges */}
        <span className="absolute top-[15cqw] right-[2.4cqw] rotate-[9deg] rounded-[1.6cqw] border-[0.55cqw] border-ink bg-ink px-[2.2cqw] py-[1.2cqw] font-mono text-[1.95cqw] font-semibold tracking-[0.12em] text-paper uppercase shadow-[0.5cqw_0.6cqw_0_0_var(--color-red)]">
          Offline
        </span>
        <span className="absolute bottom-[15cqw] left-[2.4cqw] -rotate-[8deg] rounded-[1.6cqw] border-[0.55cqw] border-ink bg-white px-[2.2cqw] py-[1.2cqw] font-mono text-[1.95cqw] font-semibold tracking-[0.12em] text-ink uppercase shadow-[0.5cqw_0.6cqw_0_0_var(--color-ink)]">
          Private
        </span>
      </div>
    </div>
  );
}

/** Systems — the dark counterpart: outlined layers, one red slab. */
function SystemsMock() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-ink text-paper">
      {/* dot grid, a quieter ghost than a giant wordmark */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage: 'radial-gradient(var(--color-paper) 0.6px, transparent 0.6px)',
          backgroundSize: '2.6cqw 2.6cqw',
        }}
      />

      <div className="relative flex h-full flex-col justify-center gap-[1.5cqw] px-[3.4cqw]">
        <span className="mb-[0.8cqw] font-mono text-[2.15cqw] font-semibold tracking-[0.2em] text-paper/60 uppercase">
          Under the hood
        </span>

        <Layer>Your application</Layer>
        <Arrow />
        <div className="grid grid-cols-3 gap-[1.4cqw]">
          <Layer small>Auth</Layer>
          <Layer small>API</Layer>
          <Layer small>Payments</Layer>
        </div>
        <Arrow />
        {/* the punchline, in red */}
        <div className="rounded-[1.8cqw] border-[0.55cqw] border-paper bg-red px-[2cqw] py-[2.2cqw] text-center shadow-[0.6cqw_0.7cqw_0_0_var(--color-paper)]">
          <span className="font-mono text-[2.35cqw] font-semibold tracking-[0.16em] text-white uppercase">
            Secure data layer
          </span>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-paper/15 px-[3.4cqw] py-[1.9cqw]">
        <span className="font-mono text-[1.95cqw] tracking-[0.13em] text-paper/45 uppercase">
          Postgres · RLS
        </span>
        <span className="font-mono text-[1.95cqw] tracking-[0.13em] text-paper/45 uppercase">
          99.9% uptime
        </span>
      </div>
    </div>
  );
}

function Layer({ children, small }: { children: React.ReactNode; small?: boolean }) {
  return (
    <div
      className={`rounded-[1.6cqw] border-[0.5cqw] border-paper/45 text-center font-mono uppercase ${
        small
          ? 'py-[1.5cqw] text-[2.05cqw] tracking-[0.1em] text-paper/80'
          : 'py-[2cqw] text-[2.35cqw] tracking-[0.16em] text-paper'
      }`}
    >
      {children}
    </div>
  );
}

function Arrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="var(--color-red)"
      strokeWidth="2.6"
      strokeLinecap="square"
      className="mx-auto w-[2.4cqw]"
      aria-hidden
    >
      <path d="M8 2.5v11M3.6 9l4.4 4.5L12.4 9" />
    </svg>
  );
}
