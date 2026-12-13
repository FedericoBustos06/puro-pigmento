import { useEffect, useRef } from 'react'
import { ButtonLink } from '../ui/ButtonLink.jsx'
import { ROUTES } from '../../constants/routes.js'
import picture from '../../assets/img/about/picture.webp'
import styles from './AboutSection.module.css'

const KEYWORDS = ['Creatividad', 'Inspiración', 'Expresión', 'Estética']

// A word starts filling when its center reaches 80% of the screen height
// (from the top) and is fully painted after rising another 25%, at 55%.
const PAINT_START = 0.8
const PAINT_RANGE = 0.25

// Home page: short introduction to Carolina, with a link to the About page
export function AboutSection() {
  const keywordsRef = useRef(null)

  // Paint each keyword (0 = only the outline, 1 = filled) from its position on
  // the screen: scrolling down paints them one by one, scrolling up empties them.
  useEffect(() => {
    const words = [...keywordsRef.current.children]
    let frame = 0

    function paintWords() {
      frame = 0
      const viewportHeight = window.innerHeight

      for (const word of words) {
        const { top, height } = word.getBoundingClientRect()
        const center = top + height / 2
        const progress = (viewportHeight * PAINT_START - center) / (viewportHeight * PAINT_RANGE)
        word.style.setProperty('--paint', Math.min(Math.max(progress, 0), 1).toFixed(3))
      }
    }

    // At most one update per frame, however many scroll events arrive
    function requestPaint() {
      if (!frame) frame = requestAnimationFrame(paintWords)
    }

    paintWords()
    window.addEventListener('scroll', requestPaint, { passive: true })
    window.addEventListener('resize', requestPaint)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestPaint)
      window.removeEventListener('resize', requestPaint)
    }
  }, [])

  return (
    <section className={styles.about} aria-labelledby="about-title">
      <div className={styles.inner}>
        <figure className={styles.photo}>
          <img
            src={picture}
            alt="Carolina Bustos, maquilladora y peinadora, con un maquillaje en tonos rosados"
            width="607"
            height="695"
            loading="lazy"
            decoding="async"
          />
        </figure>

        <div className={styles.text}>
          <h2 id="about-title" className={styles.title}>
            <span className={styles.kicker}>Sobre mí</span>
            <span className={styles.titleMain}>¡Soy Carolina!</span>
          </h2>

          <ul ref={keywordsRef} className={styles.keywords}>
            {KEYWORDS.map((word) => (
              <li key={word}>{word}</li>
            ))}
          </ul>

          <ButtonLink to={ROUTES.ABOUT} className={styles.cta}>
            Conoceme
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
