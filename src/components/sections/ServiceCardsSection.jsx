import { useEffect, useRef, useState } from 'react'
import makeupImage from '../../assets/img/portfolio/social-glam/social-glam-11.webp'
import hairstyleImage from '../../assets/img/portfolio/hairstyles/hairstyle-08.webp'
import naturaLogo from '../../assets/img/services/brand-a.webp'
import lasMargaritasLogo from '../../assets/img/services/brand-b.webp'
import wetNWildLogo from '../../assets/img/services/brand-c.webp'
import konjacLogo from '../../assets/img/services/brand-d.webp'
import dapopLogo from '../../assets/img/services/brand-e.webp'
import fashionImage from '../../assets/img/services/services-d.webp'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import { LogoMarquee } from '../ui/LogoMarquee.jsx'
import { ServiceCard } from '../ui/ServiceCard.jsx'
import styles from './ServiceCardsSection.module.css'

const SERVICES = [
  {
    id: 'makeup',
    kicker: 'Eventos sociales',
    title: 'Maquillaje',
    image: makeupImage,
    alt: 'Invitada con maquillaje de fiesta y ondas en el pelo',
    paragraphs: [
      'Maquillaje profesional adaptado a tu estilo y a la ocasión. Busco resaltar tus rasgos de forma armónica, logrando un acabado que te represente y te haga sentir cómoda y segura durante todo el evento.',
    ],
  },
  {
    id: 'hairstyle',
    kicker: 'Eventos sociales',
    title: 'Peinado',
    image: hairstyleImage,
    alt: 'Recogido con ondas y flores blancas, visto de espaldas',
    paragraphs: [
      'Transformá tu look y destacá en cualquier ocasión con un servicio de peinado profesional pensado para vos. Uso productos de calidad y técnicas actuales para resaltar tu estilo y hacer que te sientas seguro/a desde el primer momento.',
    ],
  },
  {
    id: 'fashion',
    kicker: 'Moda · campañas · editorial',
    title: 'Producciones',
    image: fashionImage,
    alt: 'Maquillando a una modelo durante una producción',
    paragraphs: [
      'Servicio de maquillaje y peinado orientado a producciones de moda, campañas y proyectos editoriales.',
      'Trabajo en función del objetivo creativo de cada equipo, adaptándome a la dirección artística para lograr una estética coherente, actual y visualmente impactante. Cuento con experiencia en videoclips, desfiles y producciones de moda, así como en jornadas largas de trabajo, cambios de look y acompañamiento durante toda la producción.',
    ],
  },
]

const BRANDS = [
  { name: 'Natura', src: naturaLogo },
  { name: 'Las Margaritas', src: lasMargaritasLogo },
  { name: 'Wet n Wild', src: wetNWildLogo },
  { name: 'Konjac', src: konjacLogo },
  { name: 'Dapop', src: dapopLogo },
]

/*
 * Services page: the page title, the services as photo cards, the note about
 * trial sessions and the brands that already hired the service.
 * Phones and tablets: the cards are a sideways carousel (CSS scroll snap) with a
 * dot per card. Desktop: the three cards side by side, no dots.
 */
export function ServiceCardsSection() {
  const trackRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  /*
   * The dot follows how far the track is scrolled: all the way left is the first card,
   * all the way right the last one. It works the same with one or two cards on screen.
   */
  useEffect(() => {
    const track = trackRef.current

    const updateActiveIndex = () => {
      const maxScroll = track.scrollWidth - track.clientWidth
      const progress = maxScroll > 0 ? track.scrollLeft / maxScroll : 0
      setActiveIndex(Math.round(progress * (track.children.length - 1)))
    }

    updateActiveIndex()
    track.addEventListener('scroll', updateActiveIndex, { passive: true })
    return () => track.removeEventListener('scroll', updateActiveIndex)
  }, [])

  // Center the chosen card inside the track (without scrolling the page)
  const goToCard = (index) => {
    const track = trackRef.current
    const card = track.children[index]
    track.scrollTo({
      left: card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <section className={styles.services} aria-labelledby="services-title">
      <h1 id="services-title" className={styles.pageTitle}>
        <span className={styles.pageKicker}>sociales &amp; moda</span>
        {/* Playfair Display draws "1" like a small "i": it's part of the design, so screen readers get the real word */}
        <span className={styles.pageTitleMain} aria-hidden="true">
          serv1c1os
        </span>
        <span className="visually-hidden">servicios</span>
      </h1>

      <div className={styles.carousel}>
        <ul ref={trackRef} className={styles.track} role="list">
          {SERVICES.map(({ id, kicker, title, image, alt, paragraphs }) => (
            <li key={id} className={styles.slide}>
              <ServiceCard id={id} kicker={kicker} title={title} image={image} alt={alt}>
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </ServiceCard>
            </li>
          ))}
        </ul>

        <div className={styles.dots}>
          {SERVICES.map(({ id, title }, index) => (
            <button
              key={id}
              type="button"
              className={styles.dot}
              onClick={() => goToCard(index)}
              aria-label={`Ver ${title}`}
              aria-current={index === activeIndex || undefined}
            />
          ))}
        </div>
      </div>

      <aside className={styles.trial} aria-labelledby="trial-title">
        <h2 id="trial-title" className={styles.trialTitle}>
          Pruebas
        </h2>
        <p className={styles.trialLead}>
          La prueba de maquillaje y/o peinado es un servicio que se recomienda sumar para definir detalles y asegurar el
          resultado final el día del evento.
        </p>
        <p className={styles.trialText}>
          Se coordina con anticipación, idealmente entre uno y dos meses antes, especialmente si ya contás con la
          vestimenta.
        </p>
      </aside>

      <div className={styles.brands}>
        <h2 className={styles.brandsTitle}>Confiaron en mí</h2>
        <LogoMarquee logos={BRANDS} label="Marcas" />
      </div>
    </section>
  )
}
