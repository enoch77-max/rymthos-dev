import { lazy, Suspense, useCallback, useState } from 'react';
import './home.css';
import './views.css';
import './builder.css';
import { Navbar, Footer } from './components/layout';
import Hero from './components/sections/Hero';
import Work from './components/sections/Work';
import Services from './components/sections/Services';
import Stack from './components/sections/Stack';
import Craft from './components/sections/Craft';
import Process from './components/sections/Process';
import About from './components/sections/About';
import Pricing from './components/sections/Pricing';
import Faq from './components/sections/Faq';
import Contact from './components/sections/Contact';
import ServicesPage from './components/views/ServicesPage';
import LandingPageView from './components/views/LandingPageView';
import Seo from './components/seo/Seo';
import MotionLayer from './components/fx/MotionLayer';
import { useBodyScrollLock, useCurrency, useRoute } from './hooks';
import type { LegalDoc } from './types';
import type { FormBriefPayload } from './utils/calculatorBrief';

const BuilderPage = lazy(() => import('./components/views/BuilderPage'));
const Legal = lazy(() => import('./components/modals/Legal'));

export default function StudioSite() {
  const { currency, setCurrency } = useCurrency();
  const { view, landingPage, navigateToServices, navigateToHome, navigateToBuilder } = useRoute();
  const [legal, setLegal] = useState<LegalDoc | null>(null);
  const [briefPayload, setBriefPayload] = useState<FormBriefPayload | null>(null);

  useBodyScrollLock(legal !== null);

  const closeLegal = useCallback(() => setLegal(null), []);
  const startProject = useCallback(
    (kind?: import('./data/builder').BuildKind, tier?: string) => navigateToBuilder(kind, tier),
    [navigateToBuilder]
  );

  const toContact = (payload?: FormBriefPayload | string) => {
    setLegal(null);
    if (typeof payload === 'string') setBriefPayload({ type: 'Website', budget: '$200–$500', message: payload });
    else if (payload) setBriefPayload(payload);
    navigateToHome('#contact');
  };

  return (
    <>
      <MotionLayer />
      <Seo view={view} page={landingPage} />
      <div className="min-h-screen w-full max-w-full overflow-x-clip bg-paper text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <Navbar
          currency={currency}
          onToggleCurrency={setCurrency}
          onOpenCalc={() => startProject()}
          onNavigateServices={navigateToServices}
          onNavigateHome={navigateToHome}
          isServicesPage={view !== 'home'}
        />

        <main id="main">
          {view === 'services' ? (
            <ServicesPage
              currency={currency}
              onBackHome={() => navigateToHome('#home')}
              onOpenCalc={startProject}
              onContact={toContact}
            />
          ) : view === 'landing' && landingPage ? (
            <LandingPageView
              page={landingPage}
              currency={currency}
              onBackHome={() => navigateToHome('#home')}
              onOpenCalc={startProject}
              onContact={toContact}
            />
          ) : view === 'builder' ? (
            <Suspense
              fallback={
                <div className="nf">
                  <div className="shell">
                    <p className="lede">Preparing your builder…</p>
                  </div>
                </div>
              }
            >
              <BuilderPage currency={currency} onBackHome={() => navigateToHome('#home')} onOpenLegal={setLegal} />
            </Suspense>
          ) : view === 'not-found' ? (
            <section className="nf">
              <div className="shell">
                <span className="pill pill-red">Error 404</span>
                <h1>
                  That page <em className="text-red">doesn’t exist.</em>
                </h1>
                <p>The link may be outdated. Browse the services or head back to the homepage.</p>
                <div className="nf__actions">
                  <button type="button" className="btn btn-primary" onClick={() => navigateToHome('#home')}>
                    Go home
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={navigateToServices}>
                    View services
                  </button>
                </div>
              </div>
            </section>
          ) : (
            <>
              <Hero onStart={() => startProject()} />
              <Work />
              <Services currency={currency} onStart={(kind) => startProject(kind)} onNavigateServices={navigateToServices} />
              <Stack />
              <Craft />
              <Process onStart={() => startProject()} />
              <About />
              <Pricing currency={currency} onCurrencyChange={setCurrency} onEstimate={() => startProject()} onStart={startProject} />
              <Faq />
              <Contact
                onOpenLegal={setLegal}
                initialBrief={briefPayload}
                onClearBrief={() => setBriefPayload(null)}
                onOpenCalculator={() => startProject()}
              />
            </>
          )}
        </main>

        <Footer
          onOpenLegal={setLegal}
          onNavigateServices={navigateToServices}
          onNavigateHome={navigateToHome}
          onNavigateBuilder={() => navigateToBuilder()}
        />
        <Suspense fallback={null}>{legal && <Legal doc={legal} onClose={closeLegal} />}</Suspense>
      </div>
    </>
  );
}
