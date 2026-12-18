import { lazy, Suspense, useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar, Footer } from './components/layout';
import Hero from './components/sections/Hero';
import Work from './components/sections/Work';
import Services from './components/sections/Services';
import YourBusiness from './components/sections/YourBusiness';
import Pricing from './components/sections/Pricing';
import About from './components/sections/About';
import Faq from './components/sections/Faq';
import Contact from './components/sections/Contact';
import ServicesPage from './components/views/ServicesPage';
import LandingPageView from './components/views/LandingPageView';
import BuilderPage from './components/views/BuilderPage';
import YourBusinessPage from './components/views/YourBusinessPage';
import Seo from './components/seo/Seo';
import { useCurrency, useRoute } from './hooks';
import type { LegalDoc } from './types';
import type { FormBriefPayload } from './utils/calculatorBrief';

const Legal = lazy(() => import('./components/modals/Legal'));

export default function App() {
  const { currency, setCurrency } = useCurrency();
  const { view, landingPage, navigateToHome } = useRoute();
  const [legal, setLegal] = useState<LegalDoc | null>(null);
  const [brief, setBrief] = useState<FormBriefPayload | null>(null);
  const closeLegal = useCallback(() => setLegal(null), []);
  const pricing = { currency, onCurrencyChange: setCurrency };

  function requestQuote(payload: FormBriefPayload) {
    setBrief(payload);
    navigateToHome('#contact');
  }

  return (
    <MotionConfig reducedMotion="user">
      <Seo view={view} page={landingPage} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar home={view === 'home'} />
      <main id="main" key={view} className={view === 'home' ? 'studio-home' : 'subpage'}>
        {view === 'home' && (
          <>
            <Hero />
            <Work />
            <Services />
            <YourBusiness currency={currency} />
            <Pricing {...pricing} />
            <About />
            <Faq />
            <Contact
              onOpenLegal={setLegal}
              initialBrief={brief}
              onClearBrief={() => setBrief(null)}
            />
          </>
        )}
        {view === 'services' && <ServicesPage {...pricing} onContact={requestQuote} />}
        {view === 'landing' && landingPage && (
          <LandingPageView
            key={landingPage.path}
            page={landingPage}
            {...pricing}
            onContact={requestQuote}
          />
        )}
        {view === 'builder' && (
          <BuilderPage {...pricing} onBackHome={() => navigateToHome()} onOpenLegal={setLegal} />
        )}
        {view === 'business' && <YourBusinessPage currency={currency} />}
        {view === 'not-found' && (
          <section className="shell sec missing">
            <h1 className="page-title">
              <span className="accent-type">404</span> Page not found
            </h1>
            <p className="body-copy my-7">
              This link is out of date. Try the home page or browse our services.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link className="button" to="/">
                Back home
              </Link>
              <Link className="inline-action" to="/services">
                All services
              </Link>
            </div>
          </section>
        )}
      </main>
      <Footer onOpenLegal={setLegal} />
      <Suspense fallback={null}>{legal && <Legal doc={legal} onClose={closeLegal} />}</Suspense>
    </MotionConfig>
  );
}
