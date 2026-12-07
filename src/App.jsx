import { lazy, Suspense, useState } from 'react';
import { HashRouter as Router, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { motion, MotionConfig } from 'motion/react';
import Home from './pages/Home';
import ScrollToTop from './components/ScrollToTop';
import { ContactModalProvider } from './context/ContactModalContext';
import { IntroProvider } from './context/IntroContext';
import ContactModal from './components/ContactModal';
import CursorLabel from './components/studio/CursorLabel';
import { EASE_IN_OUT } from './lib/motion';

// Code-split secondary routes
const Work = lazy(() => import('./pages/Work'));
const WorkCaseStudy = lazy(() => import('./pages/WorkCaseStudy'));
const About = lazy(() => import('./pages/About'));
const Capabilities = lazy(() => import('./pages/Capabilities'));
const Contact = lazy(() => import('./pages/Contact'));
const Experiments = lazy(() => import('./pages/Experiments'));
const ShoveBetCaseStudy = lazy(() => import('./pages/ShoveBetCaseStudy'));
const CaseStudyDetail = lazy(() => import('./pages/CaseStudyDetail'));
const ExperimentDetail = lazy(() => import('./pages/ExperimentDetail'));

function RouteLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg-primary">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-line border-t-signal" />
    </div>
  );
}

// Page transition: an ink panel sweeps off the new page as it arrives.
// Opacity and a separate fixed panel only: no transform on the page wrapper,
// so fixed navbars and sticky sections inside pages keep working.
function PageTransition() {
  const { pathname } = useLocation();
  // Skip the very first page: the intro (or nothing) covers that load.
  const [nav, setNav] = useState({ path: pathname, count: 0 });
  if (nav.path !== pathname) setNav({ path: pathname, count: nav.count + 1 });

  if (nav.count === 0) return null;

  return (
    <motion.div
      key={pathname}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[150] origin-top bg-[#060607]"
      initial={{ scaleY: 1 }}
      animate={{ scaleY: 0 }}
      transition={{ duration: 0.75, ease: EASE_IN_OUT, delay: 0.05 }}
    />
  );
}

// The six main pages, reached from the navigation links.
const MAIN_PATHS = ['/', '/work', '/about', '/capabilities', '/contact', '/labs'];

// Conditional rendering for the main pages: a navigation link changes the
// path, and exactly one of these conditions is true, so one page renders.
// Keeping the page in the URL means back/forward, refresh and shared links
// all still land on the right page.
function MainPage({ path }) {
  return (
    <>
      {path === '/' && <Home />}
      {path === '/work' && <Work />}
      {path === '/about' && <About />}
      {path === '/capabilities' && <Capabilities />}
      {path === '/contact' && <Contact />}
      {path === '/labs' && <Experiments />}
    </>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  // "/work/" and "/work" are the same page.
  const path = location.pathname.replace(/\/+$/, '') || '/';
  const isMainPage = MAIN_PATHS.includes(path);

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
    >
      {isMainPage ? <MainPage path={path} /> : <DetailRoutes location={location} />}
    </motion.div>
  );
}

// Project detail pages read their slug from the URL, so they stay on the router.
function DetailRoutes({ location }) {
  return (
    <Routes location={location}>
      <Route path="/work/:slug" element={<WorkCaseStudy />} />

      {/* Previous AI routes now live under /work/:slug */}
      <Route path="/case-study/applyflow" element={<Navigate to="/work/applyflow" replace />} />
      <Route path="/ai-playground/adsight" element={<Navigate to="/work/adsight" replace />} />
      <Route path="/ai-playground/applyflow" element={<Navigate to="/work/applyflow" replace />} />
      <Route path="/ai-playground/nuvotrain" element={<Navigate to="/work/nuvotrain" replace />} />

      <Route path="/case-study/shove-bet" element={<ShoveBetCaseStudy />} />
      <Route path="/case-study/:slug" element={<CaseStudyDetail />} />
      <Route path="/ai-playground/:slug" element={<ExperimentDetail />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <IntroProvider>
        <ContactModalProvider>
          <Router>
            <ScrollToTop />
            <ContactModal />
            <PageTransition />
            <CursorLabel />
            <div className="studio-grain" aria-hidden="true" />

            <Suspense fallback={<RouteLoader />}>
              <AnimatedRoutes />
            </Suspense>
          </Router>
        </ContactModalProvider>
      </IntroProvider>
    </MotionConfig>
  );
}

export default App;
