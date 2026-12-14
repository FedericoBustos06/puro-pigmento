import leftDecoration from '../../assets/img/contact/left-decoration.svg'
import rightDecoration from '../../assets/img/contact/right-decoration.svg'
import { ROUTES } from '../../constants/routes.js'
import { ButtonLink } from '../ui/ButtonLink.jsx'
import styles from './ContactSection.module.css'

// Home page: closing call to action that sends visitors to the contact form, styled as an invitation card
export function ContactSection() {
  return (
    <section className={styles.contact} aria-labelledby="contact-title">
      {/* Card framed like a printed invitation (double border) */}
      <div className={styles.card}>
        <p className={styles.kicker}>Estás invitada</p>
        <h2 id="contact-title" className={styles.title}>
          ¿Cómo contactarme?
        </h2>
        <p className={styles.text}>Completá el formulario y me voy a estar comunicando en breve.</p>

        {/*
         * Handwritten arrows pointing at the button, saying who the form is for.
         * Drawn with a CSS mask so they take the accent color; role="img" + aria-label
         * give screen readers the words written in them.
         * Phone: both arrows side by side above the button. Desktop: arrow | button | arrow.
         */}
        <div className={styles.cta}>
          <span
            className={`${styles.decoration} ${styles.decorationLeft}`}
            style={{ '--mask-image': `url("${leftDecoration}")` }}
            role="img"
            aria-label="Para novias, quinceañeras e invitadas"
          />
          <ButtonLink to={ROUTES.CONTACT} className={styles.button}>
            Ingresar al formulario
          </ButtonLink>
          <span
            className={`${styles.decoration} ${styles.decorationRight}`}
            style={{ '--mask-image': `url("${rightDecoration}")` }}
            role="img"
            aria-label="Para generación de contenido"
          />
        </div>
      </div>
    </section>
  )
}
