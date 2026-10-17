import { useEffect, useState } from 'react';
import type { RouteView } from '../types';

export function useRoute() {
  const [view, setView] = useState<RouteView>('home');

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
        updateMeta(
          'description',
          'Explore custom web applications, mobile engineering in Flutter, React Native, and Android Kotlin, cloud architecture, and AI integrations by Rymthos Dev.'
        );
        updateCanonical('https://rymthos.dev/services');
        window.scrollTo(0, 0);
      } else {
        setView('home');
        document.title = 'Rymthos Dev — Bespoke Web, Mobile & Cloud Systems Architecture';
        updateMeta(
          'description',
          'Rymthos Dev is an elite software engineering studio founded by Md. Billal Hossain. We build bespoke web applications, mobile apps (Flutter, React Native, Android Kotlin), and cloud systems engineered to scale and convert.'
        );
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

  return {
    view,
    setView,
    navigateToServices,
    navigateToHome,
  };
}
