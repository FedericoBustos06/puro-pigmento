import glamPoster from '../../assets/img/banner/banner.webp'
import lipsPoster from '../../assets/img/digital-services/content.webp'
import toolsPoster from '../../assets/img/digital-services/presence.webp'
import skincarePoster from '../../assets/img/digital-services/visual.webp'
import academyLogo from '../../assets/img/landing/academy-logo.svg'
import glamVideo from '../../assets/video/banner.mp4'
import toolsVideo from '../../assets/video/presence.mp4'
import skincareVideo from '../../assets/video/visual.mp4'
import { Carousel } from '../ui/Carousel.jsx'
import { LessonCard } from '../ui/LessonCard.jsx'
import styles from './AcademySection.module.css'

/*
 * Placeholder lessons: swap videos, titles and details for the real classes when they're ready.
 * There are only three videos for now, so the fourth reuses one with its own poster.
 */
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
    id: 'lips',
    title: 'Delineado y labios',
    duration: '20 min',
    level: 'Intermedio',
    video: skincareVideo,
    poster: lipsPoster,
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
 * Classes page, a single section: academy logo, an announcement that the online classes
 * are being prepared (they will have their own platform), a one-at-a-time carousel of 3:2 video previews
 * of upcoming topics, and the (not yet available) enrollment button.
 */
export function AcademySection() {
  return (
    <section className={styles.academy} aria-labelledby="academy-title">
      <div className={styles.intro}>
        <h1 id="academy-title" className={styles.logo}>
          <img src={academyLogo} alt="Estudio Puro Pigmento" width="764" height="388" />
        </h1>

        <div className={styles.announcement}>
          <p className={styles.kicker}>En preparación</p>
          <p className={styles.lead}>Estoy creando mis clases online</p>
          <p className={styles.text}>
            Muy pronto vas a poder aprender maquillaje y peinado a tu ritmo, en una plataforma propia.
          </p>
        </div>
      </div>

      <Carousel label="Adelanto de las clases" className={styles.carousel}>
        {LESSONS.map(({ id, ...lesson }) => (
          <LessonCard key={id} id={id} {...lesson} />
        ))}
      </Carousel>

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
