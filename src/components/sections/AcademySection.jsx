import glamPoster from '../../assets/img/banner/banner.webp'
import toolsPoster from '../../assets/img/digital-services/presence.webp'
import skincarePoster from '../../assets/img/digital-services/visual.webp'
import academyLogo from '../../assets/img/landing/academy-logo.svg'
import glamVideo from '../../assets/video/banner.mp4'
import toolsVideo from '../../assets/video/presence.mp4'
import skincareVideo from '../../assets/video/visual.mp4'
import { BackgroundVideo } from '../ui/BackgroundVideo.jsx'
import styles from './AcademySection.module.css'

// Placeholder lessons: swap videos, titles and details for the real classes when they're ready
const LESSONS = [
  {
    id: 'skincare',
    title: 'Preparación de la piel',
    duration: '18 min',
    level: 'Inicial',
    video: skincareVideo,
    poster: skincarePoster,
  },
  {
    id: 'tools',
    title: 'Herramientas para peinar',
    duration: '24 min',
    level: 'Inicial',
    video: toolsVideo,
    poster: toolsPoster,
  },
  {
    id: 'glam',
    title: 'Look glam completo',
    duration: '35 min',
    level: 'Avanzado',
    video: glamVideo,
    poster: glamPoster,
  },
]

/*
 * Classes page, a single section: academy logo and pitch, three video previews
 * that look like lessons, and the (not yet available) enrollment button.
 * Lessons are reel-shaped (9:16): a swipeable carousel on phones and tablets, side by side on desktop.
 */
export function AcademySection() {
  return (
    <section className={styles.academy} aria-labelledby="academy-title">
      <div className={styles.intro}>
        <h1 id="academy-title" className={styles.logo}>
          <img src={academyLogo} alt="Estudio Puro Pigmento" width="764" height="388" />
        </h1>
        <p className={styles.tagline}>+20 clases online</p>
      </div>

      <ul className={styles.list} aria-label="Adelanto de las clases">
        {LESSONS.map(({ id, title, duration, level, video, poster }) => (
          <li key={id} className={styles.item}>
            <article className={styles.card} aria-labelledby={`lesson-${id}`}>
              <BackgroundVideo src={video} poster={poster} label={title} />
              <div className={styles.overlay} aria-hidden="true" />

              <div className={styles.info}>
                <h2 id={`lesson-${id}`} className={styles.cardTitle}>
                  {title}
                </h2>
                <p className={styles.meta}>
                  {duration} · {level}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ul>

      {/* Enrollment isn't open yet: a disabled button instead of a link */}
      <button type="button" className={styles.soon} disabled>
        Próximamente
      </button>
    </section>
  )
}
