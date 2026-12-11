import { Link } from 'react-router-dom';
import { EMAIL, WA_NUMBER } from '../../lib/lead';
import type { LegalDoc } from '../../types';

export default function Footer({
  onOpenLegal,
  onNavigateServices,
  onNavigateHome,
  onNavigateBuilder,
}: {
  onOpenLegal: (d: LegalDoc) => void;
  onNavigateServices?: () => void;
  onNavigateHome?: (anchor?: string) => void;
  onNavigateBuilder?: () => void;
}) {
  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (href === '/services') return onNavigateServices?.();
    if (href === '/builder') return onNavigateBuilder?.();
    if (onNavigateHome) return onNavigateHome(href);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const explore: [string, string][] = [
    ['Selected work', '#work'],
    ['Services', '#services'],
    ['Stack', '#stack'],
    ['Craft', '#craft'],
    ['Process', '#process'],
    ['Pricing', '#pricing'],
    ['The studio', '#studio'],
  ];

  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__grid">
          <div className="footer__brand">
            <a href="#home" onClick={go('#home')} className="brand" aria-label="Rymthos Dev — back to top">
              <span className="brand__mark" aria-hidden>
                R
              </span>
              <span>
                Rymthos<span className="brand__dev">Dev</span>
              </span>
            </a>
            <p>
              An independent studio designing and building websites, apps and practical AI workflows —
              with a written scope, a fixed price and full code ownership.
            </p>
          </div>

          <nav aria-label="Explore">
            <h4>Explore</h4>
            <ul>
              {explore.map(([label, href]) => (
                <li key={href}>
                  <a href={href} onClick={go(href)}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Resources">
            <h4>Resources</h4>
            <ul>
              <li>
                <a href="/services" onClick={go('/services')}>
                  Services &amp; add-ons
                </a>
              </li>
              <li>
                <a href="/builder" onClick={go('/builder')}>
                  Project builder
                </a>
              </li>
              <li>
                <a href="#app-demos" onClick={go('#app-demos')}>App demos</a>
              </li>
              <li>
                <Link to="/guides/website-cost">Website cost guide</Link>
              </li>
              <li>
                <Link to="/guides/flutter-app-cost">App cost guide</Link>
              </li>
              <li>
                <a href="#faq" onClick={go('#faq')}>
                  FAQ
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Connect">
            <h4>Connect</h4>
            <ul>
              <li>
                <a href={`mailto:${EMAIL}`}>Email</a>
              </li>
              <li>
                <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="https://github.com/enoch77-max" target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <button type="button" onClick={() => onOpenLegal('terms')}>
                  Terms
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenLegal('privacy')}>
                  Privacy
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <div className="footer__bar">
          <span>© {new Date().getFullYear()} Rymthos Dev · Bangladesh · Working worldwide</span>
          <a href="#home" onClick={go('#home')}>
            Back to top ↑
          </a>
        </div>
      </div>
      <div className="footer__word" aria-hidden>
        Rymthos
      </div>
    </footer>
  );
}
