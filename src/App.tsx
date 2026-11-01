import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar, Footer } from './components/layout';
import {
  Hero,
  Services,
  Outcomes,
  WhyUs,
  Process,
  Projects,
  AuditBand,
  Payments,
  Pricing,
  SmallBusiness,
  FeatureStore,
  Care,
  Assurance,
  Contact,
} from './components/sections';
import { ServicesPage } from './components/views';
import Seo from './components/seo/Seo';
import { Calculator, Legal } from './components/modals';
import { Marquee, CallToAction, FloatingTalk, MobileCTA } from './components/ui';
import SectionRule from './components/ui/SectionRule';
import { BrandIconSprite } from './components/ui/BrandIconSprite';
import { useCurrency, useRoute } from './hooks';
import type { LegalDoc } from './types';

export default function App() {
  const { currency, setCurrency } = useCurrency();
  const { view, navigateToServices, navigateToHome } = useRoute();
  const [calc, setCalc] = useState(false);
  const [legal, setLegal] = useState<LegalDoc | null>(null);

  useEffect(() => {
    document.body.style.overflow = calc || legal ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [calc, legal]);

  const toContact = (inquiryContext?: string) => {
    setCalc(false);
    setLegal(null);
    navigateToHome('#contact');
    if (inquiryContext) {
      setTimeout(() => {
        const textarea = document.querySelector<HTMLTextAreaElement>('#contact textarea');
        if (textarea) {
          textarea.value = inquiryContext;
          textarea.dispatchEvent(new Event('input', { bubbles: true }));
        }
      }, 150);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <BrandIconSprite />
      <Seo view={view} />
      <div className="noise relative min-h-screen w-full max-w-full overflow-x-hidden bg-paper text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-20 focus:left-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-paper"
        >
          Skip to content
        </a>
        <Navbar
          currency={currency}
          onToggleCurrency={setCurrency}
          onOpenCalc={() => setCalc(true)}
          onNavigateServices={navigateToServices}
          onNavigateHome={navigateToHome}
          isServicesPage={view === 'services'}
        />

        {view === 'services' ? (
          <main id="main" className="relative z-10 pt-24 lg:pt-28">
            <ServicesPage
              currency={currency}
              onBackHome={() => navigateToHome('#home')}
              onOpenCalc={() => setCalc(true)}
              onContact={toContact}
            />
          </main>
        ) : (
          <main id="main" className="relative z-10">
            <Hero />
            <Marquee />
            <Services currency={currency} onOpenAllServices={navigateToServices} />
            <SectionRule />
            <Outcomes />
            <WhyUs />
            <Process />
            <Projects />
            <AuditBand />
            <SectionRule />
            <Payments />
            <Pricing
              currency={currency}
              onCurrencyChange={setCurrency}
              onEstimate={() => setCalc(true)}
            />
            <SmallBusiness currency={currency} onContact={toContact} />
            <FeatureStore
              currency={currency}
              onContact={() =>
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
              }
            />
            <Care
              currency={currency}
              onEstimate={() => setCalc(true)}
              onContact={() =>
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
              }
            />
            <Assurance />
            <CallToAction />
            <Contact onOpenLegal={setLegal} />
          </main>
        )}

        <Footer
          onOpenLegal={setLegal}
          onNavigateServices={navigateToServices}
          onNavigateHome={navigateToHome}
        />
        <FloatingTalk />
        <MobileCTA />
        {calc && (
          <Calculator
            currency={currency}
            onCurrencyChange={setCurrency}
            onClose={() => setCalc(false)}
            onContact={() => toContact()}
          />
        )}
        {legal && <Legal doc={legal} onClose={() => setLegal(null)} />}
      </div>
    </MotionConfig>
  );
}
