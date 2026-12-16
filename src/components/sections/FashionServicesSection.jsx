import naturaLogo from '../../assets/img/services/brand-a.webp'
import lasMargaritasLogo from '../../assets/img/services/brand-b.webp'
import wetNWildLogo from '../../assets/img/services/brand-c.webp'
import konjacLogo from '../../assets/img/services/brand-d.webp'
import dapopLogo from '../../assets/img/services/brand-e.webp'
import editorialImage from '../../assets/img/services/services-c.webp'
import backstageImage from '../../assets/img/services/services-d.webp'
import campaignImage from '../../assets/img/services/services-e.webp'
import { LogoMarquee } from '../ui/LogoMarquee.jsx'
import styles from './FashionServicesSection.module.css'

const PHOTOS = [
  { src: editorialImage, alt: 'Modelo con maquillaje editorial' },
  { src: backstageImage, alt: 'Maquillando a una modelo durante una producción' },
  { src: campaignImage, alt: 'Modelo con un look de campaña' },
]

const BRANDS = [
  { name: 'Natura', src: naturaLogo },
  { name: 'Las Margaritas', src: lasMargaritasLogo },
  { name: 'Wet n Wild', src: wetNWildLogo },
  { name: 'Konjac', src: konjacLogo },
  { name: 'Dapop', src: dapopLogo },
]

/*
 * Services page: makeup and hair for fashion, campaigns and editorials.
 * Three photos side by side (the middle one bigger), the description and the
 * brands that already hired the service, scrolling in a strip.
 */
export function FashionServicesSection() {
  return (
    <section className={styles.fashion} aria-labelledby="fashion-title">
      <div className={styles.photos}>
        {PHOTOS.map(({ src, alt }) => (
          <img key={src} src={src} alt={alt} loading="lazy" className={styles.photo} />
        ))}
      </div>

      <h2 id="fashion-title" className={styles.title}>
        Moda. campañas. editorial.
      </h2>

      <div className={styles.description}>
        <p className={styles.lead}>
          Servicio de maquillaje y peinado orientado a producciones de moda, campañas y proyectos editoriales.
        </p>
        <p>
          Trabajo en función del objetivo creativo de cada equipo, adaptándome a la dirección artística para lograr una
          estética coherente, actual y visualmente impactante. Cuento con experiencia en videoclips, desfiles y
          producciones de moda, así como en jornadas largas de trabajo, cambios de look y acompañamiento durante toda la
          producción.
        </p>
      </div>

      <div className={styles.brands}>
        <h3 className={styles.brandsTitle}>Confiaron en mí</h3>
        <LogoMarquee logos={BRANDS} label="Marcas" />
      </div>
    </section>
  )
}
