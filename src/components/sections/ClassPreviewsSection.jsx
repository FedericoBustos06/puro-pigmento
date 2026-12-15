import glamPoster from '../../assets/img/banner/banner.webp'
import toolsPoster from '../../assets/img/digital-services/presence.webp'
import skincarePoster from '../../assets/img/digital-services/visual.webp'
import glamVideo from '../../assets/video/banner.mp4'
import toolsVideo from '../../assets/video/presence.mp4'
import skincareVideo from '../../assets/video/visual.mp4'
import { ROUTES } from '../../constants/routes.js'
import { BackgroundVideo } from '../ui/BackgroundVideo.jsx'
import { ButtonLink } from '../ui/ButtonLink.jsx'
import styles from './ClassPreviewsSection.module.css'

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
 * Classes page: three short muted video previews that look like lessons.
 * Phones and tablets: a horizontal carousel you swipe (CSS scroll snap).
 * Desktop: the three cards side by side.
 */
export function ClassPreviewsSection() {
  return (
    <section className={styles.previews} aria-labelledby="class-previews-title">
      <header className={styles.intro}>
        <h2 id="class-previews-title" className={styles.title}>
          Un adelanto de las clases
        </h2>
        <p className={styles.subtitle}>Mirá un fragmento de algunos módulos del curso.</p>
      </header>

      <ul className={styles.list}>
        {LESSONS.map(({ id, number, title, duration, level, video, poster }) => (
          <li key={id} className={styles.item}>
            <article className={styles.card} aria-labelledby={`lesson-${id}`}>
              <BackgroundVideo src={video} poster={poster} label={title} />
              <div className={styles.overlay} aria-hidden="true" />

              <p className={styles.badge}>Clase {number}</p>

              <div className={styles.info}>
                <h3 id={`lesson-${id}`} className={styles.cardTitle}>
                  {title}
                </h3>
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
