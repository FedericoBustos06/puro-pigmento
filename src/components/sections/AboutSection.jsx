import { useEffect, useRef } from 'react'
import { ButtonLink } from '../ui/ButtonLink.jsx'
import { ROUTES } from '../../constants/routes.js'
import picture from '../../assets/img/about/picture.webp'
import styles from './AboutSection.module.css'

const KEYWORDS = ['Creatividad', 'Inspiración', 'Expresión', 'Estética']

// The whole sequence (four words and the stroke) plays while the center of the
// list rises from 90% of the screen height (from the top) to 45%.
const PAINT_START = 0.9
const PAINT_RANGE = 0.45

// Brush stroke behind the keywords: it zigzags under each word in turn
// (left to right, then back), in a 100×100 box stretched over the list.
const STROKE_PATH =
  'M 2 20 C 30 26, 70 14, 98 20 C 104 21, 104 33, 96 36 ' +
  'C 70 46, 30 40, 4 46 C -2 48, -2 60, 6 62 ' +
  'C 30 72, 70 64, 96 70 C 102 72, 102 84, 94 86 ' +
  'C 70 96, 30 90, 4 95'

// Sparkles on the stroke: x and y in % of the box (the same units as the path),
// `at` = how much of the stroke must be drawn before each one appears.
const SPARKLES = [
  { x: 97, y: 20, at: 0.21, size: 'large' },
  { x: 103, y: 30, at: 0.25, size: 'small' },
  { x: 3, y: 46, at: 0.47, size: 'medium' },
  { x: -3, y: 55, at: 0.5, size: 'large' },
  { x: 95, y: 70, at: 0.72, size: 'medium' },
  { x: 102, y: 80, at: 0.76, size: 'small' },
  { x: 4, y: 95, at: 0.97, size: 'large' },
]

// Four-point star, drawn in a 24×24 box
const SPARKLE_PATH = 'M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z'

function clamp01(value) {
  return Math.min(Math.max(value, 0), 1)
}

// Home page: short introduction to Carolina, with a link to the About page
export function AboutSection() {
  const keywordsRef = useRef(null)
  const strokeBoxRef = useRef(null)

  // One progress value (0 to 1) from the list's position on the screen drives
  // everything. It is split into one step per word: during its step a word
  // fills up (--paint 0 to 1) while the previous one empties. The last word
  // stays painted. The stroke (--draw) follows the same progress, so it passes
  // under each word while that word is being painted.
  useEffect(() => {
    const list = keywordsRef.current
    const words = [...list.children]
    const strokeBox = strokeBoxRef.current
    let frame = 0

    function paintWords() {
      frame = 0
      const viewportHeight = window.innerHeight
      const { top, height } = list.getBoundingClientRect()
      const center = top + height / 2
      const progress = clamp01((viewportHeight * PAINT_START - center) / (viewportHeight * PAINT_RANGE))
      const step = progress * words.length

      words.forEach((word, index) => {
        const fill = clamp01(step - index)
        const isLast = index === words.length - 1
        const empty = isLast ? 0 : clamp01(step - index - 1)
        word.style.setProperty('--paint', (fill - empty).toFixed(3))
      })

      strokeBox.style.setProperty('--draw', progress.toFixed(3))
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
            {/* Decoration only: hidden from screen readers */}
            <div className={styles.decoration} aria-hidden="true">
              <svg
                className={styles.stroke}
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                focusable="false"
              >
                <path d={STROKE_PATH} pathLength="1" />
              </svg>

              {SPARKLES.map(({ x, y, at, size }) => (
                <svg
                  key={`${x}-${y}`}
                  className={`${styles.sparkle} ${styles[size]}`}
                  style={{ '--x': `${x}%`, '--y': `${y}%`, '--at': at }}
                  viewBox="0 0 24 24"
                  focusable="false"
                >
                  <path d={SPARKLE_PATH} />
                </svg>
              ))}
            </div>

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
