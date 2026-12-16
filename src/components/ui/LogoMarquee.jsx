import { useState } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import styles from './LogoMarquee.module.css'

/*
 * A strip of logos that scrolls sideways forever.
 * The list is rendered twice, one after the other: when the first copy has moved
 * out completely, the second one is exactly where the first started, so the
 * animation restarts without a jump. The copy is hidden from screen readers.
 *
 * Moving content needs a way to stop it (WCAG 2.2.2), so there's a pause/play button.
 * People who prefer less motion get a still, centered list instead (no copy, no button).
 *
 * `logos`: [{ name, src }]. Each `name` is read as the image's alt text.
 */
export function LogoMarquee({ logos, label }) {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [isPaused, setIsPaused] = useState(false)

  const renderList = (isCopy) => (
    <ul className={styles.list} aria-hidden={isCopy || undefined} aria-label={isCopy ? undefined : label}>
      {logos.map(({ name, src }) => (
        <li key={name} className={styles.item}>
          <img src={src} alt={isCopy ? '' : name} loading="lazy" className={styles.logo} />
        </li>
      ))}
    </ul>
  )

  if (prefersReducedMotion) {
    return <div className={`${styles.marquee} ${styles.isStatic}`}>{renderList(false)}</div>
  }

  return (
    <div className={`${styles.marquee} ${isPaused ? styles.isPaused : ''}`}>
      <div className={styles.track}>
        {renderList(false)}
        {renderList(true)}
      </div>
      <button
        type="button"
        className={styles.toggle}
        onClick={() => setIsPaused((paused) => !paused)}
        aria-label={`${isPaused ? 'Reanudar' : 'Pausar'} desplazamiento de ${label.toLowerCase()}`}
      >
        {isPaused ? (
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
            <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
          </svg>
        )}
      </button>
    </div>
  )
}
