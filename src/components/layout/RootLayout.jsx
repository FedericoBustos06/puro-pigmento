import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { useScrollToTop } from '../../hooks/useScrollToTop.js'
import { Footer } from './Footer.jsx'
import { Header } from './Header.jsx'
import styles from './RootLayout.module.css'

// Shared frame for every page: header, page content and footer
export function RootLayout() {
  useScrollToTop()

  return (
    <>
      <Header />
      {/* tabIndex={-1} lets the "Saltar al contenido" link move focus here */}
      <main id="main-content" className={styles.main} tabIndex={-1}>
        <Suspense
          fallback={
            <p className={styles.loader} role="status">
              Cargando…
            </p>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
