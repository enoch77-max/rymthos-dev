import { motion } from 'framer-motion';
import { useState } from 'react';
import type { Currency } from '../../types';
import {
  Minimize2,
  Gauge,
  Zap,
  BellRing,
  MessagesSquare,
  MailOpen,
  Languages,
  Newspaper,
  Search,
  CalendarCheck,
  FileText,
  Boxes,
  ShieldCheck,
  KeyRound,
  Gift,
  Tags,
  Repeat,
  ArrowRight,
  Plug,
  Bot,
  PenLine,
  ScanSearch,
  Sparkles,
  Truck,
} from 'lucide-react';

type Cat =
  | 'All'
  | 'Power Packs'
  | 'Performance'
  | 'Sales'
  | 'Communication'
  | 'Content'
  | 'Operations'
  | 'Security'
  | 'AI';

interface AddonItem {
  icon: typeof Zap;
  name: string;
  desc: string;
  price: number;
  bdtPrice: number;
  cat: Exclude<Cat, 'All'>;
  badge?: string;
}

const getPowerPacks = (currency: 'USD' | 'BDT'): AddonItem[] =>
  currency === 'USD'
    ? [
        {
          icon: Boxes,
          name: 'Global E-Com & Webhook Pipeline',
          desc: 'Stripe & PayPal automated checkout webhooks, tax-compliant invoicing, and ShipStation/Shopify inventory sync.',
          price: 119,
          bdtPrice: 13000,
          cat: 'Power Packs',
          badge: 'GLOBAL COMMERCE',
        },
        {
          icon: Sparkles,
          name: 'Sub-Second Speed & Global Edge CDN',
          desc: 'Global Edge CDN distribution, automated WebP compression, browser caching, and Google PageSpeed 95+ score tuning.',
          price: 119,
          bdtPrice: 13000,
          cat: 'Power Packs',
          badge: 'MAX PERFORMANCE',
        },
        {
          icon: Bot,
          name: 'Custom AI Knowledge Copilot',
          desc: 'Custom chatbot trained on your product catalog and internal documentation with cost-governance guardrails.',
          price: 169,
          bdtPrice: 18500,
          cat: 'Power Packs',
          badge: 'AI ADVANTAGE',
        },
      ]
    : [
        {
          icon: Truck,
          name: 'BD Courier & WhatsApp Commerce Stack',
          desc: 'Automated Pathao / Steadfast courier API dispatch + instant WhatsApp order alerts + fake COD order deterrent.',
          price: 99,
          bdtPrice: 11000,
          cat: 'Power Packs',
          badge: 'POPULAR IN BD',
        },
        {
          icon: Sparkles,
          name: 'Sub-Second Speed & Edge CDN Stack',
          desc: 'Edge CDN distribution, automated WebP compression, browser caching, and Google PageSpeed 95+ score tuning.',
          price: 119,
          bdtPrice: 13000,
          cat: 'Power Packs',
          badge: 'MAX PERFORMANCE',
        },
        {
          icon: Bot,
          name: 'AI Sales Co-Pilot & Assistant',
          desc: 'Custom chatbot trained on your product catalog and FAQs in English & Bangla + AI product description generator.',
          price: 169,
          bdtPrice: 18500,
          cat: 'Power Packs',
          badge: 'AI ADVANTAGE',
        },
      ];

const BASE_ADDONS: AddonItem[] = [
  {
    icon: Minimize2,
    name: 'Auto image compression',
    desc: 'Product photos compress themselves on upload. Fast pages, zero effort, no quality loss.',
    price: 49,
    bdtPrice: 5000,
    cat: 'Performance',
  },
  {
    icon: Gauge,
    name: 'CDN & edge setup',
    desc: 'Your site served from the server nearest each visitor. Global sub-second speed.',
    price: 59,
    bdtPrice: 6500,
    cat: 'Performance',
  },
  {
    icon: Zap,
    name: 'Advanced caching',
    desc: 'Repeat visits load instantly. Reduces server bandwidth and memory.',
    price: 69,
    bdtPrice: 7500,
    cat: 'Performance',
  },
  {
    icon: Repeat,
    name: 'Abandoned cart recovery',
    desc: 'Automatic email and SMS reminders bring back shoppers who almost bought.',
    price: 99,
    bdtPrice: 11000,
    cat: 'Sales',
  },
  {
    icon: Gift,
    name: 'Loyalty & reward points',
    desc: 'Customers earn points on orders and return to spend more.',
    price: 129,
    bdtPrice: 14000,
    cat: 'Sales',
  },
  {
    icon: Tags,
    name: 'Flash sale & coupon engine',
    desc: 'Timed countdowns, promotional discounts, and urgency triggers that convert.',
    price: 89,
    bdtPrice: 9500,
    cat: 'Sales',
  },
  {
    icon: BellRing,
    name: 'WhatsApp order alerts',
    desc: 'You and your customer both get instant WhatsApp order receipts & tracking.',
    price: 69,
    bdtPrice: 7500,
    cat: 'Communication',
  },
  {
    icon: MessagesSquare,
    name: 'Live chat widget',
    desc: 'Direct chat widget answering questions before they become abandoned carts.',
    price: 49,
    bdtPrice: 5000,
    cat: 'Communication',
  },
  {
    icon: MailOpen,
    name: 'Email receipt flows',
    desc: 'Branded order confirmations, shipping updates, and review requests.',
    price: 79,
    bdtPrice: 8500,
    cat: 'Communication',
  },
  {
    icon: Languages,
    name: 'Multi-language (Bangla + EN)',
    desc: 'Switchable English, Bangla, or Arabic with SEO-friendly URL slugs.',
    price: 99,
    bdtPrice: 11000,
    cat: 'Content',
  },
  {
    icon: Newspaper,
    name: 'Blog & news module',
    desc: 'Publish SEO articles easily, rank organically on Google, and own your audience.',
    price: 89,
    bdtPrice: 9500,
    cat: 'Content',
  },
  {
    icon: Search,
    name: 'Rich SEO schema automation',
    desc: 'JSON-LD structured data for Google rich snippets, reviews, and star ratings.',
    price: 69,
    bdtPrice: 7500,
    cat: 'Content',
  },
  {
    icon: CalendarCheck,
    name: 'Booking & appointment slots',
    desc: 'Clients choose a date & time slot. Auto-syncs with Google Calendar.',
    price: 129,
    bdtPrice: 14000,
    cat: 'Operations',
  },
  {
    icon: FileText,
    name: 'Invoice PDF generation',
    desc: 'Clean, printable tax invoices and packing slips auto-created per order.',
    price: 89,
    bdtPrice: 9500,
    cat: 'Operations',
  },
  {
    icon: Boxes,
    name: 'Low-stock automated alerts',
    desc: 'Email alerts before bestsellers run out. Never oversell backorders again.',
    price: 59,
    bdtPrice: 6500,
    cat: 'Operations',
  },
  {
    icon: KeyRound,
    name: 'Two-factor admin login (2FA)',
    desc: 'Admin dashboard protected with Google Authenticator OTP even if passwords leak.',
    price: 49,
    bdtPrice: 5000,
    cat: 'Security',
  },
  {
    icon: ShieldCheck,
    name: 'Daily offsite backups',
    desc: 'Encrypted daily database and media backups stored safely offsite.',
    price: 39,
    bdtPrice: 4000,
    cat: 'Security',
  },
  {
    icon: Bot,
    name: 'AI site chatbot assistant',
    desc: 'A dedicated AI agent trained on your business documents to assist customers 24/7.',
    price: 149,
    bdtPrice: 16000,
    cat: 'AI',
  },
  {
    icon: PenLine,
    name: 'AI product copywriter',
    desc: 'Generate high-converting product descriptions directly inside your admin panel.',
    price: 99,
    bdtPrice: 11000,
    cat: 'AI',
  },
  {
    icon: ScanSearch,
    name: 'Smart AI semantic search',
    desc: 'Allows customers to describe what they want in natural language and find exact matches.',
    price: 129,
    bdtPrice: 14000,
    cat: 'AI',
  },
];

const getIntegrations = (currency: 'USD' | 'BDT') =>
  currency === 'USD'
    ? [
        {
          name: 'Payment gateway integration',
          fee: '$79',
          covers: 'Stripe, PayPal, Apple Pay, Square',
        },
        {
          name: 'Shipping & fulfillment API',
          fee: '$69',
          covers: 'ShipStation, EasyPost, DHL, FedEx',
        },
        {
          name: 'Email & SMS automation',
          fee: '$59',
          covers: 'Resend, SendGrid, Postmark, Twilio',
        },
        {
          name: 'Analytics & telemetry',
          fee: '$49',
          covers: 'GA4, PostHog, Plausible, Meta Pixel',
        },
        {
          name: 'CRM & webhook sync',
          fee: '$99',
          covers: 'HubSpot, Salesforce, Zoho, Webhooks',
        },
        {
          name: 'Custom third-party API',
          fee: 'Quoted',
          covers: 'Scoped together on the strategy call',
        },
      ]
    : [
        {
          name: 'Extra payment gateway',
          fee: '৳8,500',
          covers: 'bKash, Nagad, Rocket, SSLCommerz',
        },
        {
          name: 'Courier & shipping API',
          fee: '৳7,500',
          covers: 'Pathao, Steadfast, RedX, Paperfly',
        },
        {
          name: 'Email & SMS provider',
          fee: '৳6,500',
          covers: 'Greenweb, Elitbuzz, SendGrid, Twilio',
        },
        {
          name: 'Analytics & pixels',
          fee: '৳5,000',
          covers: 'GA4, Meta Pixel, TikTok Pixel',
        },
        {
          name: 'CRM & ERP integration',
          fee: '৳11,000',
          covers: 'HubSpot, Zoho, custom inventory systems',
        },
        {
          name: 'Custom third-party API',
          fee: 'কাস্টম',
          covers: 'সরাসরি আলোচনার মাধ্যমে রিকোয়ারমেন্ট নির্ধারণ',
        },
      ];

const CATS: Cat[] = [
  'All',
  'Power Packs',
  'Performance',
  'Sales',
  'Communication',
  'Content',
  'Operations',
  'Security',
  'AI',
];

export default function FeatureStore({
  currency = 'USD',
  onContact,
}: {
  currency?: Currency;
  onContact: () => void;
}) {
  const [cat, setCat] = useState<Cat>('All');

  const addons = [...getPowerPacks(currency), ...BASE_ADDONS];
  const shown = cat === 'All' ? addons : addons.filter((a) => a.cat === cat);
  const integrations = getIntegrations(currency);

  return (
    <section
      id="addons"
      className="surface-ink relative w-full max-w-full overflow-hidden py-28 text-paper lg:py-36"
    >
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />
      <div className="relative mx-auto max-w-[1440px] px-5 lg:px-10">
        <div className="mb-14 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-3">
            <span className="t-serif text-2xl leading-none text-verm/40">09</span>
            <span className="eyebrow">ADD-ONS, IN THE OPEN</span>
          </div>
            <h2 className="t-display text-4xl sm:text-6xl lg:text-8xl">
              The feature
              <br />
              <span className="t-accent-serif text-lime">store.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="mb-4 leading-relaxed text-paper/60">
              Every feature below is a finished, tested module with{' '}
              <span className="font-semibold text-paper">one fixed price</span> covering build,
              installation, and testing. Zero hourly meters, zero surprise invoices.
            </p>
            <p className="t-label text-verm">
              All add-ons include 30 days of free support and guaranteed compatibility.
            </p>
          </div>
        </div>

        {/* filters */}
        <div className="mb-10 flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`t-label border px-4 py-2 transition-all ${
                cat === c
                  ? 'border-paper bg-paper text-ink'
                  : c === 'Power Packs'
                    ? 'border-lime text-lime hover:bg-lime/10'
                    : 'border-paper/20 text-paper/60 hover:border-paper/50 hover:text-paper'
              }`}
            >
              {c === 'Power Packs' ? '⚡ Power Packs' : c}
            </button>
          ))}
        </div>

        {/* add-on grid */}
        <motion.div layout className="mb-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((a, i) => (
            <motion.div
              key={a.name}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(i * 0.03, 0.3) }}
              className={`group relative border p-5 transition-colors ${
                a.cat === 'Power Packs'
                  ? 'border-lime/60 bg-ink-2 hover:border-lime'
                  : 'border-paper/10 bg-ink-2 hover:border-lime/50'
              }`}
            >
              {a.badge && (
                <span className="t-mono absolute -top-2.5 right-4 bg-lime px-2 py-0.5 text-[9px] font-bold tracking-wider text-ink">
                  {a.badge}
                </span>
              )}
              <div className="mb-4 flex items-start justify-between">
                <span className="flex h-10 w-10 items-center justify-center bg-paper text-ink transition-colors group-hover:bg-lime">
                  <a.icon className="h-4 w-4" />
                </span>
                <span className="t-mono border border-lime/30 px-2.5 py-1 text-sm text-lime">
                  +{currency === 'USD' ? `$${a.price}` : `৳${a.bdtPrice.toLocaleString()}`}
                </span>
              </div>
              <h3 className="mb-1.5 font-semibold text-paper">{a.name}</h3>
              <p className="text-xs leading-relaxed text-paper/50">{a.desc}</p>
              <div className="t-label mt-3 text-paper/60">{a.cat} · one-time</div>
            </motion.div>
          ))}
        </motion.div>

        {/* integration fees */}
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center bg-verm text-paper">
                <Plug className="h-4 w-4" />
              </span>
              <h3 className="t-display text-3xl lg:text-4xl">
                Integrations,
                <br />
                priced honestly.
              </h3>
            </div>
            <p className="mb-6 max-w-md text-sm leading-relaxed text-paper/60">
              Some tools are third-party services. You pay their subscription directly at provider
              cost (never marked up by us), and our fixed setup fee listed here.
            </p>
            <div className="space-y-3">
              {[
                [
                  'Provider fees',
                  'Go directly to the provider. We never touch or mark up their rates.',
                ],
                ['Our integration fee', 'Fixed per connector. Quoted in writing before we begin.'],
                [
                  'Custom systems',
                  'Scoped on the call. You approve the number, then we wire it in.',
                ],
              ].map(([t, d]) => (
                <div key={t} className="border-l-2 border-verm pl-4">
                  <div className="text-sm font-semibold text-paper">{t}</div>
                  <div className="mt-0.5 text-xs text-paper/50">{d}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-paper/10 border border-paper/15">
              <div className="t-label grid grid-cols-3 px-6 py-3.5 text-paper/60">
                <span>Connector</span>
                <span>Our setup fee</span>
                <span className="text-right">Covers</span>
              </div>
              {integrations.map((item) => (
                <div
                  key={item.name}
                  className="grid grid-cols-3 items-center px-6 py-4 text-sm transition-colors hover:bg-paper/5"
                >
                  <span className="font-medium text-paper">{item.name}</span>
                  <span className="t-mono font-semibold text-lime">{item.fee}</span>
                  <span className="text-right text-xs text-paper/50">{item.covers}</span>
                </div>
              ))}
            </div>
            <button
              onClick={onContact}
              className="group mt-6 flex items-center gap-3 text-sm font-semibold text-paper transition-colors hover:text-lime"
            >
              Need a custom ERP or bank API? Let us scope it together.
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
