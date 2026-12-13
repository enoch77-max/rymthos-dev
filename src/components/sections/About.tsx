import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Approach from './Approach';
import Stack from './Stack';

const TABS = [
  ['studio', 'About us'],
  ['approach', 'Process'],
  ['stack', 'Tech stack'],
];

export default function About() {
  const [tab, setTab] = useState('studio');
  const { hash } = useLocation();
  useEffect(() => {
    if (TABS.some(([slug]) => hash === `#${slug}`)) setTab(hash.slice(1));
  }, [hash]);
  return (
    <section id="about" className="sec about" aria-labelledby="about-title">
      <div className="shell">
        <figure>
          <img src="/photo.jpg" width="640" height="800" loading="lazy" alt="Md. Billal Hossain" />
          <figcaption>
            Md. Billal Hossain <span>Founder &amp; Lead Engineer</span>
          </figcaption>
        </figure>
        <div>
          <h2 id="about-title" className="title">
            The <span className="pixel">studio</span>
          </h2>
          <div className="tabs" role="group" aria-label="About the studio">
            {TABS.map(([slug, label]) => (
              <button
                type="button"
                key={slug}
                id={slug}
                aria-pressed={tab === slug}
                onClick={() => setTab(slug)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="about-panel" key={tab}>
            {tab === 'studio' ? (
              <>
                <p className="studio-intro">
                  Rymthos Dev is an independent software studio based in Bangladesh, working with
                  clients worldwide.
                </p>
                <p className="body-copy">
                  Founded by Md. Billal Hossain, the studio brings design and development together.
                  You work directly with the people building your product, from the first sketch to
                  the day we hand over the code.
                </p>
                <Link to="/#contact" className="inline-action">
                  Get in touch <ArrowUpRight />
                </Link>
              </>
            ) : tab === 'approach' ? (
              <Approach />
            ) : (
              <Stack />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
