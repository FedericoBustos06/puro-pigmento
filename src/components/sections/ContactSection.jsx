import { ROUTES } from '../../constants/routes.js'
import { ButtonLink } from '../ui/ButtonLink.jsx'
import styles from './ContactSection.module.css'

// Home page: closing call to action that sends visitors to the contact form, styled as an invitation card
export function ContactSection() {
  return (
    <section className={styles.contact} aria-labelledby="contact-title">
      {/* Card framed like a printed invitation (double border) */}
      <div className={styles.card}>
        <h2 id="contact-title" className={styles.title}>
          ¿Cómo contactarme?
        </h2>
        <p className={styles.text}>Completá el formulario y me voy a estar comunicando en breve.</p>
        <ButtonLink to={ROUTES.CONTACT} className={styles.button}>
          Ingresar al formulario
        </ButtonLink>
      </div>
    </section>
  )
}
