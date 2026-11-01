import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowUp,
  Calculator,
  Mail,
  Phone,
  MessageCircle,
} from 'lucide-react';
import { SA_PHONE_NUMBER, SA_PHONE_RAW, BD_PHONE_DISPLAY, WA_NUMBER, EMAIL } from '../../lib/lead';
import type { Currency } from '../../types';

const links = [
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '#projects' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Care', href: '#care' },
  { label: 'FAQ', href: '#assurance' },
];

export default function Navbar({
  currency = 'USD',
  onToggleCurrency,
  onOpenCalc,
  onNavigateServices,
  onNavigateHome,
  isServicesPage = false,
}: {
  currency?: Currency;
  onToggleCurrency?: (c: Currency) => void;
  onOpenCalc: () => void;
  onNavigateServices?: () => void;
  onNavigateHome?: (anchor?: string) => void;
  isServicesPage?: boolean;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [showTop, setShowTop] = useState(false);
  const [time, setTime] = useState('');
  const [quarter, setQuarter] = useState('');

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          setScrolled(scrollY > 24);
          setShowTop(scrollY > 700);

          if (isServicesPage) {
            setActive('services');
            ticking = false;
            return;
          }

          // At top of homepage (Hero section), no section is active
          if (scrollY < 200) {
            setActive('');
            ticking = false;
            return;
          }

          const ids = [
            ...links.filter((l) => l.href.startsWith('#')).map((l) => l.href.slice(1)),
            'contact',
          ];
          let currentActive = '';
          for (let i = ids.length - 1; i >= 0; i--) {
            const el = document.getElementById(ids[i]);
            if (el && el.getBoundingClientRect().top <= 160) {
              currentActive = ids[i];
              break;
            }
          }
          setActive(currentActive);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    const tick = () => {
      const d = new Date();
      setTime(
        d.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZone: 'UTC',
        })
      );
      setQuarter(`Q${Math.floor(d.getMonth() / 3) + 1} ${d.getFullYear()}`);
    };
    tick();
    const i = setInterval(tick, 30000);
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearInterval(i);
    };
  }, [isServicesPage]);

  // Synchronize active link immediately whenever page route changes
  useEffect(() => {
    if (isServicesPage) {
      setActive('services');
    } else {
      if (window.scrollY < 200) {
        setActive('');
      } else {
        const ids = [
          ...links.filter((l) => l.href.startsWith('#')).map((l) => l.href.slice(1)),
          'contact',
        ];
        let currentActive = '';
        for (let i = ids.length - 1; i >= 0; i--) {
          const el = document.getElementById(ids[i]);
          if (el && el.getBoundingClientRect().top <= 160) {
            currentActive = ids[i];
            break;
          }
        }
        setActive(currentActive);
      }
    }
  }, [isServicesPage]);

  const go = (h: string) => {
    setOpen(false);
    if (h === '#home') {
      setActive('');
      if (isServicesPage && onNavigateHome) {
        onNavigateHome('#home');
        return;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (h === '/services') {
      setActive('services');
      if (onNavigateServices) {
        onNavigateServices();
      } else {
        window.location.assign('/services');
      }
      return;
    }
    if (isServicesPage && onNavigateHome) {
      onNavigateHome(h);
      return;
    }
    setTimeout(() => document.querySelector(h)?.scrollIntoView({ behavior: 'smooth' }), 50);
  };

  return (
    <>
      {/* status strip */}
      <div className="fixed top-0 right-0 left-0 z-[70] bg-ink text-paper">
        <div className="mx-auto flex h-8 max-w-[1440px] items-center justify-between gap-2 px-5 lg:px-10">
          <div className="flex min-w-0 items-center gap-2 overflow-hidden sm:gap-4">
            <span className="t-label hidden shrink-0 text-paper/50 sm:block">SYS.STATUS</span>
            <span className="t-label flex min-w-0 items-center gap-1.5 truncate text-paper">
              <span className="pulse-dot h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
              <span className="truncate">Global sprint slots open · {quarter}</span>
            </span>
          </div>
          <span className="t-label tabular shrink-0 text-right text-paper/60">
            <span className="hidden sm:inline">{time} UTC · </span>Worldwide
          </span>
        </div>
      </div>

      <ScrollProgress />

      {/* Entrance is a CSS animation (see .nav-drop) so the navigation is
          visible in the prerendered HTML and never waits on hydration. */}
      <nav
        className={`nav-drop fixed top-8 right-0 left-0 z-[65] transition-all duration-500 ${
          scrolled
            ? 'border-b border-line bg-paper/85 shadow-[0_8px_32px_-20px_rgba(16,16,19,0.4)] backdrop-blur-xl'
            : ''
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="flex h-16 items-center justify-between">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                setActive('');
                if (isServicesPage && onNavigateHome) {
                  onNavigateHome('#home');
                } else {
                  go('#home');
                }
              }}
              className="flex items-baseline gap-1"
            >
              <span className="t-display text-xl tracking-tight">RYMTHOS</span>
              <span className="t-mono text-[10px] text-verm">®DEV</span>
            </a>

            <div className="hidden items-center gap-7 md:flex">
              {links.map((l) => {
                const isActive = isServicesPage
                  ? l.href === '/services'
                  : active === l.href.slice(1);
                return (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault();
                      go(l.href);
                    }}
                    className={`t-label relative py-1 transition-colors ${isActive ? 'text-ink' : 'text-mut hover:text-ink'}`}
                  >
                    {l.label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-px bg-verm transition-all duration-300 ${
                        isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                      }`}
                    />
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              {onToggleCurrency && (
                <div className="hidden border-2 border-ink bg-card text-[11px] font-semibold sm:inline-flex">
                  <button
                    onClick={() => onToggleCurrency('USD')}
                    className={`px-2.5 py-1.5 transition-colors ${currency === 'USD' ? 'bg-verm text-paper' : 'text-mut hover:text-ink'}`}
                  >
                    $ USD
                  </button>
                  <button
                    onClick={() => onToggleCurrency('BDT')}
                    className={`px-2.5 py-1.5 transition-colors ${currency === 'BDT' ? 'bg-verm text-paper' : 'text-mut hover:text-ink'}`}
                  >
                    ৳ BDT
                  </button>
                </div>
              )}
              <button
                onClick={() => go('#contact')}
                className="group elev-1 hidden items-center gap-2 bg-ink px-5 py-2.5 text-xs font-semibold tracking-wide text-paper transition-colors hover:bg-verm md:flex"
              >
                Start a project
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
              </button>
              <button
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                className="flex h-11 w-11 items-center justify-center border border-ink/20 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[90] flex flex-col bg-ink text-paper"
          >
            <div className="mx-auto flex h-24 w-full max-w-[1440px] items-center justify-between px-5 lg:px-10">
              <button
                onClick={() => {
                  setOpen(false);
                  if (isServicesPage && onNavigateHome) {
                    onNavigateHome('#home');
                  } else {
                    go('#home');
                  }
                }}
                className="t-display text-left text-xl"
              >
                RYMTHOS<span className="t-mono ml-1 text-[10px] text-verm-bright">®DEV</span>
              </button>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center border-2 border-paper/30 transition-colors hover:border-verm hover:bg-verm"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mx-auto grid w-full max-w-[1440px] flex-1 gap-10 overflow-y-auto px-5 pb-10 lg:grid-cols-12 lg:px-10">
              <div className="lg:col-span-7">
                <div className="t-label mb-6 text-paper/60">Navigate</div>
                <nav className="space-y-1">
                  {[
                    { label: 'Home', href: '#home' },
                    ...links,
                    { label: 'Outcomes', href: '#outcomes' },
                    { label: 'Payment rails', href: '#payments' },
                    ...(currency === 'BDT'
                      ? [{ label: 'F-Commerce অফার (৳5,000)', href: '#offer' }]
                      : []),
                    { label: 'Contact', href: '#contact' },
                  ].map((l, i) => (
                    <motion.a
                      key={l.href}
                      href={l.href}
                      onClick={(e) => {
                        e.preventDefault();
                        go(l.href);
                      }}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.04 }}
                      className="group flex items-center justify-between border-b border-paper/10 py-2.5"
                    >
                      <span className="t-display text-3xl transition-all group-hover:translate-x-2 group-hover:text-verm-bright lg:text-5xl">
                        {l.label}
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-paper/30 transition-all group-hover:rotate-45 group-hover:text-verm-bright" />
                    </motion.a>
                  ))}
                </nav>
              </div>

              <div className="flex flex-col gap-5 lg:col-span-5">
                {onToggleCurrency && (
                  <div className="border border-paper/20 bg-paper/5 p-4">
                    <div className="t-label mb-2 text-paper/60">Display currency</div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => onToggleCurrency('USD')}
                        className={`border py-2 text-xs font-semibold transition-colors ${
                          currency === 'USD'
                            ? 'border-verm bg-verm text-paper'
                            : 'border-paper/20 text-paper/70'
                        }`}
                      >
                        $ US Dollar (USD)
                      </button>
                      <button
                        onClick={() => onToggleCurrency('BDT')}
                        className={`border py-2 text-xs font-semibold transition-colors ${
                          currency === 'BDT'
                            ? 'border-verm bg-verm text-paper'
                            : 'border-paper/20 text-paper/70'
                        }`}
                      >
                        ৳ Bangladeshi Taka (BDT)
                      </button>
                    </div>
                  </div>
                )}
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  onClick={() => {
                    setOpen(false);
                    onOpenCalc();
                  }}
                  className="group hard-shadow-sm border-2 border-lime bg-lime p-6 text-left text-ink transition-colors hover:border-verm hover:bg-verm"
                >
                  <div className="mb-2 flex items-center gap-3">
                    <Calculator className="h-5 w-5" />
                    <span className="t-label">Interactive tool</span>
                  </div>
                  <div className="t-display mb-1 text-3xl">Cost Calculator</div>
                  <p className="text-sm opacity-70">
                    Build your estimate with plan, add-ons, care, and hosting. See the number before
                    you talk to us.
                  </p>
                </motion.button>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="space-y-3 border border-paper/15 p-6"
                >
                  <div className="t-label mb-2 text-paper/60">Direct</div>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="flex items-center gap-3 text-sm text-paper/80 transition-colors hover:text-verm-bright"
                  >
                    <Mail className="h-4 w-4" /> {EMAIL}
                  </a>
                  <a
                    href={`tel:+${SA_PHONE_RAW}`}
                    className="flex items-center justify-between text-sm text-paper/80 transition-colors hover:text-verm-bright"
                  >
                    <span className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-lime" /> {SA_PHONE_NUMBER}
                    </span>
                    <span className="border border-lime/30 px-1.5 py-0.5 font-mono text-[10px] text-lime">
                      Direct Call (KSA)
                    </span>
                  </a>
                  <a
                    href={`https://wa.me/${SA_PHONE_RAW}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-sm text-paper/80 transition-colors hover:text-verm-bright"
                  >
                    <span className="flex items-center gap-3">
                      <MessageCircle className="h-4 w-4 text-emerald-400" /> {SA_PHONE_NUMBER}
                    </span>
                    <span className="border border-emerald-400/30 px-1.5 py-0.5 font-mono text-[10px] text-emerald-400">
                      WhatsApp (KSA)
                    </span>
                  </a>
                  <a
                    href={`https://wa.me/${WA_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-sm text-paper/80 transition-colors hover:text-verm-bright"
                  >
                    <span className="flex items-center gap-3">
                      <MessageCircle className="h-4 w-4 text-paper/70" /> {BD_PHONE_DISPLAY}
                    </span>
                    <span className="border border-paper/20 px-1.5 py-0.5 font-mono text-[10px] text-paper/60">
                      WhatsApp (BD)
                    </span>
                  </a>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="hard-shadow-sm fixed right-6 bottom-6 z-[60] flex h-11 w-11 items-center justify-center border-2 border-ink bg-card text-ink transition-all hover:-translate-y-0.5 hover:border-verm hover:bg-verm hover:text-paper"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const h = document.documentElement;
          setP(h.scrollTop / (h.scrollHeight - h.clientHeight));
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className="fixed top-8 right-0 left-0 z-[66] h-[2px]">
      <div className="h-full origin-left bg-verm" style={{ transform: `scaleX(${p})` }} />
    </div>
  );
}
