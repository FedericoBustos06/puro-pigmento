import { Children, useRef, useState } from 'react'
import styles from './Carousel.module.css'

// How far a finger (or mouse) has to drag sideways to count as a swipe, in px
const SWIPE_THRESHOLD = 40

/*
 * Looping carousel: the current item in the middle and its neighbors right beside it,
 * smaller and dimmed. Past the last item comes the first one again (and the other way
 * round), so the arrows never run out. Move with the arrows, a dot per item, a swipe,
 * or a tap on a side preview. All items share one grid cell and CSS moves them into
 * place from their offset to the current one (--offset: -1 left, 0 middle, 1 right).
 * The parent sets the item width with --carousel-item-width.
 * By default it keeps its own position; pass index and onIndexChange to control it from
 * the parent (e.g. to keep it in step with something else showing the same items).
 * dotIcons (optional): one single-color SVG URL per item, drawn instead of its dot.
 */
export function Carousel({ label, className = '', index, onIndexChange, dotIcons, children }) {
  const items = Children.toArray(children)
  const count = items.length
  const [ownIndex, setOwnIndex] = useState(0)
  const isControlled = index !== undefined
  const currentIndex = isControlled ? index : ownIndex
  const swipeStartRef = useRef(null)
  const hasSwipedRef = useRef(false)

  // Wrap around: one before the first is the last, one after the last is the first
  function goTo(target) {
    const wrapped = ((target % count) + count) % count
    if (isControlled) onIndexChange(wrapped)
    else setOwnIndex(wrapped)
  }

  // Shortest way around the loop from the current item: -1, 0, 1 (further ones are hidden)
  function getOffset(itemIndex) {
    let offset = itemIndex - currentIndex
    if (offset > count / 2) offset -= count
    if (offset < -count / 2) offset += count
    return offset
  }

  function handlePointerDown(event) {
    swipeStartRef.current = event.clientX
    hasSwipedRef.current = false
  }

  function handlePointerUp(event) {
    if (swipeStartRef.current === null) return
    const distance = event.clientX - swipeStartRef.current
    swipeStartRef.current = null
    if (Math.abs(distance) < SWIPE_THRESHOLD) return
    hasSwipedRef.current = true
    goTo(currentIndex + (distance < 0 ? 1 : -1))
  }

  // A swipe ends with a click: don't let it also play a video or pick a side item
  function handleClickCapture(event) {
    if (!hasSwipedRef.current) return
    hasSwipedRef.current = false
    event.stopPropagation()
  }

  return (
    <div className={`${styles.carousel} ${className}`}>
      <div className={styles.frame}>
        <ul
          className={styles.stage}
          aria-label={label}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => (swipeStartRef.current = null)}
          onClickCapture={handleClickCapture}
        >
          {items.map((child, index) => {
            const offset = getOffset(index)
            const isCurrent = offset === 0
            return (
              <li
                key={child.key ?? index}
                className={`${styles.item} ${isCurrent ? styles.isCurrent : ''}`}
                style={{ '--offset': Math.max(-2, Math.min(2, offset)) }}
                aria-label={`${index + 1} de ${count}`}
                aria-hidden={Math.abs(offset) > 1 || undefined}
                onClick={isCurrent ? undefined : () => goTo(index)}
              >
                {child}
              </li>
            )
          })}
        </ul>

        <button
          type="button"
          className={`${styles.arrow} ${styles.previous}`}
          onClick={() => goTo(currentIndex - 1)}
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
            className={`${styles.dot} ${dotIcons ? styles.iconDot : ''}`}
            // Quoted: Vite inlines small SVGs as data: URLs
            style={dotIcons ? { '--mask-image': `url("${dotIcons[index]}")` } : undefined}
            onClick={() => goTo(index)}
            aria-label={`Ir al ${index + 1} de ${count}`}
            aria-current={index === currentIndex ? 'true' : undefined}
          />
        ))}
      </div>
    </div>
  )
}
