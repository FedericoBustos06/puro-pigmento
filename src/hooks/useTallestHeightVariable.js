import { useEffect } from 'react'

/*
 * Sets a CSS variable on the container (e.g. `--open-content-height`) to the height of
 * its tallest child matching `selector`, so the shorter ones can reserve the same space
 * with `min-height`. Updates whenever one of them resizes (screen width, fonts loading).
 * Measure elements whose height doesn't depend on that min-height, or it never shrinks.
 */
export function useTallestHeightVariable(ref, selector, variableName) {
  useEffect(() => {
    const container = ref.current
    const elements = [...container.querySelectorAll(selector)]

    const observer = new ResizeObserver(() => {
      const tallest = Math.max(...elements.map((element) => element.offsetHeight))
      container.style.setProperty(variableName, `${tallest}px`)
    })
    elements.forEach((element) => observer.observe(element))

    return () => {
      observer.disconnect()
      container.style.removeProperty(variableName)
    }
  }, [ref, selector, variableName])
}
