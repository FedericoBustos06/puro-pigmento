import contentImage from '../../assets/img/digital-services/content.webp'
import presencePoster from '../../assets/img/digital-services/presence.webp'
import visualPoster from '../../assets/img/digital-services/visual.webp'
import presenceVideo from '../../assets/video/presence.mp4'
import visualVideo from '../../assets/video/visual.mp4'
import { ROUTES } from '../../constants/routes.js'
import { BackgroundVideo } from '../ui/BackgroundVideo.jsx'
import { ButtonLink } from '../ui/ButtonLink.jsx'
import styles from './DigitalServicesSection.module.css'

const SERVICES = [
  { id: 'presence', title: 'presencia digital', video: presenceVideo, poster: presencePoster },
  { id: 'visual', title: 'identidad visual', video: visualVideo, poster: visualPoster },
]

const STEPS = ['Brief', 'Guion', 'Filmación', 'Edición']

/*
 * Home page: content creation for brands, in three panels.
 * Phones and tablets: a horizontal carousel you swipe (CSS scroll snap).
 * Desktop: the section pins while you scroll down and the panels slide sideways
 * (CSS scroll-driven animation, see the CSS file).
 *
 * In the HTML the main panel comes first, so the h2 is read before the h3s;
 * on desktop CSS moves "presencia digital" to the left of it, like the previous site.
 */
export function DigitalServicesSection() {
  return (
    <section className={styles.digitalServices} aria-labelledby="digital-services-title">
      <div className={styles.viewport}>
        <div className={styles.track}>
          <article className={`${styles.panel} ${styles.contentPanel}`}>
            {/* Decorative background photo */}
            <img src={contentImage} alt="" loading="lazy" className={styles.background} />
            <div className={styles.overlay} aria-hidden="true" />

            <h2 id="digital-services-title" className={styles.title}>
              <span className={styles.titleSmall}>Generación de</span>
              <span className={styles.titleBig}>contenido</span>
            </h2>
            <p className={styles.description}>
              <strong className={styles.descriptionStrong}>Imagen y video para marcas.</strong> Contenido auténtico,
              pensado para redes y campañas.
            </p>
            <ButtonLink to={ROUTES.PORTFOLIO}>Ver portfolio</ButtonLink>
          </article>

          {SERVICES.map(({ id, title, video, poster }) => (
            <article
              key={id}
              className={`${styles.panel} ${styles.servicePanel} ${styles[id]}`}
              aria-labelledby={`digital-services-${id}`}
            >
              <BackgroundVideo src={video} poster={poster} label={title} />
              <div className={styles.overlay} aria-hidden="true" />

              <h3 id={`digital-services-${id}`} className={styles.serviceTitle}>
                {title}
              </h3>
              <ol className={styles.steps} aria-label="Proceso de trabajo">
                {STEPS.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
