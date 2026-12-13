import { ButtonLink } from '../ui/ButtonLink.jsx'
import { ROUTES } from '../../constants/routes.js'
import picture from '../../assets/img/about/picture.webp'
import styles from './AboutSection.module.css'

const KEYWORDS = ['Creatividad', 'Inspiración', 'Expresión', 'Estética']

// Home page: short introduction to Carolina, with a link to the About page
export function AboutSection() {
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

          <p className={styles.intro}>
            Maquilladora y peinadora profesional desde 2014. Trabajo en eventos sociales, producciones
            de moda y doy clases presenciales y online.
          </p>

          <ul className={styles.keywords}>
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
