import { useEffect, useRef, type ReactNode } from 'react';

/**
 * LifeLayer — global ambient life:
 *  - a soft cursor-following aura (desktop pointers only)
 *  - pointer position vars consumed by parallax helpers
 * Motion-safe: everything is transform/opacity only, and the whole layer
 * no-ops under prefers-reduced-motion.
 */
export default function LifeLayer({ children }: { children?: ReactNode }) {
  const auraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const aura = auraRef.current;
    if (!aura) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    let raf = 0;
    let tx = -600;
    let ty = -600;
    let x = tx;
    let y = ty;
    let shown = false;

    const loop = () => {
      raf = requestAnimationFrame(loop);
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      aura.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      if (!shown && tx > -500) {
        shown = true;
        aura.style.opacity = '1';
      }
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      tx = e.clientX;
      ty = e.clientY;
    };
    const onLeave = () => {
      shown = false;
      aura.style.opacity = '0';
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <>
      <div ref={auraRef} className="cursor-aura" aria-hidden />
      {children}
    </>
  );
}
