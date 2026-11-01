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
            <div className="mb-5 flex items-center gap-3">
            <span className="t-serif text-2xl leading-none text-verm/40">02</span>
            <span className="eyebrow">OUTCOMES</span>
          </div>
            <h2 className="t-display text-4xl text-ink sm:text-6xl lg:text-8xl">
              Before us.
              <br />
              <span className="t-accent-serif text-verm">After us.</span>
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
              className="card-lift group elev-1 relative w-full cursor-pointer overflow-hidden border border-line-2 bg-card p-6 text-left hover:border-ink/25"
            >
              {/* vermilion wash that blooms from the top-right on hover */}
              <span
                aria-hidden
                className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-verm/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="relative mb-6 flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center border border-ink/15 bg-paper-2 text-ink transition-colors duration-300 group-hover:border-verm/30 group-hover:bg-verm group-hover:text-paper">
                  <r.icon className="h-4 w-4" strokeWidth={2.2} />
                </span>
                <span className="t-label text-mut-2 transition-colors group-hover:text-verm">
                  {r.note}
                </span>
              </div>
              <div className="relative flex items-center gap-3">
                <span className="flex-1 text-sm text-mut-2 line-through decoration-verm/50 decoration-1">
                  {r.before}
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-line-2 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-verm"
                  strokeWidth={2.5}
                />
              </div>
              {/* the payoff, in the editorial serif */}
              <div className="t-serif-display relative mt-2 text-[2rem] leading-tight text-ink transition-colors duration-300 group-hover:text-verm">
                {r.after}
              </div>
              <div className="relative mt-3 h-4 overflow-hidden">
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
