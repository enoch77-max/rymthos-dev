import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Currency } from '../../types';
import { useBodyScrollLock, useFocusTrap } from '../../hooks';

const links = [
  { label: 'App demos', href: '#app-demos' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Stack', href: '#stack' },
  { label: 'Craft', href: '#craft' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#studio' },
];

function CurrencySwitch({
  currency,
  onChange,
}: {
  currency: Currency;
  onChange: (c: Currency) => void;
}) {
  return (
    <div className="currency-switch" role="group" aria-label="Currency">
      {(['USD', 'BDT'] as const).map((c) => (
        <button key={c} type="button" aria-pressed={currency === c} onClick={() => onChange(c)}>
          {c}
        </button>
      ))}
    </div>
  );
}

export default function Navbar({
  currency = 'USD',
  onToggleCurrency,
  onOpenCalc,
  onNavigateHome,
  isServicesPage = false,
}: {
  currency?: Currency;
  onToggleCurrency?: (c: Currency) => void;
  onOpenCalc?: () => void;
  onNavigateServices?: () => void;
  onNavigateHome?: (anchor?: string) => void;
  isServicesPage?: boolean;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const sheetRef = useRef<HTMLDivElement>(null);
  useBodyScrollLock(open);
  useFocusTrap(open, sheetRef);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section being read; sections without a link clear it.
  useEffect(() => {
    const ids = new Set(links.map((l) => l.href.slice(1)));
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
    if (!sections.length) {
      setActive('');
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActive(ids.has(visible.target.id) ? visible.target.id : '');
        }
      },
      { rootMargin: '-18% 0px -62% 0px', threshold: [0, 0.1, 0.4] }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [isServicesPage]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    if (isServicesPage) onNavigateHome?.(href);
    else document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const start = () => {
    setOpen(false);
    onOpenCalc?.();
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <div className="shell site-header__inner">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              if (isServicesPage) onNavigateHome?.('#home');
              else go('#home');
            }}
            className="brand"
            aria-label="Rymthos Dev — home"
          >
            <span className="brand__mark" aria-hidden>
              R
            </span>
            <span>
              Rymthos<span className="brand__dev">Dev</span>
            </span>
          </a>

          <nav className="site-nav" aria-label="Primary">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                aria-current={active === l.href.slice(1) ? 'location' : undefined}
                className={active === l.href.slice(1) ? 'is-active' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.href);
                }}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            {onToggleCurrency && <CurrencySwitch currency={currency} onChange={onToggleCurrency} />}
            <button type="button" className="btn btn--sm header-cta btn-primary" onClick={start}>
              Start a project <ArrowUpRight size={14} aria-hidden />
            </button>
            <button
              type="button"
              className="menu-btn"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          ref={sheetRef}
          className="mobile-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          tabIndex={-1}
        >
          <nav aria-label="Mobile">
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                style={{ '--i': i } as CSSProperties}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.href);
                }}
              >
                {l.label}
                <small>{String(i + 1).padStart(2, '0')}</small>
              </a>
            ))}
          </nav>
          <div className="mobile-sheet__foot">
            {onToggleCurrency && <CurrencySwitch currency={currency} onChange={onToggleCurrency} />}
            <button type="button" className="btn btn--accent" onClick={start}>
              Start a project <ArrowUpRight size={16} aria-hidden />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
