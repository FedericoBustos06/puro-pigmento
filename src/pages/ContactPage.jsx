import { ContactForm } from '../components/sections/ContactForm.jsx'
import { getPageTitle } from '../constants/site.js'
import collage from '../assets/img/contact/contact-collage.webp'
import styles from './ContactPage.module.css'

export default function ContactPage() {
  return (
    <section className={styles.contact} aria-labelledby="contact-title">
      <title>{getPageTitle('Contacto')}</title>

      <div className={styles.inner}>
        {/* Intro over a collage of past work; the photo is decorative, the text carries the message */}
        <header className={styles.intro} style={{ '--collage-image': `url("${collage}")` }}>
          <h1 id="contact-title" className={styles.title}>
            <span className={styles.eyebrow}>Contacto</span>
            <span className={styles.script}>¿Cómo te puedo ayudar?</span>
          </h1>
          <p className={styles.lead}>Estamos a tan solo un mensaje de distancia.</p>
        </header>

        <div className={styles.card}>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
