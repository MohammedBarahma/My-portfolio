import { lazy, Suspense } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';

const NookDemo = lazy(() =>
  import('./demos/nook/NookDemo').then((m) => ({ default: m.NookDemo }))
);
const VoltDemo = lazy(() =>
  import('./demos/volt/VoltDemo').then((m) => ({ default: m.VoltDemo }))
);
const HavenDemo = lazy(() =>
  import('./demos/haven/HavenDemo').then((m) => ({ default: m.HavenDemo }))
);
const RoofcraftDemo = lazy(() =>
  import('./demos/roofcraft/RoofcraftDemo').then((m) => ({ default: m.RoofcraftDemo }))
);
const FixoraDemo = lazy(() =>
  import('./demos/fixora/FixoraDemo').then((m) => ({ default: m.FixoraDemo }))
);

function DemoLoadingFallback() {
  return (
    <div
      className="min-h-screen bg-[#F7F6F2] text-[#202735]"
      aria-busy="true"
      aria-live="polite"
    />
  );
}

function AppRoutes() {
  const { pathname } = useRouter();

  if (pathname === '/') {
    return <HomePage />;
  }
  if (pathname === '/demos/nook') {
    return (
      <Suspense fallback={<DemoLoadingFallback />}>
        <NookDemo />
      </Suspense>
    );
  }
  if (pathname === '/demos/volt-home') {
    return (
      <Suspense fallback={<DemoLoadingFallback />}>
        <VoltDemo />
      </Suspense>
    );
  }
  if (pathname === '/demos/haven') {
    return (
      <Suspense fallback={<DemoLoadingFallback />}>
        <HavenDemo />
      </Suspense>
    );
  }
  if (pathname === '/demos/roofcraft') {
    return (
      <Suspense fallback={<DemoLoadingFallback />}>
        <RoofcraftDemo />
      </Suspense>
    );
  }
  if (pathname === '/demos/fixora') {
    return (
      <Suspense fallback={<DemoLoadingFallback />}>
        <FixoraDemo />
      </Suspense>
    );
  }

  return <NotFoundPage />;
}

export function App() {
  return (
    <LanguageProvider>
      <RouterProvider>
        <AppRoutes />
      </RouterProvider>
    </LanguageProvider>
  );
}

export default App;
