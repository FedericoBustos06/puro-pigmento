import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import styles from './LogoMarquee.module.css'

/*
 * A strip of logos that scrolls sideways forever, for white backgrounds.
 * The list is rendered twice, one after the other: when the first copy has moved
 * out completely, the second one is exactly where the first started, so the
 * animation restarts without a jump. The copy is hidden from screen readers.
 * People who prefer less motion get a still, centered list instead (no copy).
 *
 * `logos`: [{ name, src }]. Each `name` is read as the image's alt text.
 */
export function LogoMarquee({ logos, label }) {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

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
    <div className={styles.marquee}>
      {renderList(false)}
      {renderList(true)}
    </div>
  )
}
