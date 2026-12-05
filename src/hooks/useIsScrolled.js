import { useEffect, useState } from 'react'

// true once the page has been scrolled more than `threshold` pixels
export function useIsScrolled(threshold = 0) {
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > threshold)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > threshold)

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [threshold])

  return isScrolled
}
