import { lazy, Suspense } from 'react';

const StudioSite = lazy(() => import('./StudioSite'));

export default function App() {
  return (
    <Suspense
      fallback={
        <main style={{ minHeight: '100svh', display: 'grid', placeItems: 'center' }} aria-busy="true">
          Opening Rymthos Studio…
        </main>
      }
    >
      <StudioSite />
    </Suspense>
  );
}
