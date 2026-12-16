import { useEffect } from 'react'

/*
 * Keeps a global CSS variable (e.g. `--footer-height`) equal to the element's height,
 * so any stylesheet can use it in `calc()`. Updates when the element resizes
 * (screen width changes, fonts load) and removes the variable on unmount.
 */
export function useHeightVariable(ref, variableName) {
  useEffect(() => {
    const element = ref.current
    const root = document.documentElement

    const observer = new ResizeObserver(([entry]) => {
      const height = entry.borderBoxSize[0].blockSize
      root.style.setProperty(variableName, `${height}px`)
    })
    observer.observe(element)

    return () => {
      observer.disconnect()
      root.style.removeProperty(variableName)
    }
  }, [ref, variableName])
}
