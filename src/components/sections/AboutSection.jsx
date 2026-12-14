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

// Brush stroke behind the keywords: it zigzags under each word in turn
// (left to right, then back), in a 100×100 box stretched over the list.
const STROKE_PATH =
  'M 2 20 C 30 26, 70 14, 98 20 C 104 21, 104 33, 96 36 ' +
  'C 70 46, 30 40, 4 46 C -2 48, -2 60, 6 62 ' +
  'C 30 72, 70 64, 96 70 C 102 72, 102 84, 94 86 ' +
  'C 70 96, 30 90, 4 95'

// Home page: short introduction to Carolina, with a link to the About page
export function AboutSection() {
  const keywordsRef = useRef(null)
  const strokeBoxRef = useRef(null)

  // Paint each keyword (0 = only the outline, 1 = filled) from its position on
  // the screen: scrolling down paints them one by one, scrolling up empties them.
  // The brush stroke behind them is drawn by the average of the four, so it
  // reaches each word while that word is being painted.
  useEffect(() => {
    const words = [...keywordsRef.current.children]
    const strokeBox = strokeBoxRef.current
    let frame = 0

    function paintWords() {
      frame = 0
      const viewportHeight = window.innerHeight
      let total = 0

      for (const word of words) {
        const { top, height } = word.getBoundingClientRect()
        const center = top + height / 2
        const progress = (viewportHeight * PAINT_START - center) / (viewportHeight * PAINT_RANGE)
        const paint = Math.min(Math.max(progress, 0), 1)
        word.style.setProperty('--paint', paint.toFixed(3))
        total += paint
      }

      strokeBox.style.setProperty('--draw', (total / words.length).toFixed(3))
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
            ¡Soy Carolina!
          </h2>

          <div ref={strokeBoxRef} className={styles.keywordsBox}>
            <svg
              className={styles.stroke}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <path d={STROKE_PATH} pathLength="1" />
            </svg>

            <ul ref={keywordsRef} className={styles.keywords}>
              {KEYWORDS.map((word) => (
                <li key={word}>{word}</li>
              ))}
            </ul>
          </div>

          <ButtonLink to={ROUTES.ABOUT} className={styles.cta}>
            Conoceme
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
