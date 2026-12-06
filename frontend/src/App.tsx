import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'
import ErrorBoundary from './components/ErrorBoundary'
import Footer from './components/Footer'
import MobileActionBar from './components/MobileActionBar'
import Navbar from './components/Navbar'
import ScrollManager from './components/ScrollManager'
import SeoManager from './components/SeoManager'
import { useLang } from './lang-context'
import HomePage from './pages/HomePage'
import NotFound from './pages/NotFound'

// The admission flow is its own chunk, so the home page doesn't download it.
const AdmissionPage = lazy(() => import('./admission/AdmissionPage'))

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
            <Route
              path="/admission"
              element={
                <Suspense fallback={<div className="min-h-[calc(100svh-4.5rem)]" />}>
                  <AdmissionPage />
                </Suspense>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </ErrorBoundary>
      <Footer />
      {pathname === '/' && <MobileActionBar />}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}
