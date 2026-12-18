import { ViteReactSSG } from 'vite-react-ssg';
import { routes } from './routes';
import { normalizePath } from './hooks/useRoute';
import './index.css';
import './sky.css';
import './refined.css';
import './compact.css';
import './builder.css';
import './landing.css';
import './business.css';

// Some static hosts serve the root document for extensionless deep links.
// Only hydrate when that document actually represents the requested route.
if (!import.meta.env.SSR) {
  const source = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (
    source &&
    normalizePath(new URL(source.href).pathname) !== normalizePath(window.location.pathname)
  ) {
    document.getElementById('root')?.removeAttribute('data-server-rendered');
  }
}

export const createRoot = ViteReactSSG({ routes });
