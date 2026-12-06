import classesImage from '../../assets/img/business/classes.webp'
import servicesImage from '../../assets/img/business/services.webp'
import { ROUTES } from '../../constants/routes.js'
import { ButtonLink } from '../ui/ButtonLink.jsx'
import styles from './BusinessSection.module.css'

const BLOCKS = [
  {
    id: 'classes',
    kicker: 'Sumate a mis',
    title: 'clases',
    text: 'Este es tu punto de partida para llevar tu carrera en maquillaje y peinado al siguiente nivel. Mis clases profesionales, tanto online como presenciales, están diseñadas para aprender técnicas, desarrollar criterio y crecer como profesional beauty.',
    to: ROUTES.CLASSES,
    cta: '¡Quiero saber más!',
    image: classesImage,
  },
  {
    id: 'services',
    kicker: 'Conocé mis',
    title: 'servicios',
    text: 'Servicios personalizados que combinan técnica, estética y durabilidad, adaptados a cada rostro, estilo y ocasión. Un trabajo cuidado en cada detalle para que te sientas segura, cómoda y radiante, con resultados que se mantienen de principio a fin.',
    to: ROUTES.SERVICES,
    cta: 'Agendar mi fecha',
    image: servicesImage,
  },
]

// Home page: two blocks over photos, linking to Classes and Services
export function BusinessSection() {
  return (
    <section className={styles.business} aria-label="Clases y servicios">
      {BLOCKS.map(({ id, kicker, title, text, to, cta, image }) => (
        <article key={id} className={styles.block} aria-labelledby={`business-${id}`}>
          {/* Decorative background photo: below the fold, so it loads lazily */}
          <img
            src={image}
            alt=""
            width="960"
            height="1020"
            loading="lazy"
            decoding="async"
            className={styles.image}
          />
          <div className={styles.content}>
            <h2 id={`business-${id}`} className={styles.title}>
              <span className={styles.kicker}>{kicker}</span>
              <span className={styles.titleMain}>{title}</span>
            </h2>
            <p className={styles.text}>{text}</p>
            <ButtonLink to={to}>{cta}</ButtonLink>
          </div>
        </article>
      ))}
    </section>
  )
}
