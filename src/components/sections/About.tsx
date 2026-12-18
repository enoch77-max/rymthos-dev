import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Approach from './Approach';
import Stack from './Stack';
import { Reveal } from '../ui/Studio';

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
          <div className="portrait">
            <motion.img
              src="/photo.jpg"
              width="640"
              height="800"
              loading="lazy"
              alt="Md. Billal Hossain"
              initial={{ scale: 1.12 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <figcaption>
            Md. Billal Hossain <span>Founder &amp; Lead Engineer</span>
          </figcaption>
        </figure>
        <Reveal>
          <h2 id="about-title" className="title">
            The <em className="accent-type">studio</em>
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
                {slug === tab && (
                  <motion.span
                    className="tab-line"
                    layoutId="about-tab"
                    transition={{ type: 'spring', stiffness: 390, damping: 34 }}
                  />
                )}
              </button>
            ))}
          </div>
          <div className="about-panel" key={tab}>
            {tab === 'studio' ? (
              <>
                <p className="studio-intro">
                  Rymthos.dev is an independent software studio based in Bangladesh, working with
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
        </Reveal>
      </div>
    </section>
  );
}
