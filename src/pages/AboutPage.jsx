import { ButtonLink } from '../components/ui/ButtonLink.jsx'
import { ROUTES } from '../constants/routes.js'
import { getPageTitle } from '../constants/site.js'
import picture from '../assets/img/biography/biography-picture.webp'
import styles from './AboutPage.module.css'

export default function AboutPage() {
  return (
    <section className={styles.about} aria-labelledby="about-title">
      <title>{getPageTitle('Sobre mi')}</title>
      <div className={styles.inner}>
        <img
          className={styles.photo}
          src={picture}
          alt="Carolina Bustos con un maquillaje en tonos rosados y, en un recuadro, de cuerpo entero en un evento"
          width="573"
          height="750"
        />

        <div className={styles.text}>
          {/* Small greeting over the name in the brand font */}
          <h1 id="about-title" className={styles.title}>
            <span className={styles.greeting}>¡Hola! Soy</span>
            <span className={styles.name}>Carolina Bustos</span>
          </h1>

          <div className={styles.bio}>
            <p>
              Descubrí mi pasión por el maquillaje desde muy joven y comencé mi formación profesional en
              2014, desarrollando una mirada que combina lo social y lo artístico.
            </p>
            <p>
              En paralelo a mis estudios universitarios en Escenografía (UNA), trabajé de forma freelance y
              en distintos equipos, lo que me permitió adquirir experiencia en múltiples contextos y
              estilos. Con el tiempo incorporé el peinado para ofrecer un servicio integral, capacitándome
              con referentes del rubro y sumando técnicas que enriquecen mi trabajo.
            </p>
            <p>
              <strong>
                Trabajé en eventos sociales y producciones de moda, incluyendo campañas para marcas y
                proyectos de gran escala.
              </strong>
            </p>
            <p>
              Actualmente combino el trabajo profesional con la docencia, dictando clases presenciales y
              online adaptadas a cada necesidad.
            </p>
          </div>

          {/* The closing line of the biography, set apart as her motto */}
          <blockquote className={styles.quote}>
            <p>El maquillaje y la estética son mi forma de expresión y conexión.</p>
          </blockquote>

          <ButtonLink to={ROUTES.CONTACT} className={styles.cta}>
            Escribime
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
