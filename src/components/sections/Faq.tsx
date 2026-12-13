import { Plus, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FAQ_ITEMS } from '../../data/faq';

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="shell sec split faq">
      <div className="split-heading">
        <h2 id="faq-title" className="title">
          Common
          <br />
          <span className="pixel">questions</span>
        </h2>
        <Link to="/#contact" className="inline-action">
          Ask us something else <ArrowUpRight />
        </Link>
      </div>
      <div className="folds">
        {FAQ_ITEMS.map((item) => (
          <details key={item.q} className="fold" name="faq">
            <summary>
              {item.q}
              <Plus />
            </summary>
            <p className="body-copy fold-panel">{item.long}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
