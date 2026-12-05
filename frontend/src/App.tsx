import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ScrollManager from './components/ScrollManager'
import HomePage from './pages/HomePage'

// The admission flow is its own chunk, so the home page doesn't download it.
const AdmissionPage = lazy(() => import('./admission/AdmissionPage'))

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Navbar />
      <main>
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
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
