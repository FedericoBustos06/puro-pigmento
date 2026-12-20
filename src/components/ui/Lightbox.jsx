import { useEffect, useRef } from 'react'
import styles from './Lightbox.module.css'

// How far a finger has to drag sideways over the photo to change to the next one, in px
const SWIPE_THRESHOLD = 40

const formatNumber = (number) => String(number).padStart(2, '0')

/*
 * Photo viewer in a modal <dialog>: the photo as big as it can be without losing
 * quality, the category title and a counter on top, and a strip of thumbnails at the
 * bottom to jump to any photo. Behind it, the same photo blown up and blurred tints the
 * screen with its colors, so the space around a small photo doesn't feel empty.
 * Arrows, the keyboard arrows and a finger swipe change photo; past the last one it goes
 * back to the first. It opens when mounted and calls onClose when closed (button, Escape
 * or a click outside the photo). showModal() gives us the backdrop, focus trapping and
 * Escape, and when it closes the browser puts the focus back on the photo that opened it.
 * photos: [{ src, alt }]. index: the photo shown. onIndexChange(newIndex) moves it.
 */
export function Lightbox({ photos, index, onIndexChange, onClose, title }) {
  const dialogRef = useRef(null)
  const thumbsRef = useRef(null)
  const swipeStartRef = useRef(null)
  const hasSwipedRef = useRef(false)
  const total = photos.length
  const photo = photos[index]

  const showPrevious = () => onIndexChange((index - 1 + total) % total)
  const showNext = () => onIndexChange((index + 1) % total)

  // Open as a modal. No cleanup: closing here would fire onClose (StrictMode runs effects
  // twice in development), and unmounting removes the dialog anyway.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
  }, [])

  // Start downloading the next photo, so the arrow shows it right away
  useEffect(() => {
    const next = new Image()
    next.src = photos[(index + 1) % total].src
  }, [photos, index, total])

  // Keep the current thumbnail visible in the strip (centered when there's room).
  // scrollTo on the strip only: scrollIntoView could also scroll the page behind.
  useEffect(() => {
    const strip = thumbsRef.current
    const current = strip.querySelector('[aria-current="true"]')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    strip.scrollTo({
      left: current.offsetLeft - (strip.clientWidth - current.offsetWidth) / 2,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }, [index])

  function handleKeyDown(event) {
    if (event.key === 'ArrowLeft') showPrevious()
    if (event.key === 'ArrowRight') showNext()
  }

  // A click outside the photo and the buttons lands on the <dialog> or the stage.
  // The tap that ends a swipe also fires a click: that one must not close the viewer.
  function handleClick(event) {
    if (hasSwipedRef.current) {
      hasSwipedRef.current = false
      return
    }
    if (event.target === event.currentTarget || event.target.dataset.closeOnClick) {
      dialogRef.current.close()
    }
  }

  // Swipe with a finger: left goes to the next photo, right to the previous one
  function handlePointerDown(event) {
    hasSwipedRef.current = false
    swipeStartRef.current = event.pointerType === 'mouse' ? null : event.clientX
  }

  function handlePointerUp(event) {
    if (swipeStartRef.current === null) return
    const distance = event.clientX - swipeStartRef.current
    swipeStartRef.current = null
    if (Math.abs(distance) < SWIPE_THRESHOLD) return
    hasSwipedRef.current = true
    if (distance < 0) showNext()
    else showPrevious()
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.lightbox}
      aria-label={`Galería de ${title}`}
      onClose={onClose}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      {/* Ambient light: the same photo, blurred, behind everything (decorative) */}
      <img key={`ambient-${photo.src}`} className={styles.ambient} src={photo.src} alt="" aria-hidden="true" />

      <div className={styles.topBar}>
        <p className={styles.title}>
          <span className={styles.kicker}>portfolio</span>
          <span className={styles.name}>{title}</span>
        </p>
        <div className={styles.topActions}>
          {/* aria-live: screen readers announce the new number when the photo changes */}
          <p className={styles.counter} aria-live="polite">
            <span className={styles.current}>{formatNumber(index + 1)}</span> / {formatNumber(total)}
          </p>
          <button type="button" className={styles.iconButton} onClick={() => dialogRef.current.close()} aria-label="Cerrar">
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      <div
        className={styles.stage}
        data-close-on-click="true"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        {/* key: a new <img> for each photo, so the fade-in plays again and the old one never flashes */}
        {/* draggable={false}: dragging it with the mouse would lift a ghost copy of the photo */}
        <img key={photo.src} className={styles.photo} src={photo.src} alt={photo.alt} draggable={false} />
      </div>

      {/* Thumbnails: jump to any photo. The current one is marked with aria-current */}
      <ul ref={thumbsRef} className={styles.thumbs} role="list">
        {photos.map((item, itemIndex) => (
          <li key={item.src}>
            <button
              type="button"
              className={styles.thumb}
              onClick={() => onIndexChange(itemIndex)}
              aria-current={itemIndex === index}
              aria-label={`Ver foto ${itemIndex + 1}`}
            >
              <img className={styles.thumbImage} src={item.src} alt="" loading="lazy" draggable={false} />
            </button>
          </li>
        ))}
      </ul>

      <button type="button" className={`${styles.arrow} ${styles.previous}`} onClick={showPrevious} aria-label="Foto anterior">
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button type="button" className={`${styles.arrow} ${styles.next}`} onClick={showNext} aria-label="Foto siguiente">
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </dialog>
  )
}
