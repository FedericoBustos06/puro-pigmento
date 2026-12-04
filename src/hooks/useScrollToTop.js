import { useEffect } from 'react'
import { useLocation } from 'react-router'

// Single-page apps keep the scroll position between pages.
// This sends the user back to the top every time the URL path changes.
export function useScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
}
