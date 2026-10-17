import {
  Gauge,
  Smartphone,
  ShoppingCart,
  Search,
  ShieldCheck,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';

const rows = [
  {
    icon: Gauge,
    before: '8-second loads',
    after: '1.2s, everywhere',
    note: 'Speed',
    to: '#services',
    cta: 'How we build fast',
  },
  {
    icon: Smartphone,
    before: 'Broken on phones',
    after: '100/100 mobile-ready',
    note: 'Responsive',
    to: '#services',
    cta: 'Mobile-first builds',
  },
  {
    icon: ShoppingCart,
    before: 'Carts abandoned',
    after: '3-step checkout that closes',
    note: 'Commerce',
    to: '#pricing',
    cta: 'See the store plan',
  },
  {
    icon: Search,
    before: 'Invisible on Google',
    after: 'Indexed, structured, ranking',
    note: 'Search',
    to: '#addons',
    cta: 'SEO add-ons',
  },
  {
    icon: ShieldCheck,
    before: 'No SSL, exposed',
    after: 'Encrypted & monitored',
    note: 'Security',
    to: '#care',
    cta: 'Security in care',
  },
  {
    icon: TrendingUp,
    before: 'Visitors bounce',
    after: 'Visitors buy',
    note: 'Revenue',
    to: '#contact',
    cta: 'Start the conversation',
  },
];

const go = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

export default function Outcomes() {
  return (
    <section id="outcomes" className="relative w-full max-w-full overflow-hidden py-28 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <div className="mb-14 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="t-label mb-5 text-verm">(02) · OUTCOMES</div>
            <h2 className="t-display text-4xl text-ink sm:text-6xl lg:text-8xl">
              Before us.
              <br />
              <span className="text-verm">After us.</span>
            </h2>
          </div>
          <p className="max-w-md leading-relaxed text-mut lg:col-span-5">
            No invented reviews, just the measurable shift every project is engineered to produce.
            This is the standard we hold ourselves to.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((r) => (
            <button
              type="button"
              key={r.note}
              onClick={() => go(r.to)}
              className="group hover-raise w-full cursor-pointer border-2 border-ink bg-card p-6 text-left"
              aria-label={`${r.after} — ${r.cta}`}
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center border-2 border-ink bg-paper-2 transition-colors group-hover:bg-lime">
                  <r.icon className="h-4 w-4" />
                </span>
                <span className="t-label text-mut-2 transition-colors group-hover:text-verm">
                  {r.note}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex-1 text-sm text-mut line-through decoration-verm decoration-2">
                  {r.before}
                </span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-ink bg-paper transition-colors group-hover:border-verm group-hover:bg-verm">
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
              <div className="t-display mt-3 text-2xl text-ink">{r.after}</div>
              <div className="mt-3 h-4 overflow-hidden">
                <span className="t-label inline-block translate-y-2 text-verm opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {r.cta} →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
