import { useEffect, useRef, useState } from 'react'
import { ButtonLink } from '../ui/ButtonLink.jsx'
import { ROUTES } from '../../constants/routes.js'
import picture from '../../assets/img/about/picture.webp'
import styles from './AboutSection.module.css'

const KEYWORDS = ['Creatividad', 'Inspiración', 'Expresión', 'Estética']

// The whole sequence plays while the center of the text block (title, words
// and button) rises from 95% of the screen height (from the top) to 50%.
const PAINT_START = 0.95
const PAINT_RANGE = 0.45

// Shape of the brush stroke, as fractions of the keyword font size
const STROKE_BASELINE = 0.78 // height of each pass inside its line (0 = top, 1 = bottom)
const STROKE_OVERSHOOT = 0.15 // how far each pass goes past the ends of its line
const STROKE_WAVE = 0.08 // up-and-down wobble of each pass
const STROKE_BULGE = 0.5 // how far the turns curve out to the side

// Four-point star, drawn in a 24×24 box
const SPARKLE_PATH = 'M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z'
const SPARKLE_SIZES = ['large', 'small', 'medium']

function clamp01(value) {
  return Math.min(Math.max(value, 0), 1)
}

function lerp(from, to, amount) {
  return from + (to - from) * amount
}

/*
 * Builds the brush stroke from where the title, the words and the button
 * really are, so it fits any screen: a pass under the title, a zigzag under
 * each word (turning at the sides) and a last curve that ends on the button.
 * Also returns:
 * - milestones: how much of the stroke is drawn (0 to 1) when each phase
 *   starts: title, one per word, then the curve to the button.
 * - sparkles: stars at the start, at each turn and at the end.
 */
function buildStroke(textBox, title, words, button, measurePath) {
  const origin = textBox.getBoundingClientRect()
  const unit = parseFloat(getComputedStyle(words[0]).fontSize)

  function place(element) {
    const rect = element.getBoundingClientRect()
    return {
      left: rect.left - origin.left,
      right: rect.right - origin.left,
      y: rect.top - origin.top + rect.height * STROKE_BASELINE,
      centerX: rect.left - origin.left + rect.width / 2,
      centerY: rect.top - origin.top + rect.height / 2,
    }
  }

  // Length of the stroke drawn so far, measured on a hidden path
  function lengthOf(pathData) {
    measurePath.setAttribute('d', pathData)
    return measurePath.getTotalLength()
  }

  const lines = [title, ...words].map(place)
  const overshoot = unit * STROKE_OVERSHOOT
  const wave = unit * STROKE_WAVE
  const bulge = unit * STROKE_BULGE
  const lengths = [0]
  const turns = []

  let pathData = ''
  let previousEnd = null
  let direction = 1 // 1 = left to right, -1 = right to left

  lines.forEach((line, index) => {
    const startX = direction === 1 ? line.left - overshoot : line.right + overshoot
    const endX = direction === 1 ? line.right + overshoot : line.left - overshoot

    if (index === 0) {
      pathData = `M ${startX} ${line.y}`
    } else {
      // Turn: curve out to the side where the previous pass ended
      const side = -direction * bulge
      const before = lengthOf(pathData)
      pathData += ` C ${previousEnd.x + side} ${previousEnd.y}, ${startX + side} ${line.y}, ${startX} ${line.y}`
      const after = lengthOf(pathData)
      turns.push({
        x: previousEnd.x + side * 0.75,
        y: (previousEnd.y + line.y) / 2,
        length: (before + after) / 2,
      })
      lengths.push(after) // a word's phase starts with its own pass
    }

    const third = (endX - startX) / 3
    pathData += ` C ${startX + third} ${line.y + wave}, ${startX + third * 2} ${line.y - wave}, ${endX} ${line.y}`
    previousEnd = { x: endX, y: line.y }
    direction = -direction
  })

  // Last curve: from the end of the last word down into the button's center
  const target = place(button)
  lengths.push(lengthOf(pathData))
  const side = -direction * bulge
  pathData += ` C ${previousEnd.x + side} ${previousEnd.y}, ${target.centerX} ${target.centerY - unit}, ${target.centerX} ${target.centerY}`
  const total = lengthOf(pathData)
  lengths.push(total)

  // Stars: where the stroke starts (under the title) and at every turn
  const points = [{ x: lines[0].left - overshoot, y: lines[0].y, length: 0 }, ...turns]

  return {
    width: origin.width,
    height: origin.height,
    pathData,
    milestones: lengths.map((length) => length / total),
    sparkles: points.map(({ x, y, length }, index) => ({
      x,
      y,
      at: length / total,
      size: SPARKLE_SIZES[index % SPARKLE_SIZES.length],
    })),
  }
}

// Home page: short introduction to Carolina, with a link to the About page
export function AboutSection() {
  const textRef = useRef(null)
  const titleRef = useRef(null)
  const keywordsRef = useRef(null)
  const measurePathRef = useRef(null)
  const milestonesRef = useRef(null)
  const [stroke, setStroke] = useState(null)

  /*
   * One progress value (0 to 1), from where the text block is on the screen,
   * drives everything. It is split into phases: the title, one per word, and
   * the end on the button. During a word's phase it fills up (--paint 0 to 1)
   * while the previous word empties; the last word stays painted. The stroke
   * (--draw) is drawn exactly up to the line being painted, using the
   * milestones measured in buildStroke.
   */
  useEffect(() => {
    const textBox = textRef.current
    const list = keywordsRef.current
    const words = [...list.children]
    let frame = 0

    function paint() {
      frame = 0
      const viewportHeight = window.innerHeight
      const { top, height } = textBox.getBoundingClientRect()
      const center = top + height / 2
      const progress = clamp01((viewportHeight * PAINT_START - center) / (viewportHeight * PAINT_RANGE))

      const milestones = milestonesRef.current
      const phases = milestones ? milestones.length - 1 : words.length + 2
      const step = progress * phases

      words.forEach((word, index) => {
        const phase = index + 1 // phase 0 is the title
        const fill = clamp01(step - phase)
        const isLast = index === words.length - 1
        const empty = isLast ? 0 : clamp01(step - phase - 1)
        word.style.setProperty('--paint', (fill - empty).toFixed(3))
      })

      let draw = progress
      if (milestones) {
        const current = Math.min(Math.floor(step), phases - 1)
        draw = lerp(milestones[current], milestones[current + 1], step - current)
      }
      textBox.style.setProperty('--draw', draw.toFixed(4))
    }

    function requestPaint() {
      if (!frame) frame = requestAnimationFrame(paint)
    }

    // Rebuild the stroke whenever the layout changes (resize, fonts loaded)
    function rebuild() {
      const next = buildStroke(
        textBox,
        titleRef.current,
        words,
        textBox.lastElementChild, // the button
        measurePathRef.current,
      )
      milestonesRef.current = next.milestones
      setStroke(next)
      requestPaint()
    }

    const resizeObserver = new ResizeObserver(rebuild)
    resizeObserver.observe(textBox)
    document.fonts?.ready.then(rebuild)

    paint()
    window.addEventListener('scroll', requestPaint, { passive: true })
    window.addEventListener('resize', requestPaint)

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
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

        <div ref={textRef} className={styles.text}>
          {/* Decoration only, behind the text: hidden from screen readers */}
          <div className={styles.decoration} aria-hidden="true">
            <svg
              className={styles.stroke}
              viewBox={stroke ? `0 0 ${stroke.width} ${stroke.height}` : undefined}
              focusable="false"
            >
              {stroke && <path className={styles.strokePath} d={stroke.pathData} pathLength="1" />}
              {/* Never shown: only used to measure lengths in buildStroke */}
              <path ref={measurePathRef} className={styles.measurePath} />
            </svg>

            {stroke?.sparkles.map(({ x, y, at, size }) => (
              <svg
                key={`${Math.round(x)}-${Math.round(y)}`}
                className={`${styles.sparkle} ${styles[size]}`}
                style={{ '--x': `${x}px`, '--y': `${y}px`, '--at': at }}
                viewBox="0 0 24 24"
                focusable="false"
              >
                <path d={SPARKLE_PATH} />
              </svg>
            ))}
          </div>

          <h2 ref={titleRef} id="about-title" className={styles.title}>
            ¡Soy Carolina!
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
