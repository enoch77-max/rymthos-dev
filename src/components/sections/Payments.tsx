import { CreditCard, Landmark, Globe2, ShieldCheck } from 'lucide-react';
import { localLogos, globalLogos, PaymentLogo } from '../ui/PaymentLogo';

function LogoRow({ logos, reverse = false }: { logos: PaymentLogo[]; reverse?: boolean }) {
  const doubled = [...logos, ...logos];
  return (
    <div className="marquee-pause relative w-full max-w-full overflow-hidden py-6 contain-paint">
      <div
        className={`flex w-max items-center ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}
      >
        {doubled.map((l, i) => (
          <div
            key={`${l.name}-${i}`}
            aria-hidden={i >= logos.length || undefined}
            className="flex shrink-0 items-center px-12 opacity-55 grayscale-[30%] transition-all duration-300 hover:-translate-y-0.5 hover:opacity-100 hover:grayscale-0"
          >
            {l.node}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-paper to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-paper to-transparent" />
    </div>
  );
}

export default function Payments() {
  return (
    <section id="payments" className="relative w-full max-w-full overflow-hidden py-28 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <div className="mb-14 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-5 flex items-center gap-3">
            <span className="t-serif text-2xl leading-none text-verm/40">06</span>
            <span className="eyebrow">PAYMENT RAILS</span>
          </div>
            <h2 className="t-display text-4xl leading-[0.95] text-ink sm:text-6xl md:text-7xl lg:text-8xl">
              Wherever they pay,
              <br />
              <span className="text-verm">you get paid.</span>
            </h2>
          </div>
          <p className="leading-relaxed text-mut lg:col-span-4">
            A SaaS billing in dollars, a shop collecting bKash, a client wiring from another
            continent. One checkout,{' '}
            <span className="font-semibold text-ink">
              every method your customers already trust.
            </span>
          </p>
        </div>
      </div>

      {/* the rails, full-bleed */}
      <div className="divide-y-2 divide-ink border-y-2 border-ink bg-paper">
        <LogoRow logos={globalLogos} />
        <LogoRow logos={localLogos} reverse />
      </div>

      {/* the promises clients should not miss */}
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          <div className="hard-shadow-sm bg-ink p-6 text-paper lg:p-7">
            <ShieldCheck className="mb-4 h-6 w-6 text-lime" />
            <p className="text-base leading-snug font-semibold lg:text-lg">
              Card data never touches our servers.{' '}
              <span className="bg-lime px-1 text-ink">Checkouts are tokenized</span> and run
              entirely on PCI-DSS Level 1 rails.
            </p>
          </div>
          <div className="hard-shadow-sm bg-ink p-6 text-paper lg:p-7">
            <Landmark className="mb-4 h-6 w-6 text-lime" />
            <p className="text-base leading-snug font-semibold lg:text-lg">
              Transaction fees go straight to the provider.{' '}
              <span className="underline decoration-verm decoration-4 underline-offset-4">
                We never take a cut
              </span>{' '}
              of your money.
            </p>
          </div>
          <div className="hard-shadow-sm bg-ink p-6 text-paper lg:p-7">
            <Globe2 className="mb-4 h-6 w-6 text-lime" />
            <p className="text-base leading-snug font-semibold lg:text-lg">
              Launch in one market, sell in forty.{' '}
              <span className="bg-verm px-1 text-paper">Multi-currency from day one,</span> so
              scaling abroad needs no rebuild.
            </p>
          </div>
        </div>

        {/* explainer strip */}
        <div className="mt-14 grid gap-x-10 gap-y-6 border-t-2 border-ink pt-10 md:grid-cols-3">
          {[
            {
              icon: CreditCard,
              t: 'Included where it matters',
              d: 'E-commerce plans ship with one gateway wired in. Extra gateways are a fixed $79 each, quoted before we start.',
            },
            {
              icon: Globe2,
              t: 'Global-ready from day one',
              d: 'bKash in Dhaka, Stripe in Dallas, Razorpay in Delhi. Local methods, multi-currency pricing, one dashboard. Wherever you scale next, checkout is already there.',
            },
            {
              icon: ShieldCheck,
              t: 'Security you can put in a contract',
              d: 'SSL everywhere, encrypted storage, hardened admin access. For SaaS and stores alike, your customers\u2019 data is treated like it\u2019s ours.',
            },
          ].map((c) => (
            <div key={c.t} className="border-l-2 border-ink pl-5">
              <c.icon className="mb-3 h-5 w-5 text-verm" />
              <div className="mb-1 font-semibold text-ink">{c.t}</div>
              <p className="text-sm leading-relaxed text-mut">{c.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
