import makeupImage from '../../assets/img/services/services-a.webp'
import hairstyleImage from '../../assets/img/services/services-b.webp'
import styles from './SocialServicesSection.module.css'

const SERVICES = [
  {
    id: 'makeup',
    title: 'Maquillaje',
    image: makeupImage,
    alt: 'Dos invitadas maquilladas para un evento',
    text: 'Maquillaje profesional adaptado a tu estilo y a la ocasión. Busco resaltar tus rasgos de forma armónica, logrando un acabado que te represente y te haga sentir cómoda y segura durante todo el evento.',
  },
  {
    id: 'hairstyle',
    title: 'Peinado',
    image: hairstyleImage,
    alt: 'Recogidos y ondas peinados para un evento',
    text: 'Transformá tu look y destacá en cualquier ocasión con un servicio de peinado profesional pensado para vos. Uso productos de calidad y técnicas actuales para resaltar tu estilo y hacer que te sientas seguro/a desde el primer momento.',
  },
]

/*
 * Services page, first section: the page title and the services for social events
 * (makeup and hairstyling), followed by the note about trial sessions.
 * Each photo is a transparent collage; its title overlaps the bottom of it.
 */
export function SocialServicesSection() {
  return (
    <section className={styles.social} aria-labelledby="services-title">
      <h1 id="services-title" className={styles.pageTitle}>
        <span className={styles.pageKicker}>sociales &amp; moda</span>
        {/* Playfair Display draws "1" like a small "i": it's part of the design, so screen readers get the real word */}
        <span className={styles.pageTitleMain} aria-hidden="true">
          serv1c1os
        </span>
        <span className="visually-hidden">servicios</span>
      </h1>

      <div className={styles.services}>
        {SERVICES.map(({ id, title, image, alt, text }) => (
          <article key={id} className={`${styles.service} ${styles[id]}`} aria-labelledby={`service-${id}`}>
            <img src={image} alt={alt} className={styles.image} />
            <h2 id={`service-${id}`} className={styles.serviceTitle}>
              {title}
            </h2>
            <p className={styles.text}>{text}</p>
          </article>
        ))}
      </div>

      <aside className={styles.trial} aria-labelledby="trial-title">
        <h2 id="trial-title" className={styles.trialTitle}>
          Pruebas
        </h2>
        <div className={styles.trialCard}>
          <p className={styles.trialLead}>
            La prueba de maquillaje y/o peinado es un servicio que se recomienda sumar para definir detalles y asegurar
            el resultado final el día del evento.
          </p>
          <p className={styles.trialText}>
            Se coordina con anticipación, idealmente entre uno y dos meses antes, especialmente si ya contás con la
            vestimenta.
          </p>
        </div>
      </aside>
    </section>
  )
}
