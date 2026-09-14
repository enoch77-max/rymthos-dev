import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Search,
  Plus,
  Minus,
  Sparkles,
  Printer,
  Wifi,
  Smartphone,
  CheckCircle2,
  Clock,
  Calculator,
  ArrowUpRight,
  Info,
} from 'lucide-react';
import {
  allServices,
  serviceCategories,
  ServiceCategory,
  ServiceAddon,
} from '../data/servicesData';
import BrandIcon from './BrandIcon';

interface ServicesPageProps {
  currency: 'USD' | 'BDT';
  onToggleCurrency: (c: 'USD' | 'BDT') => void;
  onBackHome: () => void;
  onOpenCalc: () => void;
  onContact: (inquiryContext?: string) => void;
}

const getServiceFullDesc = (svc: typeof allServices[0], curr: 'USD' | 'BDT') => {
  if (svc.id === 'ecommerce') {
    return curr === 'USD'
      ? 'High-velocity commerce engines combining Next.js with PostgreSQL, Stripe, and PayPal. Supports credit cards, Apple Pay, Google Pay, and international checkout with zero third-party platform percentage cuts.'
      : 'High-velocity commerce engines combining Next.js with PostgreSQL and local Bangladeshi payment rails. Supports bKash, Nagad, Rocket, Cards (Visa/Mastercard), and Cash on Delivery with automated courier dispatch and zero platform cuts.';
  }
  return svc.fullDesc;
};

const getServiceStack = (svc: typeof allServices[0], curr: 'USD' | 'BDT') => {
  if (svc.id === 'ecommerce') {
    return curr === 'BDT'
      ? ['Next.js', 'bKash', 'PostgreSQL', 'Tailwind', 'Redis']
      : ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind', 'Redis'];
  }
  return svc.stack;
};

export default function ServicesPage({
  currency,
  onToggleCurrency,
  onBackHome,
  onOpenCalc,
  onContact,
}: ServicesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openAddonServices, setOpenAddonServices] = useState<Record<string, boolean>>({});
  const [selectedAddons, setSelectedAddons] = useState<Record<string, ServiceAddon>>({});
  const [activeGuideService, setActiveGuideService] = useState<string | null>(null);

  // Filter services by category and search
  const filteredServices = useMemo(() => {
    return allServices.filter((svc) => {
      const matchCat = selectedCategory === 'All' || svc.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchCat;

      const matchText =
        svc.title.toLowerCase().includes(q) ||
        svc.shortDesc.toLowerCase().includes(q) ||
        svc.category.toLowerCase().includes(q) ||
        svc.stack.some((s) => s.toLowerCase().includes(q)) ||
        svc.addons.some(
          (a) => a.name.toLowerCase().includes(q) || a.desc.toLowerCase().includes(q)
        );

      return matchCat && matchText;
    });
  }, [selectedCategory, searchQuery]);

  const toggleServiceAddons = (serviceId: string) => {
    setOpenAddonServices((prev) => ({
      ...prev,
      [serviceId]: !prev[serviceId],
    }));
  };

  const expandAllAddons = () => {
    const allOpen: Record<string, boolean> = {};
    filteredServices.forEach((s) => {
      allOpen[s.id] = true;
    });
    setOpenAddonServices(allOpen);
  };

  const collapseAllAddons = () => {
    setOpenAddonServices({});
  };

  const toggleAddonSelection = (addon: ServiceAddon) => {
    setSelectedAddons((prev) => {
      const next = { ...prev };
      if (next[addon.id]) {
        delete next[addon.id];
      } else {
        next[addon.id] = addon;
      }
      return next;
    });
  };

  // Calculate selected total
  const selectedCount = Object.keys(selectedAddons).length;
  const selectedTotalUsd = Object.values(selectedAddons).reduce((acc, a) => acc + a.price.usd, 0);
  const selectedTotalBdt = Object.values(selectedAddons).reduce((acc, a) => acc + a.price.bdt, 0);

  const handleInquireWithSelection = () => {
    const names = Object.values(selectedAddons)
      .map((a) => `${a.name} (${a.code})`)
      .join(', ');
    const note = `I'm interested in building with Rymthos. Configured Add-ons: ${names}`;
    onContact(note);
  };

  return (
    <div className="min-h-screen bg-paper text-ink pt-10 pb-32">
      {/* Top Header Bar */}
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b-2 border-ink">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackHome}
              className="group inline-flex items-center gap-2 border-2 border-ink bg-card px-3.5 py-2 text-xs font-bold hover:bg-ink hover:text-paper transition-colors"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              <span>Back to Home</span>
            </button>
            <div className="t-mono text-xs text-mut hidden sm:block">
              / <span className="text-ink font-semibold">SERVICES &amp; ADD-ONS DIRECTORY</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Currency toggle */}
            <div className="inline-flex border-2 border-ink bg-card text-xs font-bold">
              <button
                onClick={() => onToggleCurrency('USD')}
                className={`px-3 py-1.5 transition-colors ${
                  currency === 'USD' ? 'bg-verm text-paper' : 'text-mut hover:text-ink'
                }`}
              >
                $ USD
              </button>
              <button
                onClick={() => onToggleCurrency('BDT')}
                className={`px-3 py-1.5 transition-colors ${
                  currency === 'BDT' ? 'bg-verm text-paper' : 'text-mut hover:text-ink'
                }`}
              >
                ৳ BDT
              </button>
            </div>

            <button
              onClick={onOpenCalc}
              className="inline-flex items-center gap-2 bg-lime text-ink border-2 border-ink px-4 py-1.5 text-xs font-bold hover:bg-ink hover:text-lime transition-colors"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Open Calculator</span>
            </button>
          </div>
        </div>
      </div>

      {/* Hero Header */}
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10 mb-12">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <div className="t-label text-verm mb-3">ENGINEERING DIRECTORY · ALL DISCIPLINES</div>
            <h1 className="t-display text-5xl lg:text-7xl xl:text-8xl tracking-tight text-ink mb-6">
              Services &amp;
              <br />
              <span className="text-verm">Modular Add-Ons.</span>
            </h1>
            <p className="text-base sm:text-lg text-mut max-w-2xl leading-relaxed">
              Every system is hand-crafted with modern architectural rigor. Browse all 10 core
              disciplines below. Click <strong className="text-ink">Show Add-Ons</strong> on any service
              to reveal its strictly tailored modular upgrades and instant pricing.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <div className="border-2 border-ink bg-card p-4 hard-shadow-sm flex-1">
              <div className="t-mono text-[11px] text-mut uppercase mb-1">Architecture Standard</div>
              <div className="text-sm font-bold text-ink">Zero Template Bloat · 100% Code Sovereignty</div>
              <div className="text-xs text-mut mt-1">
                Sub-second page speeds, RLS security guarantees, and full Git repository handover.
              </div>
            </div>
            <div className="border-2 border-ink bg-card p-4 hard-shadow-sm flex-1">
              <div className="t-mono text-[11px] text-mut uppercase mb-1">Modular Delivery</div>
              <div className="text-sm font-bold text-ink">Every Add-On Is Strictly Coupled</div>
              <div className="text-xs text-mut mt-1">
                Only relevant upgrades are suggested for each specific service stack.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Practical Engineering & Zero Debt Policy */}
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10 mb-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border-2 border-ink hard-shadow-sm">
          <div className="bg-card p-5">
            <div className="t-mono text-[11px] text-verm font-bold uppercase mb-1">50/50 MILESTONES</div>
            <div className="font-bold text-sm text-ink mb-1">Zero Speculative Work</div>
            <div className="text-xs text-mut leading-relaxed">
              50% initial deposit locks the architecture sprint. Remaining 50% only upon verified staging delivery.
            </div>
          </div>
          <div className="bg-card p-5">
            <div className="t-mono text-[11px] text-verm font-bold uppercase mb-1">ZERO CARRIER DEBT</div>
            <div className="font-bold text-sm text-ink mb-1">Direct Provider Accounts</div>
            <div className="text-xs text-mut leading-relaxed">
              Domains, hosting, Twilio, OpenAI, and Apple/Google accounts run on client credentials at pure cost. Never marked up.
            </div>
          </div>
          <div className="bg-card p-5">
            <div className="t-mono text-[11px] text-verm font-bold uppercase mb-1">HARDWARE SOVEREIGNTY</div>
            <div className="font-bold text-sm text-ink mb-1">Off-the-Shelf Standard Gear</div>
            <div className="text-xs text-mut leading-relaxed">
              For POS systems, clients purchase standard $45 ESC/POS printers directly via tested links. Zero inventory liabilities.
            </div>
          </div>
          <div className="bg-card p-5">
            <div className="t-mono text-[11px] text-verm font-bold uppercase mb-1">100% ASSET OWNERSHIP</div>
            <div className="font-bold text-sm text-ink mb-1">Total Code Sovereignty</div>
            <div className="text-xs text-mut leading-relaxed">
              You own 100% of your private GitHub repo, backend schemas, and production builds from the moment final invoice clears.
            </div>
          </div>
        </div>
      </div>

      {/* TURNKEY SHOWCASE BANNER: Restaurant & Retail POS with Auto-Token Printing */}
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10 mb-14">
        <div className="border-2 border-ink bg-ink text-paper p-6 lg:p-8 hard-shadow-verm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-lime/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="relative grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="t-mono text-[11px] bg-lime text-ink px-2.5 py-0.5 font-bold border border-ink">
                  PLUG &amp; PLAY SOLUTION
                </span>
                <span className="t-label text-paper/60 uppercase">Remote Handover · Zero On-Site Wiring</span>
              </div>
              <h2 className="t-display text-2xl sm:text-4xl text-paper mb-3">
                Cloud Restaurant &amp; Retail POS + Auto-Token Kit
              </h2>
              <p className="text-sm sm:text-base text-paper/80 leading-relaxed max-w-2xl mb-4">
                Waiters take orders on their own phones or tablets. The kitchen terminal updates in
                &lt;50ms, and tokens automatically cut on standard ESC/POS thermal printers.
                <strong> No physical wiring team or expensive local installers needed</strong> — we
                provide pre-configured cloud software and a foolproof 5-minute self-setup guide.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-paper/70">
                <span className="flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-lime" /> Phone/Tablet Waiter App
                </span>
                <span className="flex items-center gap-1.5">
                  <Printer className="w-3.5 h-3.5 text-lime" /> Auto Thermal Printing
                </span>
                <span className="flex items-center gap-1.5">
                  <Wifi className="w-3.5 h-3.5 text-lime" /> WiFi / Bluetooth Sync
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
              <div className="text-left lg:text-right">
                <div className="t-mono text-xs text-paper/60 uppercase">Turnkey Package Pricing</div>
                <div className="t-display text-2xl sm:text-4xl text-lime">
                  {currency === 'USD' ? 'Starts with $499' : 'Starts with ৳54,990'}
                </div>
                <div className="text-xs text-paper/50">Base architecture · 7–12 days delivery</div>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                <button
                  onClick={() => {
                    const posEl = document.getElementById('svc-restaurant-pos');
                    if (posEl) {
                      posEl.scrollIntoView({ behavior: 'smooth' });
                      setOpenAddonServices((prev) => ({ ...prev, 'restaurant-pos': true }));
                    }
                  }}
                  className="bg-lime text-ink px-4 py-2 text-xs font-bold hover:bg-paper transition-colors flex items-center gap-2"
                >
                  View POS &amp; Add-ons
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setActiveGuideService(activeGuideService === 'restaurant-pos' ? null : 'restaurant-pos')}
                  className="border border-paper/40 text-paper px-3 py-2 text-xs font-bold hover:bg-paper/10 transition-colors flex items-center gap-1.5"
                >
                  <Info className="w-3.5 h-3.5 text-lime" />
                  {activeGuideService === 'restaurant-pos' ? 'Hide Setup Guide' : 'How Setup Works'}
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Guide Dropdown */}
          <AnimatePresence>
            {activeGuideService === 'restaurant-pos' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden border-t border-paper/20 mt-6 pt-6"
              >
                <div className="bg-paper/10 p-5 rounded-none border border-paper/20">
                  <div className="t-mono text-xs text-lime uppercase font-semibold mb-2">
                    5-MINUTE CLIENT SETUP WORKFLOW
                  </div>
                  <h4 className="text-base font-bold text-paper mb-4">
                    How restaurant owners deploy this without touching a screwdriver:
                  </h4>
                  <div className="grid sm:grid-cols-3 gap-4 mb-4">
                    <div className="border-l-2 border-lime pl-3">
                      <div className="t-mono text-xs text-lime mb-1">STEP 01</div>
                      <div className="font-semibold text-sm text-paper mb-1">Buy Any ESC/POS Printer</div>
                      <p className="text-xs text-paper/70 leading-relaxed">
                        Client orders an affordable standard printer ($40–$75 e.g. Xprinter or Sunmi).
                        Plugs into wall power and router WiFi.
                      </p>
                    </div>
                    <div className="border-l-2 border-lime pl-3">
                      <div className="t-mono text-xs text-lime mb-1">STEP 02</div>
                      <div className="font-semibold text-sm text-paper mb-1">Open POS Dashboard</div>
                      <p className="text-xs text-paper/70 leading-relaxed">
                        Open their private cloud POS link on any browser. The system auto-detects
                        local printers via Bluetooth or local IP.
                      </p>
                    </div>
                    <div className="border-l-2 border-lime pl-3">
                      <div className="t-mono text-xs text-lime mb-1">STEP 03</div>
                      <div className="font-semibold text-sm text-paper mb-1">Waiters Tap → Kitchen Prints</div>
                      <p className="text-xs text-paper/70 leading-relaxed">
                        Staff logs in on their phone. When an order is taken, tokens instantly print
                        with table number, items, and kitchen timestamp.
                      </p>
                    </div>
                  </div>
                  <div className="text-xs text-paper/60 font-mono bg-ink/40 p-2.5 border border-paper/10">
                    💡 <strong>Rymthos Ships:</strong> Complete cloud dashboard, waiter PWA, automated print driver bridge, and a step-by-step video guide branded for your client.
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Category Pills & Search Controls */}
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10 mb-8 sticky top-10 z-30 bg-paper/95 backdrop-blur-md py-3 border-y-2 border-ink">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            {serviceCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`t-label px-3.5 py-2 text-xs font-bold border-2 transition-all shrink-0 active:scale-95 ${
                    active
                      ? 'bg-ink text-paper border-ink hard-shadow-sm'
                      : 'bg-card text-mut border-line hover:border-ink hover:text-ink'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search + Mass Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-3.5 h-3.5 text-mut absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search services or stack..."
                className="w-full bg-card border-2 border-ink pl-8 pr-3 py-1.5 text-xs text-ink placeholder:text-mut focus:outline-none focus:border-verm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-mut hover:text-ink font-mono"
                >
                  CLEAR
                </button>
              )}
            </div>

            <div className="hidden sm:flex items-center gap-1 border-2 border-ink bg-card p-0.5">
              <button
                onClick={expandAllAddons}
                title="Expand All Add-ons"
                className="px-2 py-1 text-[11px] font-bold text-mut hover:text-ink hover:bg-paper transition-colors"
              >
                Expand All
              </button>
              <span className="text-line-2">|</span>
              <button
                onClick={collapseAllAddons}
                title="Collapse All Add-ons"
                className="px-2 py-1 text-[11px] font-bold text-mut hover:text-ink hover:bg-paper transition-colors"
              >
                Collapse
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Services List */}
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
        {filteredServices.length === 0 ? (
          <div className="border-2 border-ink bg-card p-12 text-center hard-shadow-sm">
            <div className="t-display text-2xl text-ink mb-2">No matching capabilities found</div>
            <p className="text-sm text-mut mb-5">
              Try adjusting your search query or reset the category filter.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="bg-ink text-paper px-5 py-2.5 text-xs font-bold hover:bg-verm transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredServices.map((service) => {
              const isAddonsOpen = !!openAddonServices[service.id];
              const parentPrice =
                currency === 'USD'
                  ? `Starts with $${service.startingPrice.usd}`
                  : `Starts with ৳${service.startingPrice.bdt.toLocaleString()}`;

              return (
                <div
                  key={service.id}
                  id={`svc-${service.id}`}
                  className="border-2 border-ink bg-card transition-all duration-200 hard-shadow-sm"
                >
                  {/* Service Header Row */}
                  <div className="p-6 lg:p-8">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b-2 border-ink">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <span className="t-mono text-xs font-bold text-verm">{service.code}</span>
                          <span className="t-label text-mut-2 border border-line px-2 py-0.5 text-[10px]">
                            {service.category.toUpperCase()}
                          </span>
                          <span className="t-mono text-xs text-mut flex items-center gap-1">
                            <Clock className="w-3 h-3 text-verm" /> {service.timeline}
                          </span>
                        </div>

                        <h3 className="t-display text-2xl sm:text-3xl lg:text-4xl text-ink mb-3">
                          {service.title}
                        </h3>

                        <p className="text-sm text-mut leading-relaxed max-w-3xl mb-5">
                          {getServiceFullDesc(service, currency)}
                        </p>

                        {/* Deliverables checklist */}
                        <div className="grid sm:grid-cols-2 gap-2 mb-5">
                          {service.deliverables.map((del) => (
                            <div key={del} className="flex items-start gap-2 text-xs text-ink">
                              <Check className="w-3.5 h-3.5 text-verm shrink-0 mt-0.5" />
                              <span>{del}</span>
                            </div>
                          ))}
                        </div>

                        {/* Tech stack badges */}
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="t-label text-mut-2 text-[10px] mr-1">STACK:</span>
                          {getServiceStack(service, currency).map((item) => (
                            <span
                              key={item}
                              className="inline-flex items-center gap-1.5 bg-paper-2 border border-line px-2.5 py-1 text-[11px] font-semibold text-ink"
                            >
                              <BrandIcon name={item} size={14} />
                              <span>{item}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right Action Box: Base Price & Toggle Addons */}
                      <div className="lg:w-72 shrink-0 border-2 border-ink bg-paper p-5 flex flex-col justify-between hard-shadow-sm">
                        <div>
                          <div className="t-mono text-[11px] text-mut uppercase mb-1">Estimated Investment</div>
                          <div className="flex items-baseline gap-1.5 mb-1">
                            <span className="t-display text-2xl font-bold text-ink">{parentPrice}</span>
                          </div>
                          <div className="text-[11px] text-mut leading-snug mb-5">
                            Scales with project scope · Milestone-based billing
                          </div>
                        </div>

                        <div className="space-y-2">
                          {/* SHOW ADD-ONS TOGGLE BUTTON */}
                          <button
                            onClick={() => toggleServiceAddons(service.id)}
                            className={`w-full py-2.5 px-4 text-xs font-bold flex items-center justify-between border-2 transition-all active:scale-[0.98] ${
                              isAddonsOpen
                                ? 'bg-verm text-paper border-verm'
                                : 'bg-ink text-paper border-ink hover:bg-verm hover:border-verm'
                            }`}
                          >
                            <span className="flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-lime" />
                              {isAddonsOpen
                                ? 'Hide Add-Ons'
                                : `Show Add-Ons (${service.addons.length})`}
                            </span>
                            {isAddonsOpen ? (
                              <Minus className="w-4 h-4" />
                            ) : (
                              <Plus className="w-4 h-4" />
                            )}
                          </button>

                          <button
                            onClick={() => onContact(`Inquiry regarding ${service.title} (${service.code})`)}
                            className="w-full py-2 px-3 text-xs font-semibold text-ink border border-ink bg-card hover:bg-paper-2 transition-colors flex items-center justify-center gap-1.5"
                          >
                            Inquire for Build
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Strictly Related Add-Ons Accordion */}
                  <AnimatePresence>
                    {isAddonsOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden bg-paper-2 border-t-2 border-ink"
                      >
                        <div className="p-6 lg:p-8">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-3 border-b border-ink/15">
                            <div>
                              <div className="t-label text-verm mb-1">
                                MODULAR ADD-ONS STRICTLY FOR {service.code}
                              </div>
                              <h4 className="t-display text-xl sm:text-2xl text-ink">
                                Specialized Upgrades for {service.title}
                              </h4>
                            </div>
                            <span className="t-mono text-xs text-mut bg-card border border-ink/20 px-3 py-1 font-semibold self-start sm:self-auto">
                              {service.addons.length} Available Add-ons
                            </span>
                          </div>

                          {/* Related Addon Cards Grid */}
                          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                            {service.addons.map((addon) => {
                              const isSelected = !!selectedAddons[addon.id];
                              const addonPrice =
                                currency === 'USD'
                                  ? `+$${addon.price.usd}`
                                  : `+৳${addon.price.bdt.toLocaleString()}`;

                              return (
                                <div
                                  key={addon.id}
                                  className={`relative border-2 p-5 flex flex-col justify-between transition-all ${
                                    isSelected
                                      ? 'border-verm bg-card hard-shadow-verm'
                                      : 'border-ink bg-card hover:border-ink/80 hover:-translate-y-0.5'
                                  }`}
                                >
                                  <div>
                                    <div className="flex items-center justify-between gap-2 mb-2">
                                      <span className="t-mono text-[11px] font-bold text-mut">
                                        {addon.code}
                                      </span>
                                      <span className="t-label text-[10px] text-verm border border-verm/30 bg-verm/5 px-2 py-0.5 font-bold">
                                        {addon.tag}
                                      </span>
                                    </div>

                                    <h5 className="font-bold text-ink text-base mb-2 leading-snug">
                                      {addon.name}
                                    </h5>

                                    <p className="text-xs text-mut leading-relaxed mb-4">
                                      {addon.desc}
                                    </p>
                                  </div>

                                  <div className="pt-3 border-t border-line space-y-3">
                                    <div className="flex items-center justify-between">
                                      <span className="t-display text-xl font-bold text-ink">
                                        {addonPrice}
                                      </span>
                                      <span className="t-mono text-[11px] text-mut">
                                        {addon.deliveryTime}
                                      </span>
                                    </div>

                                    <div className="bg-lime/20 border border-lime/40 px-2 py-1 text-[11px] font-semibold text-ink flex items-center gap-1.5">
                                      <CheckCircle2 className="w-3.5 h-3.5 text-ink shrink-0" />
                                      <span className="truncate">{addon.impactMetric}</span>
                                    </div>

                                    <button
                                      onClick={() => toggleAddonSelection(addon)}
                                      className={`w-full py-2 text-xs font-bold border-2 transition-all flex items-center justify-center gap-1.5 ${
                                        isSelected
                                          ? 'bg-verm text-paper border-verm'
                                          : 'bg-paper text-ink border-ink hover:bg-ink hover:text-paper'
                                      }`}
                                    >
                                      {isSelected ? (
                                        <>
                                          <Check className="w-3.5 h-3.5" />
                                          Selected for Quote
                                        </>
                                      ) : (
                                        <>
                                          <Plus className="w-3.5 h-3.5" />
                                          Add to Project Quote
                                        </>
                                      )}
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Floating Inquiry Bar when add-ons are selected */}
      <AnimatePresence>
        {selectedCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 left-5 right-5 z-40 max-w-3xl mx-auto"
          >
            <div className="border-2 border-ink bg-ink text-paper p-4 sm:p-5 hard-shadow-verm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-lime text-ink font-bold flex items-center justify-center text-sm">
                  {selectedCount}
                </div>
                <div>
                  <div className="text-xs t-mono text-paper/60 uppercase">Configured Add-Ons</div>
                  <div className="text-lg font-bold text-lime">
                    {currency === 'USD'
                      ? `+$${selectedTotalUsd} USD`
                      : `+৳${selectedTotalBdt.toLocaleString()} BDT`}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => setSelectedAddons({})}
                  className="px-3 py-2 text-xs text-paper/60 hover:text-paper font-mono transition-colors"
                >
                  Reset
                </button>
                <button
                  onClick={handleInquireWithSelection}
                  className="flex-1 sm:flex-none bg-verm text-paper px-5 py-2.5 text-xs font-bold hover:bg-paper hover:text-ink transition-colors flex items-center justify-center gap-2"
                >
                  Inquire With Selection
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
