import { Routes, Route, Navigate } from 'react-router-dom'
import { lazy, Suspense } from 'react'

const Design1 = lazy(() => import('./pages/Design1/Design1'))
const Design2 = lazy(() => import('./pages/Design2/Design2'))
const Design3 = lazy(() => import('./pages/Design3/Design3'))
const Design4 = lazy(() => import('./pages/Design4/Design4'))
const Design5 = lazy(() => import('./pages/Design5/Design5'))

function App() {
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
      <Routes>
        <Route path="/1" element={<Design1 />} />
        <Route path="/2" element={<Design2 />} />
        <Route path="/3" element={<Design3 />} />
        <Route path="/4" element={<Design4 />} />
        <Route path="/5" element={<Design5 />} />
        <Route path="*" element={<Navigate to="/1" replace />} />
      </Routes>
    </Suspense>
  )
}

export default App
