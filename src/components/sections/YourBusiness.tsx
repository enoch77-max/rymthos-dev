import BusinessStudio from '../business/BusinessStudio';
import type { Currency } from '../../types';

export default function YourBusiness({ currency }: { currency: Currency }) {
  return (
    <section id="your-business" className="yb sec" aria-labelledby="yb-title">
      <div className="shell">
        <BusinessStudio compact currency={currency} />
      </div>
    </section>
  );
}
