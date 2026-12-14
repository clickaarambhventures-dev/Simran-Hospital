import React, { useEffect, useRef } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWidgets } from './components/FloatingWidgets';
import { PageTransition, ScrollProgressBar } from './components/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { FindDoctorPage } from './pages/FindDoctorPage';
import { BookAppointmentPage } from './pages/BookAppointmentPage';
import { HealthPackagesPage } from './pages/HealthPackagesPage';
import { SpecialtyDetailPage } from './pages/SpecialtyDetailPage';
import { OverviewPage } from './pages/OverviewPage';
import { NewsMediaPage } from './pages/NewsMediaPage';
import { ContactPage } from './pages/ContactPage';
import { CareersPage, ParamedicsPage } from './pages/ParamedicsCareersPage';
import { ReceptionLoginPage } from './pages/ReceptionLoginPage';
import { NewsPortalPage } from './pages/NewsPortalPage';

const AppShell: React.FC = () => {
  const location = useLocation();
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scrolling globally, respecting prefers-reduced-motion
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // ScrollManager integrated with Lenis for route & hash navigation
  useEffect(() => {
    const { hash } = location;
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        setTimeout(() => {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(target, { offset: -80 });
          } else {
            target.scrollIntoView({ behavior: 'smooth' });
          }
        }, 80);
        return;
      }
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);

  const cleanPath = location.pathname.replace(/\/+$/, '') || '/';
  const isStandaloneWindow =
    cleanPath === '/reception-login' || cleanPath === '/news-media-portal';

  if (isStandaloneWindow) {
    return (
      <Routes location={location}>
        <Route path="/reception-login/*" element={<ReceptionLoginPage />} />
        <Route path="/news-media-portal/*" element={<NewsPortalPage />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <ScrollProgressBar />
      <Header />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/overview" element={<OverviewPage />} />
              <Route path="/centres-of-excellence" element={<SpecialtyDetailPage />} />
              <Route path="/centres-of-excellence/:slug" element={<SpecialtyDetailPage />} />
              <Route path="/find-a-doctor" element={<FindDoctorPage />} />
              <Route path="/book-an-appointment" element={<BookAppointmentPage />} />
              <Route path="/health-lab-packages" element={<HealthPackagesPage />} />
              <Route path="/news-and-media" element={<NewsMediaPage />} />
              <Route path="/paramedics" element={<ParamedicsPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/contact-us" element={<ContactPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </PageTransition>
        </AnimatePresence>
      </main>
      <Footer />
      <FloatingWidgets />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
};

export default App;
