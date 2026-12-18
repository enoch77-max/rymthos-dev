import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FAQ_ITEMS } from '../../data/faq';
import Fold from '../ui/Fold';
import { Reveal } from '../ui/Studio';

export default function Faq() {
  const [open, setOpen] = useState(-1);
  return (
    <section id="faq" aria-labelledby="faq-title" className="shell sec split faq">
      <Reveal className="split-heading">
        <h2 id="faq-title" className="title">
          Common <em className="accent-type">questions</em>
        </h2>
        <Link to="/#contact" className="inline-action">
          Ask us something else <ArrowUpRight />
        </Link>
      </Reveal>
      <div className="folds">
        {FAQ_ITEMS.map((item, index) => (
          <Fold
            key={item.q}
            id={`question-${index}`}
            title={item.q}
            open={open === index}
            onToggle={() => setOpen(open === index ? -1 : index)}
          >
            <p className="body-copy">{item.long}</p>
          </Fold>
        ))}
      </div>
    </section>
  );
}
