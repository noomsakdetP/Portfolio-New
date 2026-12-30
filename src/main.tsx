import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './index.css'
import LangProvider from './i18n/LangProvider.tsx'
import App from './App.tsx'
import Projects from './pages/Projects.tsx'
import PageTransitionProvider from './transition/PageTransitionProvider.tsx'
import { lazyTracked } from './transition/pageTransition'

// Case studies (template, exhibits) load only on /projects/:id;
// lazyTracked lets the page curtain wait for the chunk (max 0.8s) before it opens.
const CaseStudyRoute = lazyTracked(() => import('./pages/CaseStudy.tsx'))
const NotFound = lazyTracked(() => import('./pages/NotFound.tsx'))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LangProvider>
    <BrowserRouter>
      <PageTransitionProvider>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/projects" element={<Projects />} />
        {/* Student Activity is "Under restoration" on /projects until its new case study is built */}
        <Route path="/projects/student-activity" element={<Navigate to="/projects" replace />} />
        <Route path="/projects/:projectId" element={<Suspense fallback={null}><CaseStudyRoute /></Suspense>} />
        <Route path="*" element={<Suspense fallback={null}><NotFound /></Suspense>} />
      </Routes>
      </PageTransitionProvider>
    </BrowserRouter>
    </LangProvider>
  </StrictMode>,
)
