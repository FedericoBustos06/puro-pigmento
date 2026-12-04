import { lazy } from 'react'
import { Routes, Route } from 'react-router'
import { RootLayout } from './components/layout/RootLayout.jsx'
import { ROUTES } from './constants/routes.js'

// Each page is loaded only when the user visits it (code splitting)
const HomePage = lazy(() => import('./pages/HomePage.jsx'))
const ServicesPage = lazy(() => import('./pages/ServicesPage.jsx'))
const ClassesPage = lazy(() => import('./pages/ClassesPage.jsx'))
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'))
const PortfolioPage = lazy(() => import('./pages/PortfolioPage.jsx'))
const PortfolioCategoryPage = lazy(() => import('./pages/PortfolioCategoryPage.jsx'))
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'))

function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.SERVICES} element={<ServicesPage />} />
        <Route path={ROUTES.CLASSES} element={<ClassesPage />} />
        <Route path={ROUTES.ABOUT} element={<AboutPage />} />
        <Route path={ROUTES.PORTFOLIO} element={<PortfolioPage />} />
        <Route path={ROUTES.PORTFOLIO_CATEGORY} element={<PortfolioCategoryPage />} />
        <Route path={ROUTES.CONTACT} element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
