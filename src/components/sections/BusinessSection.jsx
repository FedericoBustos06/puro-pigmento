import { Link } from 'react-router'
import { ROUTES } from '../../constants/routes.js'
import styles from './BusinessSection.module.css'

const BLOCKS = [
  { id: 'classes', kicker: 'Sumate a mis', title: 'CLASES', to: ROUTES.CLASSES, cta: '¡Quiero saber más!', arrow: '→' },
  { id: 'services', kicker: 'Conocé mis', title: 'SERVICIOS', to: ROUTES.SERVICES, cta: 'Agendar mi fecha', arrow: '←' },
]

// Home page: Classes and Services as giant full-width rows that unfold on hover
export function BusinessSection() {
  return (
    <section className={styles.business} aria-label="Clases y servicios">
      {BLOCKS.map(({ id, kicker, title, to, cta, arrow }) => (
        <article key={id} className={styles.row} aria-labelledby={`business-${id}`}>
          <div className={styles.inner}>
            <h2 id={`business-${id}`} className={styles.title}>
              <span className={styles.kicker}>{kicker}</span>
              <span className={styles.titleMain}>{title}</span>
            </h2>

            {/* Unfolds on hover (always open on touch screens) */}
            <div className={styles.reveal}>
              <div className={styles.revealContent}>
                <Link to={to} className={styles.link}>
                  <span className={styles.linkText}>
                    {cta}
                    <span className={styles.arrow} aria-hidden="true">
                      {arrow}
                    </span>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  )
}
