import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';
import { useBodyScrollLock, useFocusTrap } from '../../hooks';
import { Wordmark } from '../ui/Studio';

const sections = [
  { label: 'Work', href: '/#work' },
  { label: 'Services', href: '/#services' },
  { label: 'Your business', href: '/your-business' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'About', href: '/#about' },
  { label: 'FAQ', href: '/#faq' },
];

export default function Navbar({ home }: { home: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const menu = useRef<HTMLDivElement>(null);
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
      if (window.innerWidth > 860) setOpen(false);
    };
    window.addEventListener('keydown', close);
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('keydown', close);
      window.removeEventListener('resize', resize);
    };
  }, [open]);

  const links = sections.map(({ label, href }) => {
    const section = href.startsWith('/#') ? href.slice(2) : '';
    const current =
      href === '/your-business'
        ? pathname.replace(/\/+$/, '') === '/your-business'
          ? 'page'
          : undefined
        : active === section
          ? 'location'
          : undefined;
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
