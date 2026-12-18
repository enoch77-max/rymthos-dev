import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import BusinessStudio from '../business/BusinessStudio';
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
      <header className="ybp-hero page-sky">
        <div className="shell">
          <Link className="back-link" to="/#your-business">
            <ArrowLeft aria-hidden="true" /> Back to the studio
          </Link>
          <h1 className="page-title">
            Your business, <em className="accent-type">built.</em>
          </h1>
          <p className="body-copy">
            Try your website, book something in the app, and watch the booking appear in your
            dashboard.
          </p>
        </div>
      </header>

      <BusinessStudio currency={currency} />

      <section className="ybp-work" aria-labelledby="ybp-work-title">
        <div className="shell">
          <h2 id="ybp-work-title" className="title">
            How we <em className="accent-type">work</em>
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
              <Link className="button button-light" to="/builder">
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
