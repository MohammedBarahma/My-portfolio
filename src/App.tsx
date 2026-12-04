import { LanguageProvider } from './context/LanguageContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { FixoraDemo } from './demos/fixora/FixoraDemo';
import { HavenDemo } from './demos/haven/HavenDemo';
import { NookDemo } from './demos/nook/NookDemo';
import { RoofcraftDemo } from './demos/roofcraft/RoofcraftDemo';
import { VoltDemo } from './demos/volt/VoltDemo';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';

function AppRoutes() {
  const { pathname } = useRouter();

  if (pathname === '/') {
    return <HomePage />;
  }
  if (pathname === '/demos/nook') {
    return <NookDemo />;
  }
  if (pathname === '/demos/volt-home') {
    return <VoltDemo />;
  }
  if (pathname === '/demos/haven') {
    return <HavenDemo />;
  }
  if (pathname === '/demos/roofcraft') {
    return <RoofcraftDemo />;
  }
  if (pathname === '/demos/fixora') {
    return <FixoraDemo />;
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
