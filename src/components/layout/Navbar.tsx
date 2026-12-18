import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Moon, Sun, X } from 'lucide-react';
import { motion, useScroll } from 'framer-motion';
import { useBodyScrollLock, useFocusTrap } from '../../hooks';
import { Wordmark } from '../ui/Studio';

const sections = [
  { label: 'Work', href: '/#work' },
  { label: 'Services', href: '/#services' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'About', href: '/#about' },
  { label: 'FAQ', href: '/#faq' },
];

function ThemeSwitch() {
  const [night, setNight] = useState(false);
  useEffect(() => {
    setNight(document.documentElement.dataset.theme === 'night');
  }, []);
  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', night ? '#121d39' : '#a7d2f5');
  }, [night]);

  function toggle() {
    const theme = night ? 'day' : 'night';
    document.documentElement.dataset.theme = theme;
    setNight(!night);
    try {
      localStorage.setItem('rymthos_theme', theme);
    } catch {
      // The switch still works when storage is disabled.
    }
  }

  return (
    <button
      type="button"
      className="theme-switch"
      onClick={toggle}
      aria-label="Night mode"
      aria-pressed={night}
      title={`Switch to ${night ? 'day' : 'night'} mode`}
    >
      <Sun aria-hidden="true" />
      <Moon aria-hidden="true" />
    </button>
  );
}

export default function Navbar({ home }: { home: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const menu = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  useBodyScrollLock(open);
  useFocusTrap(open, menu);

  useEffect(() => {
    const nodes = home ? Array.from(document.querySelectorAll('main > section[id]')) : [];
    function update() {
      setScrolled(window.scrollY > 36);
      const visible = nodes.find(
        (section) => section.getBoundingClientRect().bottom > window.innerHeight * 0.28
      );
      setActive(visible?.id || '');
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [home]);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const resize = () => {
      if (window.innerWidth > 900) setOpen(false);
    };
    window.addEventListener('keydown', close);
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('keydown', close);
      window.removeEventListener('resize', resize);
    };
  }, [open]);

  const links = sections.map(({ label, href }) => {
    const section = href.slice(2);
    const anchor = home ? active : pathname.split('/')[1];
    const current = anchor === section ? 'location' : undefined;
    return (
      <Link key={label} to={href} aria-current={current} onClick={() => setOpen(false)}>
        {label}
      </Link>
    );
  });

  return (
    <>
      <header className={`site-header ${scrolled || !home ? 'solid' : ''}`}>
        <div className="shell header-row">
          <Link className="logo" to="/" aria-label="Rymthos Dev home">
            <Wordmark />
          </Link>
          <nav className="desktop-nav" aria-label="Main">
            {links}
          </nav>
          <div className="header-actions">
            <ThemeSwitch />
            <Link className="button" to="/#contact">
              Let&apos;s talk <ArrowUpRight />
            </Link>
            <button
              className="menu-toggle"
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
        <motion.div className="reading-progress" style={{ scaleX: scrollYProgress }} />
      </header>
      {open && (
        <div
          ref={menu}
          className="mobile-menu"
          tabIndex={-1}
          role="dialog"
          aria-label="Site menu"
          aria-modal="true"
        >
          <div className="shell">
            <div className="header-row">
              <Link
                className="logo"
                to="/"
                aria-label="Rymthos Dev home"
                onClick={() => setOpen(false)}
              >
                <Wordmark />
              </Link>
              <button
                className="menu-toggle"
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <X />
              </button>
            </div>
            <nav aria-label="Mobile">
              {links}
              <Link to="/your-business" onClick={() => setOpen(false)}>
                Business demo
              </Link>
              <Link to="/#contact" onClick={() => setOpen(false)}>
                Contact
              </Link>
            </nav>
            <Link className="button" to="/builder" onClick={() => setOpen(false)}>
              Start a project <ArrowUpRight />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
