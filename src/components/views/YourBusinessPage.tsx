import { ArrowDown, ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import BusinessStudio from '../business/BusinessStudio';
import { PIECES } from '../../data/businesses';
import type { Currency } from '../../types';

const PROMISES = [
  {
    title: 'You talk to the person building it',
    copy: 'No account managers, no hand-offs. The person who designs your product is the person who builds it, from the first conversation to launch.',
  },
  {
    title: 'You test it before you pay the balance',
    copy: 'We build on a private link you can use yourself. Half is paid to start; the other half only once you have tried the real thing and approved it.',
  },
  {
    title: 'It is yours, outright',
    copy: 'The code, the accounts, the design, the hosting. When we are done you own all of it, with no ongoing fees to us unless you want support.',
  },
];

export default function YourBusinessPage({ currency }: { currency: Currency }) {
  return (
    <article className="ybp">
      <header className="ybp-hero">
        <div className="shell">
          <Link className="ybp-back" to="/">
            <ArrowLeft aria-hidden="true" /> Back to the studio
          </Link>
          <div className="ybp-hero-grid">
            <div>
              <p className="ybp-kicker">
                <span aria-hidden="true" /> See it built for you
              </p>
              <h1>
                Your business, <span className="pixel">built.</span>
              </h1>
              <p className="ybp-lead">
                Choose your kind of business and give it a name. Then scroll: your website, your
                customers’ app, your AI assistant and your dashboard — one system, all talking to
                each other.
              </p>
              <a className="button button-lime" href="#website">
                Start with your website <ArrowDown aria-hidden="true" />
              </a>
            </div>
            <ol className="ybp-pieces" aria-label="What you will see">
              {PIECES.map((piece, index) => (
                <li key={piece.id}>
                  <span className="mono">0{index + 1}</span>
                  <div>
                    <b>{piece.label}</b>
                    <p>{piece.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </header>

      <BusinessStudio currency={currency} />

      <section className="ybp-work" aria-labelledby="ybp-work-title">
        <div className="shell">
          <p className="ybp-kicker ybp-kicker--light">
            <span aria-hidden="true" /> How we work
          </p>
          <h2 id="ybp-work-title">
            No surprises, <span className="pixel">no lock-in.</span>
          </h2>
          <ul className="ybp-work-grid">
            {PROMISES.map((item, index) => (
              <li key={item.title}>
                <span className="mono">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </li>
            ))}
          </ul>
          <div className="ybp-work-cta">
            <p>Ready when you are.</p>
            <div>
              <Link className="button button-lime" to="/builder">
                Start a project <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link className="button button-ghost" to="/#contact">
                Send a message <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
