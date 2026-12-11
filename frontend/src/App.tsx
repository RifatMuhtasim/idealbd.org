import { lazy, Suspense, type ReactNode } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'
import { CLASS_IDS } from '../shared/classes'
import ErrorBoundary from './components/ErrorBoundary'
import Footer from './components/Footer'
import MobileActionBar from './components/MobileActionBar'
import Navbar from './components/Navbar'
import ScrollManager from './components/ScrollManager'
import SeoManager from './components/SeoManager'
import { useLang } from './lang-context'
import AboutPage from './pages/AboutPage'
import ClassesPage from './pages/ClassesPage'
import ClassPage from './pages/ClassPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import NotFound from './pages/NotFound'

// The admission flow is its own chunk, so the home page doesn't download it.
const AdmissionPage = lazy(() => import('./admission/AdmissionPage'))
// Future Thinkers: a web page inside the site, and its full-screen presentation (each its own chunk).
const FutureThinkersPage = lazy(() => import('./future_thinkers/FutureThinkersPage'))
const PresentationPage = lazy(() => import('./future_thinkers/PresentationPage'))
// Applications management portal (own chunk, password-protected).
const ApplicationsLayout = lazy(() => import('./applications/ApplicationsLayout'))

function SkipLink() {
  const { t } = useLang()
  return (
    <a
      href="#main"
      className="sr-only z-[70] rounded-xl bg-brand-700 px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      {t.common.skipToContent}
    </a>
  )
}

function Layout() {
  const { pathname } = useLocation()
  // Class pages get the phone action bar too, with their class pre-selected.
  const classId = CLASS_IDS.find((id) => pathname === `/classes/${id}`)
  return (
    <>
      <SeoManager />
      <ScrollManager />
      <SkipLink />
      <Navbar />
      {/* Keyed by path so an error on one page doesn't stick after navigating away. */}
      <ErrorBoundary key={pathname}>
        <main id="main" tabIndex={-1} className="outline-none">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/classes" element={<ClassesPage />} />
            <Route path="/classes/:classId" element={<ClassPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route
              path="/admission"
              element={
                <Suspense fallback={<div className="min-h-[calc(100svh-4.5rem)]" />}>
                  <AdmissionPage />
                </Suspense>
              }
            />
            <Route
              path="/future-thinkers"
              element={
                <Suspense fallback={<div className="min-h-[calc(100svh-4.5rem)]" />}>
                  <FutureThinkersPage />
                </Suspense>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </ErrorBoundary>
      <Footer />
      {pathname === '/' && <MobileActionBar />}
      {classId && <MobileActionBar applyTo={`/admission?class=${classId}`} />}
    </>
  )
}

/** Full-screen pages: no navbar, footer or phone action bar, but the same SEO links and error fallback. */
function FullScreenPage({ children }: { children: ReactNode }) {
  return (
    <>
      <SeoManager />
      <ErrorBoundary>
        <Suspense fallback={<div className="min-h-svh bg-brand-100" />}>{children}</Suspense>
      </ErrorBoundary>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/applications/*"
          element={
            <ErrorBoundary>
              <Suspense fallback={<div className="min-h-svh bg-brand-50" />}>
                <ApplicationsLayout />
              </Suspense>
            </ErrorBoundary>
          }
        />
        <Route
          path="/future-thinkers/presentation"
          element={
            <FullScreenPage>
              <PresentationPage />
            </FullScreenPage>
          }
        />
        <Route path="*" element={<Layout />} />
      </Routes>
    </BrowserRouter>
  )
}
