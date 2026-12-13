import { createBrowserRouter, createMemoryRouter } from 'react-router-dom';
import { ViteReactSSG } from 'vite-react-ssg';
import { routes } from './routes';
import { getLandingPage } from './content/landingPages';
import './index.css';
import './refined.css';
import './compact.css';
import './builder.css';
import './landing.css';
import './business.css';

// Keep normal history on the hosted site. Embedded Arena previews can have a
// blob URL, an arbitrary base path or no permission to modify browser history.
const previewRouter: typeof createBrowserRouter = (records, options) => {
  const { protocol, pathname, search, hash } = window.location;
  const path = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const isRoute =
    path === '/' ||
    path === '/services' ||
    path === '/builder' ||
    path === '/your-business' ||
    !!getLandingPage(path);
  if (window.self === window.top && /^https?:$/.test(protocol) && isRoute) {
    return createBrowserRouter(records, options);
  }
  return createMemoryRouter(records, {
    ...options,
    basename: undefined,
    initialEntries: [(isRoute ? path : '/') + search + hash],
  });
};

export const createRoot = ViteReactSSG({ routes, customCreateRouter: previewRouter });
