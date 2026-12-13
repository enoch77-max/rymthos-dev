import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Currency } from '../../types';
import { money, OFFER_TO_BUILD } from '../../data/builder';
import { OFFERS } from '../../data/offers';
import OfferMock from '../offers/OfferMock';

export default function Offers({ currency }: { currency: Currency }) {
  const [index, setIndex] = useState(0);
  const offer = OFFERS[index];
  const [kind] = OFFER_TO_BUILD[offer.id];
  const move = (delta: number) => setIndex((idx) => (idx + delta + OFFERS.length) % OFFERS.length);
  return (
    <section id="offers" className="web-examples" aria-label="Website packages">
      <div className="example-head">
        <h2>Website packages</h2>
        <div className="flex items-center gap-2">
          <button
            className="circle"
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous package"
          >
            <ArrowLeft />
          </button>
          <button
            className="circle"
            type="button"
            onClick={() => move(1)}
            aria-label="Next package"
          >
            <ArrowRight />
          </button>
        </div>
      </div>
      <div className="example-content" aria-live="polite" key={offer.id}>
        <motion.div
          className="example-mock"
          style={{ backgroundColor: offer.bg, touchAction: 'pan-y' }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(_, { offset }) => {
            if (Math.abs(offset.x) > 35) move(offset.x > 0 ? -1 : 1);
          }}
        >
          <OfferMock offer={offer} />
        </motion.div>
        <div>
          <span className="mono">
            {offer.n} / 0{OFFERS.length} &nbsp; {offer.days}
          </span>
          <h3>{offer.name}</h3>
          <ul>
            {offer.features.map(([feature]) => (
              <li key={feature}>
                <Check size={16} />
                {feature}
              </li>
            ))}
          </ul>
          <Link className="inline-action" to={`/builder?kind=${kind}&offer=${offer.id}`}>
            Build from {money(offer.usd, offer.bdt, currency)} <ArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
