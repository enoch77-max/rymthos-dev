import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { RouteView } from '../types';
import { getLandingPage } from '../content/landingPages';

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Scrolls to an element that may not be mounted yet (for example when a hash
 * link is followed from /services to a section on the home page).
 *
 * After the first scroll it keeps watching the target for a short while: when
 * the home page has just mounted, content above the anchor is still settling
 * (responsive artwork, web fonts, disclosure panels), so the
 * destination computed on frame one goes stale and the page lands short.
 * Re-aiming while the element's position keeps moving fixes that without
 * fighting the user once they start scrolling themselves.
 */
function scrollToAnchor(id: string) {
  let cancelled = false;
  let attempts = 0;
  const controller = new AbortController();
  const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';

  const settle = (element: HTMLElement) => {
    let lastTop = element.getBoundingClientRect().top + window.scrollY;
    let quietFrames = 0;
    let frames = 0;
    const onUserScroll = () => controller.abort();
    window.addEventListener('wheel', onUserScroll, { passive: true, signal: controller.signal });
    window.addEventListener('touchstart', onUserScroll, {
      passive: true,
      signal: controller.signal,
    });
    const watch = () => {
      if (controller.signal.aborted || frames++ > 90) return controller.abort();
      const top = element.getBoundingClientRect().top + window.scrollY;
      if (Math.abs(top - lastTop) > 1) {
        lastTop = top;
        quietFrames = 0;
        element.scrollIntoView({ behavior, block: 'start' });
      } else if (++quietFrames > 24) {
        return controller.abort();
      }
      window.requestAnimationFrame(watch);
    };
    window.requestAnimationFrame(watch);
  };

  const tick = () => {
    if (cancelled) return;

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior, block: 'start' });
      settle(element);
      return;
    }

    if (attempts++ < 120) {
      window.requestAnimationFrame(tick);
    }
  };

  window.requestAnimationFrame(tick);

  return () => {
    cancelled = true;
    controller.abort();
  };
}

export function normalizePath(path: string) {
  return (
    path
      .toLowerCase()
      .replace(/\/index(\.ssg)?\.html$/, '/')
      .replace(/\/+$/, '') || '/'
  );
}

export function useRoute() {
  const location = useLocation();
  const navigate = useNavigate();

  const pathname = normalizePath(location.pathname);
  const landingPage = getLandingPage(pathname);
  const view: RouteView =
    pathname === '/'
      ? 'home'
      : pathname === '/services'
        ? 'services'
        : pathname === '/builder'
          ? 'builder'
          : pathname === '/your-business'
            ? 'business'
            : landingPage
              ? 'landing'
              : 'not-found';

  // Typing in the business demo replaces the query string on every keystroke.
  // Keep the preview in place while still handling deliberate anchor changes.
  const routeKey = view === 'business' ? pathname : location.key;

  // Restore anchor targets on direct loads and keep route changes at the top.
  // The hash is read from `location.hash` and, as a fallback, from the entry's
  // `state`: the memory router used by the self-contained preview build can
  // drop the hash when a view unmounts and remounts between routes.
  useEffect(() => {
    const target = location.hash || (location.state as { anchor?: string } | null)?.anchor || '';
    if (target) {
      return scrollToAnchor(target.slice(1));
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [routeKey, location.pathname, location.hash, location.state]);

  const navigateToHome = (anchor?: string) => {
    const hash = anchor && anchor !== '#home' ? anchor : '';
    const isSameLocation = location.pathname === '/' && location.hash === hash;

    if (isSameLocation) {
      if (hash) {
        scrollToAnchor(hash.slice(1));
      } else {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }
      return;
    }

    navigate({ pathname: '/', hash: hash || undefined }, { state: hash ? { anchor: hash } : null });
  };

  return {
    view,
    pathname,
    landingPage,
    navigateToHome,
  };
}
