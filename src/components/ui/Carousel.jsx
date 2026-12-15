import { Children, useCallback, useEffect, useId, useRef, useState } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import styles from './Carousel.module.css'

/*
 * Carousel with the current item centered and the next/previous ones peeking at the
 * sides, smaller and dimmed (a tap on one goes to it). Swipe (CSS scroll snap), use the
 * arrows on top or a dot per item. The parent sets the item width with
 * --carousel-item-width (default: the full width, no peeking).
 */
export function Carousel({ label, className = '', children }) {
  const listId = useId()
  const listRef = useRef(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const items = Children.toArray(children)
  const lastIndex = items.length - 1

  // Distance between the starts of two items: one item plus the gap
  const getStep = useCallback(() => {
    const list = listRef.current
    return list.firstElementChild.offsetWidth + parseFloat(getComputedStyle(list).columnGap)
  }, [])

  // The side padding centers item 0 at scrollLeft 0, so the centered one is scrollLeft / step
  const updateIndex = useCallback(() => {
    setCurrentIndex(Math.round(listRef.current.scrollLeft / getStep()))
  }, [getStep])

  // Keep the index right if the row changes size (screen width, fonts loading)
  useEffect(() => {
    const observer = new ResizeObserver(updateIndex)
    observer.observe(listRef.current)
    return () => observer.disconnect()
  }, [updateIndex])

  function goTo(index) {
    listRef.current.scrollTo({
      left: index * getStep(),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <div className={`${styles.carousel} ${className}`}>
      <div className={styles.frame}>
        <ul id={listId} ref={listRef} className={styles.list} aria-label={label} onScroll={updateIndex}>
          {items.map((child, index) => (
            <li
              key={child.key ?? index}
              className={`${styles.item} ${index === currentIndex ? styles.isCurrent : ''}`}
              aria-label={`${index + 1} de ${items.length}`}
              onClick={index === currentIndex ? undefined : () => goTo(index)}
            >
              {child}
            </li>
          ))}
        </ul>

        <button
          type="button"
          className={`${styles.arrow} ${styles.previous}`}
          onClick={() => goTo(currentIndex - 1)}
          disabled={currentIndex === 0}
          aria-controls={listId}
          aria-label="Anterior"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          type="button"
          className={`${styles.arrow} ${styles.next}`}
          onClick={() => goTo(currentIndex + 1)}
          disabled={currentIndex === lastIndex}
          aria-controls={listId}
          aria-label="Siguiente"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <div className={styles.dots}>
        {items.map((child, index) => (
          <button
            key={child.key ?? index}
            type="button"
            className={styles.dot}
            onClick={() => goTo(index)}
            aria-controls={listId}
            aria-label={`Ir al ${index + 1} de ${items.length}`}
            aria-current={index === currentIndex ? 'true' : undefined}
          />
        ))}
      </div>
    </div>
  )
}
