import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Wordmark } from '../ui/Studio';
import { EMAIL, WA_NUMBER } from '../../lib/lead';
import type { LegalDoc } from '../../types';

export default function Footer({ onOpenLegal }: { onOpenLegal: (doc: LegalDoc) => void }) {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="foot-top">
          <Link to="/" className="logo" aria-label="Rymthos Dev home">
            <Wordmark />
          </Link>
          <nav aria-label="Explore">
            <Link to="/your-business">See your business built</Link>
            <Link to="/services">All services</Link>
            <Link to="/#pricing">Pricing</Link>
            <Link to="/builder">Project builder</Link>
          </nav>
          <nav aria-label="Guides">
            <Link to="/guides/website-cost">Website costs</Link>
            <Link to="/guides/flutter-app-cost">App costs</Link>
            <Link to="/#faq">FAQ</Link>
          </nav>
          <div>
            <a href={`mailto:${EMAIL}`}>
              Email <ArrowUpRight />
            </a>
            <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noreferrer">
              WhatsApp <ArrowUpRight />
            </a>
            <a href="https://github.com/enoch77-max" target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight />
            </a>
          </div>
          <button
            type="button"
            className="circle"
            aria-label="Back to top"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                  ? 'instant'
                  : 'smooth',
              })
            }
          >
            <ArrowUp />
          </button>
        </div>
        <div className="foot-bottom">
          <span>&copy; {new Date().getFullYear()} Rymthos Dev</span>
          <button type="button" onClick={() => onOpenLegal('terms')}>
            Terms
          </button>
          <button type="button" onClick={() => onOpenLegal('privacy')}>
            Privacy policy
          </button>
        </div>
      </div>
    </footer>
  );
}
