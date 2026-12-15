import academyLogo from '../../assets/img/landing/academy-logo.svg'
import { ROUTES } from '../../constants/routes.js'
import { ButtonLink } from '../ui/ButtonLink.jsx'
import styles from './AcademySection.module.css'

// Classes page: academy logo, the online classes pitch and the enrollment button
export function AcademySection() {
  return (
    <section className={styles.academy} aria-labelledby="academy-title">
      <div className={styles.content}>
        <h1 id="academy-title" className={styles.logo}>
          <img src={academyLogo} alt="Estudio Puro Pigmento" width="764" height="388" />
        </h1>

        <p className={styles.tagline}>
          <strong className={styles.highlight}>+20 clases online</strong> acceso inmediato y a tu
          ritmo – técnicas actualizadas.
        </p>
      </div>

      <ButtonLink to={ROUTES.CONTACT} className={styles.cta}>
        ¡Quiero inscribirme!
      </ButtonLink>
    </section>
  )
}
