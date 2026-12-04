import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { useScrollToTop } from '../../hooks/useScrollToTop.js'
import styles from './RootLayout.module.css'

// Shared frame for every page. Header and Footer will be added here.
export function RootLayout() {
  useScrollToTop()

  return (
    <main id="main-content" className={styles.main}>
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
  )
}
