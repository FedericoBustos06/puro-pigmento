import glamPoster from '../../assets/img/banner/banner.webp'
import toolsPoster from '../../assets/img/digital-services/presence.webp'
import skincarePoster from '../../assets/img/digital-services/visual.webp'
import academyLogo from '../../assets/img/landing/academy-logo.svg'
import glamVideo from '../../assets/video/banner.mp4'
import toolsVideo from '../../assets/video/presence.mp4'
import skincareVideo from '../../assets/video/visual.mp4'
import { LessonCard } from '../ui/LessonCard.jsx'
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
 * Lessons are 16:9 cards: a swipeable carousel on phones and tablets, three columns on desktop.
 */
export function AcademySection() {
  return (
    <section className={styles.academy} aria-labelledby="academy-title">
      <div className={styles.intro}>
        <h1 id="academy-title" className={styles.logo}>
          <img src={academyLogo} alt="Estudio Puro Pigmento" width="764" height="388" />
        </h1>
        {/* Big "+20" with a small two-line label; read as "+20 clases online" */}
        <p className={styles.stat}>
          <span className={styles.statNumber}>+20</span>{' '}
          <span className={styles.statLabel}>
            <span className={styles.statLine}>clases</span>{' '}
            <span className={styles.statLine}>online</span>
          </span>
        </p>
      </div>

      <ul className={styles.list} aria-label="Adelanto de las clases">
        {LESSONS.map(({ id, ...lesson }) => (
          <li key={id} className={styles.item}>
            <LessonCard id={id} {...lesson} />
          </li>
        ))}
      </ul>

      {/* Enrollment isn't open yet: a disabled button instead of a link */}
      <button type="button" className={styles.soon} disabled>
        <svg className={styles.soonIcon} viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M12 7v5l3 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        Próximamente
      </button>
    </section>
  )
}
