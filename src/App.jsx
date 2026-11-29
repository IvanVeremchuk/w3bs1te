import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import CareerHome from './pages/CareerHome'
import WindowsSite from './pages/WindowsSite'
import CaseStudy from './pages/CaseStudy'
import Insurance from './pages/Insurance'

const PortfolioPage = lazy(() => import('./pages/PortfolioPage'))

function PortfolioFallback() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center">
      <p className="text-gray-400">Loading 3D portfolio…</p>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<CareerHome />} />
      <Route path="/windows" element={<WindowsSite />} />
      <Route path="/case-study" element={<CaseStudy />} />
      <Route path="/insurance" element={<Insurance />} />
      <Route
        path="/3d-work"
        element={
          <Suspense fallback={<PortfolioFallback />}>
            <PortfolioPage />
          </Suspense>
        }
      />
    </Routes>
  )
}

export default App
