import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Motion layer: scroll reveals, a progress hairline, and hero parallax.
 *
 * Native scrolling is used. CSS scroll-behavior: smooth handles anchor motion
 * (including from JavaScript .scrollIntoView calls). That means touch keeps
 * real momentum and there is nothing running on the main thread per wheel tick.
 * The pointer parallax writes --mx/--my only to the hero subtree.
 */
export default function MotionLayer() {
  const { pathname } = useLocation();
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const main = document.getElementById('main');
    if (!main) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;

    const reveal = (el: Element) => el.setAttribute('data-revealed', '');
    const pending = (scope: ParentNode) =>
      Array.from(scope.querySelectorAll<HTMLElement>('[data-reveal]:not([data-revealed])'));

    if (reduce || !('IntersectionObserver' in window)) {
      pending(main).forEach(reveal);
      const lateStatic = new MutationObserver(() => pending(main).forEach(reveal));
      lateStatic.observe(main, { childList: true, subtree: true });
      return () => lateStatic.disconnect();
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
    );

    const arm = (items: HTMLElement[]) => {
      items.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.96 && r.bottom > 0) reveal(el);
        else io.observe(el);
      });
    };

    const frame = requestAnimationFrame(() => {
      arm(pending(main));
      root.classList.add('reveal-ready');
    });

    let queued = 0;
    const late = new MutationObserver(() => {
      if (queued) return;
      queued = requestAnimationFrame(() => {
        queued = 0;
        arm(pending(main));
      });
    });
    late.observe(main, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(queued);
      late.disconnect();
      io.disconnect();
    };
  }, [pathname]);

  // Progress hairline + hero parallax only; always rAF-coalesced.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    let raf = 0;
    let scrollDirty = true;
    let pointerDirty = false;
    let mx = 0;
    let my = 0;

    const draw = () => {
      raf = 0;
      if (scrollDirty) {
        scrollDirty = false;
        const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
        if (barRef.current)
          barRef.current.style.transform = `scaleX(${Math.min(1, scrollY / max)})`;
      }
      if (pointerDirty && !reduce && fine) {
        pointerDirty = false;
        const hero = document.getElementById('home');
        if (hero && scrollY < innerHeight * 1.2) {
          hero.style.setProperty('--mx', ((mx / innerWidth) * 2 - 1).toFixed(3));
          hero.style.setProperty('--my', ((my / innerHeight) * 2 - 1).toFixed(3));
        }
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const onScroll = () => {
      scrollDirty = true;
      schedule();
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX;
      my = e.clientY;
      pointerDirty = true;
      schedule();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointer, { passive: true });
    schedule();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('pointermove', onPointer);
    };
  }, []);

  return (
    <div
      aria-hidden
      style={{ position: 'fixed', inset: '0 0 auto 0', zIndex: 100, height: 2, pointerEvents: 'none' }}
    >
      <div
        ref={barRef}
        style={{
          height: '100%',
          background: 'var(--color-red)',
          transform: 'scaleX(0)',
          transformOrigin: 'left',
        }}
      />
    </div>
  );
}
