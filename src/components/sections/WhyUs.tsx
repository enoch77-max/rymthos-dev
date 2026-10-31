import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { ChevronsLeftRight } from 'lucide-react';

const BUDS = {
  hero: 'https://images.pexels.com/photos/30981655/pexels-photo-30981655.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
  alt: 'https://images.pexels.com/photos/6867258/pexels-photo-6867258.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
  case: 'https://images.pexels.com/photos/36625733/pexels-photo-36625733.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
  plain:
    'https://images.pexels.com/photos/28582648/pexels-photo-28582648.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
};

const STAGE_W = 640;
const STAGE_H = 460;
const APPLE_FONT =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', Helvetica, Arial, sans-serif";

/* =====================================================================
   BEFORE — a real 2011 small-business site. No parody colors:
   gray gradients, Times New Roman, default blue links, table borders.
   ===================================================================== */
function BeforeStore() {
  const cell = 'border border-[#c9c9c9] p-1.5 bg-white align-top';
  return (
    <div
      className="absolute inset-0 overflow-hidden bg-[#f2f2f2] text-[#222]"
      style={{ fontFamily: "'Times New Roman', Times, serif" }}
    >
      {/* gray gradient header bar */}
      <div
        className="flex items-baseline justify-between border-b border-[#9a9a9a] px-3 py-2"
        style={{ background: 'linear-gradient(#e8e8e8, #c4c4c4)' }}
      >
        <span className="text-[14px] font-bold text-[#1a1a8c]">MegaSoundz Electronics</span>
        <span className="text-[8px] text-[#555] italic">Home of Bluetooth Earbuds</span>
      </div>

      {/* pipe-separated default links, mismatched sizes */}
      <div
        className="border-b border-[#c9c9c9] bg-white px-3 py-1.5 text-[#0000ee]"
        style={{ fontFamily: 'Arial, sans-serif' }}
      >
        <span className="text-[9px] underline">Home</span>
        <span className="text-[8px] text-[#777]"> | </span>
        <span className="text-[8px] underline">Products</span>
        <span className="text-[8px] text-[#777]"> | </span>
        <span className="text-[10px] font-bold underline">Earbuds</span>
        <span className="text-[8px] text-[#777]"> | </span>
        <span className="text-[8px] underline">About Us</span>
        <span className="text-[8px] text-[#777]"> | </span>
        <span className="text-[8px] underline">Contact</span>
      </div>

      {/* stretched banner photo with Times overlay */}
      <div className="relative mx-2 mt-2 h-[86px] overflow-hidden border border-[#9a9a9a]">
        <img
          src={BUDS.plain}
          alt=""
          className="absolute inset-0 h-full w-full"
          style={{ objectFit: 'fill' }}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-[16px] font-bold text-white">BLUETOOTH EARBUDS</span>
          <span className="text-[9px] text-[#e0e0e0]">High Quality Sound at Low Prices!!</span>
        </div>
      </div>

      <div className="mt-2 px-2" style={{ fontFamily: 'Arial, sans-serif' }}>
        <p
          className="mb-1.5 text-[8px] font-bold text-[#800000]"
          style={{ fontFamily: "'Times New Roman', serif" }}
        >
          Welcome to our website!!! We sell the best earbuds.{' '}
          <span className="text-[#cc0000]">SALE going on now.</span>
        </p>

        {/* the product table */}
        <table
          className="w-full border-collapse text-[7.5px]"
          style={{ fontFamily: 'Arial, sans-serif' }}
        >
          <tbody>
            <tr>
              <td className={cell} style={{ width: '33%' }}>
                <div className="mb-1 h-[44px] overflow-hidden border border-[#ddd]">
                  <img
                    src={BUDS.plain}
                    alt=""
                    className="h-full w-full"
                    style={{
                      objectFit: 'cover',
                      objectPosition: '15% 75%',
                      transform: 'scale(1.9)',
                    }}
                    loading="lazy"
                  />
                </div>
                <div className="text-[7px] font-bold">Bluetooth Earbud V2</div>
                <div className="mt-0.5 text-[8px]">
                  Price: <b>$19.99</b> <span className="font-bold text-[#cc0000]">SALE!</span>
                </div>
                <button
                  className="mt-1 border border-[#8a8a8a] bg-[#e4e4e4] px-2 py-0.5 text-[7px]"
                  style={{ boxShadow: 'inset 1px 1px 0 #fff, inset -1px -1px 0 #aaa' }}
                >
                  Add to Cart
                </button>
              </td>
              <td className={cell} style={{ width: '34%' }}>
                <div className="mb-1 h-[44px] overflow-hidden border border-[#ddd] bg-white">
                  <img
                    src={BUDS.case}
                    alt=""
                    className="h-full w-full"
                    style={{ objectFit: 'cover', objectPosition: '50% 10%' }}
                    loading="lazy"
                  />
                </div>
                <div className="text-[7px] font-bold">Earbud + Charging Box</div>
                <div className="mt-0.5 text-[8px]">
                  Price: <b>Call for price</b>
                </div>
                <button
                  className="mt-1 border border-[#8a8a8a] bg-[#e4e4e4] px-2 py-0.5 text-[7px]"
                  style={{ boxShadow: 'inset 1px 1px 0 #fff, inset -1px -1px 0 #aaa' }}
                >
                  Enquire
                </button>
              </td>
              <td className={cell} style={{ width: '33%' }}>
                <div className="mb-1 h-[44px] overflow-hidden border border-[#ddd]">
                  <img
                    src={BUDS.alt}
                    alt=""
                    className="h-full w-full"
                    style={{ objectFit: 'cover', objectPosition: '88% 50%' }}
                    loading="lazy"
                  />
                </div>
                <div className="text-[7px] font-bold">Pro Model (NEW)</div>
                <div className="mt-0.5 text-[8px]">
                  Price: <b>$29.99</b>
                </div>
                <button
                  className="mt-1 border border-[#8a8a8a] bg-[#e4e4e4] px-2 py-0.5 text-[7px]"
                  style={{ boxShadow: 'inset 1px 1px 0 #fff, inset -1px -1px 0 #aaa' }}
                >
                  Add to Cart
                </button>
              </td>
            </tr>
          </tbody>
        </table>

        <p className="mt-1.5 text-[7px] text-[#555]">
          <span className="text-[#0000ee] underline">Click here</span> to email us for orders.
          Delivery takes 2-3 weeks.
        </p>
      </div>

      {/* footer: counter + browser note */}
      <div
        className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[#c9c9c9] bg-white px-3 py-1.5"
        style={{ fontFamily: 'Arial, sans-serif' }}
      >
        <span className="flex items-center gap-1.5 text-[7px] text-[#555]">
          Visitors:
          <span
            className="bg-black px-1 py-0.5 font-bold tracking-[0.2em] text-[#33ff33]"
            style={{ fontFamily: "'Courier New', monospace" }}
          >
            000133
          </span>
        </span>
        <span className="text-[6.5px] text-[#6b6b6b] italic">
          Best viewed in Internet Explorer at 1024 x 768 · Last updated: March 2011
        </span>
      </div>
    </div>
  );
}

/* =====================================================================
   AFTER — "Aero Buds Pro" · a clean Apple-style product page.
   The open case is a real studio shot; it tilts a few degrees toward
   the cursor and nothing floats on its own.
   ===================================================================== */
function AfterStore() {
  const tiltRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateY(${px * 7}deg) rotateX(${-py * 5}deg) scale(1.03)`;
  };
  const onLeave = () => {
    const el = tiltRef.current;
    if (el) el.style.transform = 'rotateY(0deg) rotateX(0deg) scale(1)';
  };

  return (
    <div
      className="absolute inset-0 overflow-hidden bg-[#0a0a0c] text-white"
      style={{ fontFamily: APPLE_FONT }}
    >
      {/* soft glow behind the product */}
      <div className="absolute bottom-[18%] left-1/2 h-[200px] w-[420px] -translate-x-1/2 rounded-full bg-[#ff2d3f]/10 blur-[90px]" />

      {/* nav */}
      <div
        className="absolute inset-x-0 top-0 z-20 flex h-[30px] items-center justify-center gap-6 border-b border-white/8"
        style={{
          background: 'rgba(10,10,12,0.72)',
          backdropFilter: 'saturate(180%) blur(14px)',
          WebkitBackdropFilter: 'saturate(180%) blur(14px)',
        }}
      >
        <span className="text-[11px] font-semibold tracking-[-0.02em]">aero</span>
        {['Buds', 'Pro', 'Max', 'Compare', 'Support'].map((l) => (
          <span key={l} className="text-[8.5px] text-white/60">
            {l}
          </span>
        ))}
      </div>

      {/* copy */}
      <div className="absolute inset-x-0 top-[30px] z-10 px-6 pt-4 text-center">
        <span className="text-[8px] font-semibold text-[#ff9f0a]">New</span>
        <h3 className="mt-0.5 text-[34px] leading-[1.02] font-semibold tracking-[-0.025em]">
          Aero Buds Pro
        </h3>
        <p className="mt-1 text-[13px] text-white/85">Silence, engineered.</p>
        <p className="mt-1 text-[9px] text-white/45">
          Adaptive noise cancellation. 30-hour battery. Spatial audio.
        </p>
        <div className="mt-2 flex items-center justify-center gap-5 text-[11px]">
          <span className="text-[#2997ff]">Learn more ›</span>
          <span className="text-[#2997ff]">Buy ›</span>
        </div>
      </div>

      {/* product photo — open case, studio shot, pointer tilt only */}
      <div
        className="absolute inset-x-0 top-[122px] bottom-0"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ perspective: '1100px' }}
      >
        <div
          ref={tiltRef}
          className="relative h-full w-full transition-transform duration-300 ease-out will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <img
            src={BUDS.case}
            alt="Aero Buds Pro in the open charging case"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-[50%_62%]"
          />
        </div>
      </div>

      {/* price + finishes */}
      <div className="absolute inset-x-0 bottom-2.5 z-10 flex items-center justify-center gap-5">
        <span className="text-[9px] font-medium text-white/70 drop-shadow">
          From $249 · or $20.75/mo
        </span>
        <span className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full border border-white/40 bg-white" />
          <span className="h-3 w-3 rounded-full border border-white/25 bg-[#3a3a3c]" />
        </span>
      </div>
    </div>
  );
}

/* ---- helpers ---- */
function Count({
  to,
  decimals = 0,
  suffix = '',
}: {
  to: number;
  decimals?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '300px 0px' });
  const reduced = useReducedMotion();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setV(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / 1200, 1);
      setV(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, reduced]);
  return (
    <span ref={ref} className="tabular-nums">
      {v.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* =====================================================================
   The comparison stage
   ===================================================================== */
export default function WhyUs() {
  const ref = useRef(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '600px 0px' });
  const reduced = useReducedMotion();
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [width, setWidth] = useState(0);
  const interacted = useRef(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reduced) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      if (interacted.current) return;
      const p = Math.min((now - start) / 1400, 1);
      setPos(12 + (1 - Math.pow(1 - p, 3)) * 38);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced]);

  const onDown = (e: React.PointerEvent) => {
    interacted.current = true;
    setDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!dragging || !wrapRef.current) return;
    const r = wrapRef.current.getBoundingClientRect();
    setPos(Math.min(98.5, Math.max(1.5, ((e.clientX - r.left) / r.width) * 100)));
  };
  const onUp = () => setDragging(false);

  const scale = width ? width / STAGE_W : 0;

  return (
    <section
      id="why-us"
      ref={ref}
      className="relative w-full max-w-full overflow-hidden border-y-2 border-ink bg-paper-2 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1100px] px-5 lg:px-10">
        <div className="mb-10 text-center">
          <div className="t-label mb-4 text-verm">(03) · HARD TRUTHS</div>
          <h2 className="t-display text-3xl leading-[0.95] text-ink sm:text-5xl md:text-6xl lg:text-7xl">
            Same earbuds.
            <br />
            Two <span className="text-verm">fates.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm text-mut">
            One struggling gadget shop, rebuilt from the ground up. Drag the handle: left is the
            site that was losing them money, right is the one that prints it.
          </p>
        </div>

        <div
          ref={wrapRef}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          className="hard-shadow relative mx-auto w-full max-w-full cursor-ew-resize touch-none overflow-hidden border-2 border-ink contain-paint select-none"
          style={{
            height: width ? (width * STAGE_H) / STAGE_W : undefined,
            aspectRatio: width ? undefined : `${STAGE_W} / ${STAGE_H}`,
          }}
        >
          <div
            className="absolute top-0 left-0 origin-top-left"
            style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}
          >
            <AfterStore />
          </div>
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <div
              className="absolute top-0 left-0 origin-top-left"
              style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}
            >
              <BeforeStore />
            </div>
          </div>

          <div
            className={`t-label pointer-events-none absolute top-2.5 left-2.5 z-10 bg-[#1d1d1f]/85 px-2.5 py-1.5 tracking-widest text-white transition-opacity duration-300 ${pos > 14 ? 'opacity-100' : 'opacity-0'}`}
          >
            YOUR SITE · BEFORE
          </div>
          <div
            className={`t-label pointer-events-none absolute top-[38px] right-2.5 z-10 bg-white/90 px-2.5 py-1.5 tracking-widest text-[#1d1d1f] transition-opacity duration-300 ${pos < 86 ? 'opacity-100' : 'opacity-0'}`}
          >
            YOUR SITE · AFTER
          </div>

          <div
            className="absolute top-0 bottom-0 left-0 w-[3px] bg-ink"
            style={{
              transform: `translateX(${(pos / 100) * width - 1.5}px)`,
              transition: dragging ? 'none' : 'transform 160ms cubic-bezier(0.23, 1, 0.32, 1)',
            }}
          >
            <div
              className={`hard-shadow-sm absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center border-2 border-paper bg-ink text-paper transition-transform duration-150 ${dragging ? 'scale-90' : 'scale-100'}`}
            >
              <ChevronsLeftRight className="h-5 w-5" />
            </div>
          </div>
        </div>

        <div className="mx-auto mt-8 grid max-w-3xl grid-cols-3 gap-2 sm:gap-4 lg:gap-8">
          {[
            { label: 'First paint', from: '8.4s', to: <Count to={1.1} decimals={1} suffix="s" /> },
            { label: 'Mobile score', from: '38', to: <Count to={98} /> },
            { label: 'Conversion', from: '0.4%', to: <Count to={3.2} decimals={1} suffix="%" /> },
          ].map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.35 + i * 0.08, ease: [0.23, 1, 0.32, 1] }}
              className="min-w-0 border-l-2 border-ink pl-2 sm:pl-3 lg:pl-5"
            >
              <div className="t-label mb-1 truncate text-[9px] text-mut-2 sm:text-[10px]">
                {m.label}
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-2">
                <span className="text-xs font-bold text-paper/60 line-through decoration-red-400/60 sm:text-sm">
                  {m.from}
                </span>
                <span className="t-display text-xl text-emerald-600 sm:text-2xl lg:text-4xl">
                  {m.to}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-mut">
          Same product, same price, same founder.
          <span className="font-semibold text-ink">
            {' '}
            The only thing that changed is who built it.
          </span>
        </p>
      </div>
    </section>
  );
}
