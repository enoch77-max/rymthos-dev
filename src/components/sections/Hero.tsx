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

/* ---------------------------------------------------------------- mocks --- */

/** 100ToolCrate — the real tool index, in a browser window. */
function ToolCrateMock() {
  const tools = [
    { name: 'JSON formatter', tag: 'Data' },
    { name: 'Image tools', tag: 'Media' },
    { name: 'Converters', tag: 'Files' },
    { name: 'QR tools', tag: 'Share' },
  ];
  return (
    <div className="absolute inset-0 flex flex-col bg-white">
      {/* url bar */}
      <div className="flex shrink-0 items-center gap-[1.2cqw] border-b border-line px-[2.4cqw] py-[1.2cqw]">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-[2cqw] text-mut-2" aria-hidden>
          <rect x="3" y="7" width="10" height="7" />
          <path d="M5.5 7V5a2.5 2.5 0 015 0v2" />
        </svg>
        <span className="font-mono text-[2.2cqw] text-mut-2">100toolcrate.com</span>
      </div>

      <div className="flex flex-1 flex-col justify-between px-[4.2cqw] pt-[3.4cqw] pb-[3cqw]">
        <div className="flex items-baseline justify-between">
          <span className="font-display text-[4.4cqw] leading-none font-extrabold tracking-[-0.035em] text-ink">
            100ToolCrate
          </span>
          <span className="font-mono text-[2.1cqw] tracking-[0.15em] text-mut-2 uppercase">
            Utility platform
          </span>
        </div>

        <p className="mt-[3.4cqw] font-display text-[10.4cqw] leading-[1.03] font-extrabold tracking-[-0.03em] text-ink">
          Less searching.
          <br />
          More doing.
        </p>

        {/* search */}
        <div className="mt-[3.2cqw] flex items-center justify-between border border-line-2 px-[2.2cqw] py-[1.7cqw]">
          <span className="font-mono text-[2.5cqw] text-mut-2">Find your next useful tool</span>
          <span className="font-mono text-[2.2cqw] text-mut-2">⌘K</span>
        </div>

        {/* tool grid */}
        <div className="mt-[2.2cqw] grid flex-1 grid-rows-2 grid-cols-2 gap-[1.8cqw]">
          {tools.map((t) => (
            <div key={t.name} className="flex flex-col justify-center border border-line px-[2.2cqw] py-[1.8cqw]">
              <span className="font-display text-[3.2cqw] leading-tight font-semibold tracking-[-0.01em] text-ink">
                {t.name}
              </span>
              <span className="mt-[0.5cqw] font-mono text-[2cqw] tracking-[0.14em] text-mut-2 uppercase">
                {t.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Salah Companion — a device that reads as a device, plus a spec aside. */
function SalahMock() {
  return (
    <div className="absolute inset-0 flex items-stretch bg-paper-2">
      {/* sunburst, as in the reference */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          background:
            'repeating-conic-gradient(from 0deg at 42% 8%, rgba(0,0,0,0.055) 0deg 2.2deg, transparent 2.2deg 9deg)',
        }}
      />

      <div className="relative flex flex-1 items-center justify-center px-[3cqw] py-[2.6cqw]">
        {/* phone body */}
        <div className="relative flex h-full w-[46cqw] flex-col overflow-hidden rounded-[4.4cqw] border border-line-3 bg-white shadow-[0_18px_40px_-22px_rgba(0,0,0,0.5)]">
          <div className="flex shrink-0 justify-center pt-[1.6cqw]">
            <span className="h-[1.4cqw] w-[10cqw] rounded-full bg-ink" />
          </div>

          <div className="flex flex-1 flex-col items-center justify-center px-[2.2cqw] py-[1.6cqw] text-center">
            <span className="font-mono text-[2.05cqw] tracking-[0.17em] text-mut-2 uppercase">
              Salah companion
            </span>
            <p className="mt-[1.6cqw] font-display text-[5.4cqw] leading-[1.06] font-extrabold tracking-[-0.04em] text-ink">
              Your daily
              <br />
              companion.
            </p>
            <p className="mt-[2.2cqw] font-display text-[12.5cqw] leading-none font-extrabold tracking-[-0.05em] text-red">
              05:12
            </p>
            <span className="mt-[1.8cqw] font-mono text-[1.95cqw] tracking-[0.16em] text-mut-2 uppercase">
              Fajr · prayer times
            </span>

            <div className="mt-[3cqw] grid w-full grid-cols-3 gap-[1.2cqw]">
              {['Prayer', 'Qibla', 'Quran'].map((t) => (
                <div key={t} className="border border-line py-[1.2cqw] text-center">
                  <span className="font-mono text-[1.85cqw] tracking-[0.06em] text-mut uppercase">
                    {t}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* tab bar, so the screen reads as a real app */}
          <div className="flex shrink-0 items-center justify-around border-t border-line px-[2cqw] pt-[1.6cqw] pb-[2.4cqw]">
            {['Today', 'Qibla', 'Read'].map((t, i) => (
              <span
                key={t}
                className={`font-mono text-[1.75cqw] tracking-[0.08em] uppercase ${
                  i === 0 ? 'text-red' : 'text-mut-2'
                }`}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* spec aside, as in the reference */}
      <div className="relative flex w-[34cqw] shrink-0 flex-col justify-center pr-[3cqw]">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          className="mb-[2.2cqw] w-[5.4cqw] text-ink"
          aria-hidden
        >
          <rect x="7" y="2.5" width="10" height="19" rx="2.2" />
          <path d="M10.5 19.4h3" />
        </svg>
        <span className="font-mono text-[2.2cqw] leading-[1.7] tracking-[0.1em] text-mut uppercase">
          Offline first.
          <br />
          Privacy always.
        </span>
      </div>
    </div>
  );
}

/** Systems — the stack, dark to the card edges. */
function SystemsMock() {
  return (
    <div className="absolute inset-0 flex flex-col bg-ink text-paper">
      <span className="block px-[3.6cqw] pt-[3.2cqw] font-mono text-[2.2cqw] tracking-[0.19em] text-paper/45 uppercase">
        What&apos;s under the hood
      </span>

      <div className="flex flex-1 flex-col justify-between py-[3.4cqw] pl-[3.6cqw] pr-[3.6cqw]">
        <Layer>Your application</Layer>
        <Arrow />
        <div className="grid grid-cols-3 gap-[1.6cqw]">
          <Layer small>Auth</Layer>
          <Layer small>API</Layer>
          <Layer small>Payments</Layer>
        </div>
        <Arrow />
        <Layer>Secure data layer</Layer>
      </div>

      <div className="flex items-center justify-between border-t border-paper/15 px-[3.6cqw] py-[2.4cqw]">
        <span className="font-mono text-[2.1cqw] tracking-[0.13em] text-paper/35 uppercase">
          Postgres · RLS
        </span>
        <span className="font-mono text-[2.1cqw] tracking-[0.13em] text-paper/35 uppercase">
          99.9% uptime
        </span>
      </div>
    </div>
  );
}

function Layer({ children, small }: { children: React.ReactNode; small?: boolean }) {
  return (
    <div
      className={`border border-paper/30 text-center font-mono uppercase ${
        small
          ? 'py-[1.5cqw] text-[2.1cqw] tracking-[0.1em] text-paper/80'
          : 'py-[2.2cqw] text-[2.4cqw] tracking-[0.16em] text-paper'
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
      strokeWidth="2.2"
      strokeLinecap="square"
      className="mx-auto w-[2.6cqw]"
      aria-hidden
    >
      <path d="M8 3v10M4 9l4 4 4-4" />
    </svg>
  );
}
