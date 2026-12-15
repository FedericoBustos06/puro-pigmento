import glamPoster from '../../assets/img/banner/banner.webp'
import toolsPoster from '../../assets/img/digital-services/presence.webp'
import skincarePoster from '../../assets/img/digital-services/visual.webp'
import academyLogo from '../../assets/img/landing/academy-logo.svg'
import glamVideo from '../../assets/video/banner.mp4'
import toolsVideo from '../../assets/video/presence.mp4'
import skincareVideo from '../../assets/video/visual.mp4'
import { ROUTES } from '../../constants/routes.js'
import { BackgroundVideo } from '../ui/BackgroundVideo.jsx'
import { ButtonLink } from '../ui/ButtonLink.jsx'
import styles from './AcademySection.module.css'

// Placeholder lessons: swap videos, titles and details for the real classes when they're ready
const LESSONS = [
  {
    id: 'skincare',
    number: '01',
    title: 'Preparación de la piel',
    duration: '18 min',
    level: 'Inicial',
    video: skincareVideo,
    poster: skincarePoster,
  },
  {
    id: 'tools',
    number: '02',
    title: 'Herramientas para peinar',
    duration: '24 min',
    level: 'Inicial',
    video: toolsVideo,
    poster: toolsPoster,
  },
  {
    id: 'glam',
    number: '03',
    title: 'Look glam completo',
    duration: '35 min',
    level: 'Avanzado',
    video: glamVideo,
    poster: glamPoster,
  },
]

/*
 * Classes page, a single section: academy logo and pitch, three video previews
 * that look like lessons, and the enrollment button.
 * Lessons: a horizontal carousel you swipe on phones and tablets, three columns on desktop.
 */
export function AcademySection() {
  return (
    <section className={styles.academy} aria-labelledby="academy-title">
      <div className={styles.intro}>
        <h1 id="academy-title" className={styles.logo}>
          <img src={academyLogo} alt="Estudio Puro Pigmento" width="764" height="388" />
        </h1>
        <p className={styles.tagline}>
          <strong className={styles.highlight}>+20 clases online</strong> acceso inmediato y a tu
          ritmo – técnicas actualizadas.
        </p>
      </div>

      <ul className={styles.list} aria-label="Adelanto de las clases">
        {LESSONS.map(({ id, number, title, duration, level, video, poster }) => (
          <li key={id} className={styles.item}>
            <article className={styles.card} aria-labelledby={`lesson-${id}`}>
              <BackgroundVideo src={video} poster={poster} label={title} />
              <div className={styles.overlay} aria-hidden="true" />

              <p className={styles.badge}>Clase {number}</p>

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

      <ButtonLink to={ROUTES.CONTACT} className={styles.cta}>
        ¡Quiero inscribirme!
      </ButtonLink>
    </section>
  )
}
