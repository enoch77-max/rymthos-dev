import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/faq';
import { EMAIL } from '../../lib/lead';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="sec faq">
      <div className="shell faq__grid">
        <div className="faq__side">
          <div className="sec-head" data-reveal>
            <span className="sec-head__left">08 / Questions</span>
            <span className="sec-head__right">The practical details</span>
          </div>
          <h2 className="h2" data-reveal>
            Quick answers, <em>before you commit.</em>
          </h2>
          <div data-reveal>
            <p>
              Something else on your mind? Send it over — you&apos;ll get a practical answer, not a
              pitch.
            </p>
            <a className="text-link" href={`mailto:${EMAIL}`}>
              Ask a question <ArrowUpRight size={14} aria-hidden />
            </a>
          </div>
        </div>

        <div className="faq__list" data-reveal>
          {FAQ_ITEMS.map((item, n) => {
            const expanded = open === n;
            return (
              <div className={`qa ${expanded ? 'is-open' : ''}`} key={item.q}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`faq-answer-${n}`}
                  id={`faq-question-${n}`}
                  onClick={() => setOpen(expanded ? null : n)}
                >
                  <span>{item.q}</span>
                  <i className="qa__ic" aria-hidden />
                </button>
                <div
                  className="qa__a"
                  id={`faq-answer-${n}`}
                  role="region"
                  aria-labelledby={`faq-question-${n}`}
                >
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
