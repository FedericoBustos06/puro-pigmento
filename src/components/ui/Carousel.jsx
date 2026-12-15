import { Children, useCallback, useEffect, useId, useRef, useState } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import styles from './Carousel.module.css'

/*
 * Horizontal carousel: a row you can swipe (CSS scroll snap) plus previous/next arrows
 * that move it one item at a time. Each child becomes one item; how wide the items are
 * is up to the parent, through the `--carousel-item-width` CSS variable.
 * Arrows are disabled at the start and the end of the row.
 */
export function Carousel({ label, className = '', children }) {
  const listId = useId()
  const listRef = useRef(null)
  const [canGoBack, setCanGoBack] = useState(false)
  const [canGoForward, setCanGoForward] = useState(false)
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  // Which arrows make sense right now (1px of margin for rounding)
  const updateArrows = useCallback(() => {
    const list = listRef.current
    setCanGoBack(list.scrollLeft > 1)
    setCanGoForward(list.scrollLeft + list.clientWidth < list.scrollWidth - 1)
  }, [])

  // Recheck when the row changes size (screen width, fonts loading)
  useEffect(() => {
    const observer = new ResizeObserver(updateArrows)
    observer.observe(listRef.current)
    return () => observer.disconnect()
  }, [updateArrows])

  // One step = one item plus the gap between items
  function scrollByItem(direction) {
    const list = listRef.current
    const item = list.firstElementChild
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0
    list.scrollBy({
      left: direction * (item.offsetWidth + gap),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <div className={`${styles.carousel} ${className}`}>
      <ul id={listId} ref={listRef} className={styles.list} aria-label={label} onScroll={updateArrows}>
        {Children.map(children, (child) => (
          <li className={styles.item}>{child}</li>
        ))}
      </ul>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.arrow}
          onClick={() => scrollByItem(-1)}
          disabled={!canGoBack}
          aria-controls={listId}
          aria-label="Anterior"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          type="button"
          className={styles.arrow}
          onClick={() => scrollByItem(1)}
          disabled={!canGoForward}
          aria-controls={listId}
          aria-label="Siguiente"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  )
}
