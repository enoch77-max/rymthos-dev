import BrandIcon from '../ui/BrandIcon';
import { heroChips } from '../../data/tech';
import { SA_PHONE_NUMBER, SA_PHONE_RAW, BD_PHONE_DISPLAY, WA_NUMBER, EMAIL } from '../../lib/lead';
import type { LegalDoc } from '../../types';

export default function Footer({
  onOpenLegal,
  onNavigateServices,
  onNavigateHome,
}: {
  onOpenLegal: (d: LegalDoc) => void;
  onNavigateServices?: () => void;
  onNavigateHome?: (anchor?: string) => void;
}) {
  const handleNav = (e: React.MouseEvent, href: string) => {
    if (href === '/services') {
      if (onNavigateServices) {
        e.preventDefault();
        onNavigateServices();
      }
      return;
    }
    e.preventDefault();
    if (onNavigateHome) {
      onNavigateHome(href);
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="surface-ink relative overflow-hidden border-t border-paper/10 text-paper">
      {/* giant wordmark — gradient knockout with a vermilion glow behind it */}
      <div className="relative mx-auto max-w-[1440px] px-5 pt-20 pb-8 lg:px-10">
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-1/2 h-56 w-[70%] -translate-x-1/2 rounded-full bg-verm/20 blur-[100px]"
        />
        <div className="relative overflow-hidden select-none">
          <div
            className="t-display text-center text-[19vw] leading-[0.8] whitespace-nowrap"
            style={{
              backgroundImage:
                'linear-gradient(180deg, rgba(244,244,240,0.62) 0%, rgba(244,244,240,0.16) 62%, rgba(244,244,240,0.05) 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            RYMTHOS
          </div>
        </div>
      </div>

      {/* tech strip */}
      <div className="border-t border-paper/10 py-6">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-3 px-5 lg:px-10">
          {heroChips.map((n: string) => (
            <span
              key={n}
              title={n}
              className="rounded-md bg-paper p-1.5 opacity-70 transition-opacity hover:opacity-100"
            >
              <BrandIcon name={n} size={20} />
            </span>
          ))}
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-12 md:grid-cols-4 lg:px-10">
          <div className="md:col-span-2">
            <button
              onClick={() => (onNavigateHome ? onNavigateHome('#home') : undefined)}
              className="mb-4 flex items-baseline gap-1 text-left"
            >
              <span className="t-display text-2xl">RYMTHOS</span>
              <span className="t-mono text-[10px] text-verm-bright">®DEV</span>
            </button>
            <p className="max-w-sm text-sm leading-relaxed text-paper/50">
              Web, mobile, and commerce. Built to convert, hardened to last. Founded and run by Md.
              Billal Hossain.
            </p>
          </div>
          <div>
            <div className="t-label mb-4 text-paper/60">Sitemap</div>
            <ul className="space-y-2 text-sm text-paper/60">
              {[
                ['Services & Add-ons', '/services'],
                ['Payments', '#payments'],
                ['Work', '#projects'],
                ['Pricing', '#pricing'],
                ['Contact', '#contact'],
              ].map(([l, h]) => (
                <li key={h}>
                  <a
                    href={h}
                    onClick={(e) => handleNav(e, h)}
                    className="transition-colors hover:text-verm-bright"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="t-label mb-4 text-paper/60">Legal</div>
            <ul className="space-y-1.5 text-sm text-paper/60">
              <li>
                <button
                  onClick={() => onOpenLegal('terms')}
                  className="inline-block py-1 text-left transition-colors hover:text-verm-bright"
                >
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal('privacy')}
                  className="inline-block py-1 text-left transition-colors hover:text-verm-bright"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
            <div className="t-label mt-8 mb-4 text-paper/60">Direct</div>
            <ul className="space-y-2 text-sm text-paper/60">
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="block py-0.5 break-all transition-colors hover:text-verm-bright"
                >
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={`tel:+${SA_PHONE_RAW}`}
                  className="block py-0.5 transition-colors hover:text-verm-bright"
                >
                  Direct Call (KSA): {SA_PHONE_NUMBER}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${SA_PHONE_RAW}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block py-0.5 transition-colors hover:text-verm-bright"
                >
                  WhatsApp (KSA): {SA_PHONE_NUMBER}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${WA_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block py-0.5 transition-colors hover:text-verm-bright"
                >
                  WhatsApp (BD): {BD_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href="https://100toolcrate.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block py-0.5 transition-colors hover:text-verm-bright"
                >
                  100toolcrate.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-paper/10">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-6 md:flex-row md:justify-between lg:px-10">
            <span className="t-mono text-[10px] tracking-widest text-paper/55">
              © {new Date().getFullYear()} RYMTHOS DEV · ALL RIGHTS RESERVED
            </span>
            <span className="t-mono text-[10px] tracking-widest text-paper/55">
              DESIGNED & BUILT IN-HOUSE · ZERO TEMPLATES
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
