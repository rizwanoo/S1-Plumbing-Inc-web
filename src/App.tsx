import React, { useEffect, useState, useCallback } from 'react';
import { PageRoute } from './data/brandData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutOwnersPage } from './pages/AboutOwnersPage';
import { ContactPage } from './pages/ContactPage';

const ROUTE_TITLES: Record<PageRoute, string> = {
  '/': 'S1 Plumbing Inc. | Licensed Plumbing Services — Greater Toronto Area',
  '/services': 'Plumbing Services | S1 Plumbing Inc. — Greater Toronto Area',
  '/about': 'About the Owners & Project Gallery | S1 Plumbing Inc.',
  '/contact': 'Contact & GTA Plumbing Enquiries | S1 Plumbing Inc.',
};

function normalizeRoute(pathname: string): PageRoute {
  if (pathname === '/services' || pathname === '/services/') return '/services';
  if (pathname === '/about' || pathname === '/about/') return '/about';
  if (pathname === '/contact' || pathname === '/contact/') return '/contact';
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    normalizeRoute(window.location.pathname)
  );

  const navigate = useCallback((targetRoute: PageRoute, hash?: string) => {
    const url = hash ? `${targetRoute}#${hash}` : targetRoute;
    window.history.pushState({}, '', url);
    setRoute(targetRoute);
    document.title = ROUTE_TITLES[targetRoute];

    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];

    const handlePopState = () => {
      const next = normalizeRoute(window.location.pathname);
      setRoute(next);
      document.title = ROUTE_TITLES[next];
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [route]);

  const hasDarkHero = route === '/' || route === '/services' || route === '/contact';

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFAF7] text-[#293943]">
      <Navbar currentRoute={route} onNavigate={navigate} hasDarkHero={hasDarkHero} />

      <main className="flex-1">
        {route === '/' && <HomePage onNavigate={navigate} />}
        {route === '/services' && <ServicesPage onNavigate={navigate} />}
        {route === '/about' && <AboutOwnersPage onNavigate={navigate} />}
        {route === '/contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
