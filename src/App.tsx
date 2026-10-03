import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Services from './components/Services';
import ServicesPage from './components/ServicesPage';
import Outcomes from './components/Outcomes';
import WhyUs from './components/WhyUs';
import Process from './components/Process';
import Projects from './components/Projects';
import Payments from './components/Payments';
import Pricing from './components/Pricing';
import FeatureStore from './components/FeatureStore';
import Care from './components/Care';
import SmallBusiness from './components/SmallBusiness';
import Assurance from './components/Assurance';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Calculator from './components/Calculator';
import Legal from './components/Legal';
import CallToAction, { FloatingTalk, MobileCTA } from './components/CallToAction';
import AuditBand from './components/AuditBand';

import { detectIsBangladesh, checkRemoteIsBangladesh } from './lib/geo';

type LegalDoc = 'terms' | 'privacy';

export default function App() {
  const [view, setView] = useState<'home' | 'services'>('home');
  const [calc, setCalc] = useState(false);
  const [legal, setLegal] = useState<LegalDoc | null>(null);
  const [currency, setCurrencyState] = useState<'USD' | 'BDT'>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('rymthos_currency');
        if (saved === 'USD' || saved === 'BDT') return saved;
      } catch {
        // ignore
      }
      return detectIsBangladesh() ? 'BDT' : 'USD';
    }
    return 'USD';
  });

  const setCurrency = (c: 'USD' | 'BDT') => {
    setCurrencyState(c);
    try {
      localStorage.setItem('rymthos_currency', c);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem('rymthos_currency');
      if (!saved && currency !== 'BDT') {
        checkRemoteIsBangladesh().then((isBD) => {
          if (isBD) {
            setCurrencyState('BDT');
          }
        });
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const handleRoute = () => {
      const hash = window.location.hash;
      const pathname = window.location.pathname.toLowerCase().replace(/\/$/, '') || '/';
      const isServices =
        pathname === '/services' ||
        pathname.startsWith('/services/') ||
        hash === '#/services' ||
        hash.startsWith('#/services');

      if (isServices) {
        setView('services');
        document.title = 'Services & Architecture Solutions — Rymthos Dev';
        updateMeta('description', 'Explore custom web applications, mobile engineering in Flutter, React Native, and Android Kotlin, cloud architecture, and AI integrations by Rymthos Dev.');
        updateCanonical('https://rymthos.dev/services');
        window.scrollTo(0, 0);
      } else {
        setView('home');
        document.title = 'Rymthos Dev — Bespoke Web, Mobile & Cloud Systems Architecture';
        updateMeta('description', 'Rymthos Dev is an elite software engineering studio founded by Md. Billal Hossain. We build bespoke web applications, mobile apps (Flutter, React Native, Android Kotlin), and cloud systems engineered to scale and convert.');
        updateCanonical('https://rymthos.dev/');
      }
    };

    const updateMeta = (name: string, content: string) => {
      let tag = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.name = name;
        document.head.appendChild(tag);
      }
      tag.content = content;
    };

    const updateCanonical = (href: string) => {
      let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = href;
    };

    handleRoute();
    window.addEventListener('hashchange', handleRoute);
    window.addEventListener('popstate', handleRoute);
    return () => {
      window.removeEventListener('hashchange', handleRoute);
      window.removeEventListener('popstate', handleRoute);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = calc || legal ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [calc, legal]);

  const navigateToServices = () => {
    if (window.location.pathname !== '/services') {
      window.history.pushState(null, '', '/services');
    }
    window.location.hash = '';
    setView('services');
    document.title = 'Services & Architecture Solutions — Rymthos Dev';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = (anchor?: string) => {
    setView('home');
    document.title = 'Rymthos Dev — Bespoke Web, Mobile & Cloud Systems Architecture';
    if (window.location.pathname !== '/') {
      window.history.pushState(null, '', '/');
    }
    if (anchor && anchor !== '#home') {
      window.location.hash = anchor;
      setTimeout(() => {
        document.querySelector(anchor)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.location.hash = '';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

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
      <div className="relative min-h-screen w-full max-w-full bg-paper text-ink noise overflow-x-hidden">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:top-20 focus:left-4 focus:z-[100] focus:bg-ink focus:text-paper focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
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
          <main className="relative z-10 pt-8">
            <ServicesPage
              currency={currency}
              onToggleCurrency={setCurrency}
              onBackHome={() => navigateToHome('#home')}
              onOpenCalc={() => setCalc(true)}
              onContact={toContact}
            />
          </main>
        ) : (
          <main className="relative z-10">
            <Hero />
            <Marquee />
            <Services currency={currency} onOpenAllServices={navigateToServices} />
            <Outcomes />
            <WhyUs />
            <Process />
            <Projects />
            <AuditBand />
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
