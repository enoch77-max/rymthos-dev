import { ArrowUpRight, Check, FileText, KeyRound, Shield, Server, Wallet } from 'lucide-react';
import { WA_NUMBER } from '../../lib/lead';

const COMMITMENTS = [
  { icon: FileText, title: 'Written scope, fixed quote', text: 'You see exactly what you’re getting, and what it costs, before any payment.' },
  { icon: Wallet, title: '50% to start, 50% after preview', text: 'The balance is due only once you’ve tested the working build and approved it.' },
  { icon: KeyRound, title: 'You own everything', text: 'Source code, documentation and provider accounts are handed over after final payment.' },
  { icon: Server, title: 'No markup on running costs', text: 'Hosting, domains and AI usage stay in your own accounts at their providers’ prices.' },
  { icon: Shield, title: '30 days of free fixes', text: 'Bugs in scope, fixed at no charge after launch.' },
] as const;

export default function About() {
  return (
    <section id="studio" className="sec about">
      <div className="shell">
        <div className="sec-head" data-reveal>
          <span className="sec-head__left">06 / The studio</span>
          <span className="sec-head__right">Independent · Accountable</span>
        </div>
        <div className="about__grid">
          <figure className="portrait" data-reveal="scale">
            <img
              src="/photo.jpg"
              alt="Portrait of Md. Billal Hossain, founder of Rymthos Dev"
              width={640}
              height={800}
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <strong>Md. Billal Hossain</strong>
              <span>Founder &amp; Lead Engineer</span>
            </figcaption>
          </figure>

          <div className="about__copy">
            <h2 className="h2" data-reveal>
              A small studio with <em>full accountability.</em>
            </h2>
            <p className="lede" style={{ maxWidth: '46ch' }} data-reveal>
              Web development, app development and AI workflows from one accountable team in
              Bangladesh, working with clients worldwide. You talk to the person who builds your
              product.
            </p>

            <ul className="about__list" data-reveal aria-label="Studio commitments">
              {COMMITMENTS.map((c) => (
                <li className="commit" key={c.title}>
                  <span className="commit__ic">
                    <c.icon size={17} strokeWidth={1.8} aria-hidden />
                  </span>
                  <span>
                    <strong>{c.title}</strong>
                    <span>{c.text}</span>
                  </span>
                </li>
              ))}
            </ul>

            <dl className="about__proof" data-reveal>
              <div>
                <dd>2 live</dd>
                <dt>public products</dt>
              </div>
              <div>
                <dd>Google Play</dd>
                <dt>published app</dt>
              </div>
              <div>
                <dd>1 day</dd>
                <dt>typical reply</dt>
              </div>
            </dl>

            <div className="about__links" data-reveal>
              <a
                href="https://github.com/enoch77-max"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                <Check size={14} aria-hidden /> Browse the public code <ArrowUpRight size={13} />
              </a>
              <a
                href={`https://wa.me/${WA_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Message on WhatsApp <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
