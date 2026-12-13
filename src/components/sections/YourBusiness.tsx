import BusinessStudio from '../business/BusinessStudio';
import type { Currency } from '../../types';

export default function YourBusiness({ currency }: { currency: Currency }) {
  return (
    <section id="your-business" className="yb" aria-labelledby="yb-title">
      <div className="shell">
        <div className="yb-head">
          <p className="yb-kicker">
            <span aria-hidden="true" /> See it built for you
          </p>
          <h2 id="yb-title" className="title">
            What would <span className="pixel">yours</span> look like?
          </h2>
          <p className="yb-lead">
            Pick your kind of business and type its name. We will show you the website, the app your
            customers use, the assistant that answers them, and the screen you run it all from — as
            one connected system.
          </p>
        </div>
        <BusinessStudio compact currency={currency} />
      </div>
    </section>
  );
}
