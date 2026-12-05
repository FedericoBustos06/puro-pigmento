import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { useScrollToTop } from '../../hooks/useScrollToTop.js'
import { Header } from './Header.jsx'
import styles from './RootLayout.module.css'

// Shared frame for every page. The Footer will be added here.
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
    </>
  )
}
