import { Link } from 'react-router'
import { ROUTES } from '../../constants/routes.js'
import styles from './BusinessSection.module.css'

const BLOCKS = [
  { id: 'classes', kicker: 'Sumate a mis', title: 'clases', to: ROUTES.CLASSES, cta: '¡Quiero saber más!' },
  { id: 'services', kicker: 'Conocé mis', title: 'servicios', to: ROUTES.SERVICES, cta: 'Agendar mi fecha' },
]

// Home page: Classes and Services over a giant outlined brand word
export function BusinessSection() {
  return (
    <section className={styles.business} aria-label="Clases y servicios">
      <span className={styles.watermark} aria-hidden="true">
        pigmento
      </span>

      <div className={styles.inner}>
        {BLOCKS.map(({ id, kicker, title, to, cta }) => (
          <article key={id} className={styles.block} aria-labelledby={`business-${id}`}>
            <h2 id={`business-${id}`} className={styles.title}>
              <span className={styles.kicker}>{kicker}</span>
              <span className={styles.titleMain}>{title}</span>
            </h2>
            <Link to={to} className={styles.link}>
              <span className={styles.linkText}>
                {cta}
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              </span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
