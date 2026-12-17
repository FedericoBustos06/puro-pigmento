import { useRef, useState } from 'react'
import makeupImage from '../../assets/img/portfolio/social-glam/social-glam-11.webp'
import trialImage from '../../assets/img/portfolio/social-glam/social-glam-03.webp'
import hairstyleImage from '../../assets/img/portfolio/hairstyles/hairstyle-08.webp'
import naturaLogo from '../../assets/img/services/brand-a.webp'
import lasMargaritasLogo from '../../assets/img/services/brand-b.webp'
import wetNWildLogo from '../../assets/img/services/brand-c.webp'
import konjacLogo from '../../assets/img/services/brand-d.webp'
import dapopLogo from '../../assets/img/services/brand-e.webp'
import editorialImage from '../../assets/img/services/services-c.webp'
import fashionImage from '../../assets/img/services/services-d.webp'
import { ROUTES } from '../../constants/routes.js'
import { ButtonLink } from '../ui/ButtonLink.jsx'
import { LogoMarquee } from '../ui/LogoMarquee.jsx'
import styles from './ServiceTabsSection.module.css'

const BRANDS = [
  { name: 'Natura', src: naturaLogo },
  { name: 'Las Margaritas', src: lasMargaritasLogo },
  { name: 'Wet n Wild', src: wetNWildLogo },
  { name: 'Konjac', src: konjacLogo },
  { name: 'Dapop', src: dapopLogo },
]

/*
 * The two parts of the service: makeup and/or hair for events (with an optional trial
 * session at an extra cost) and work for brands (promotions).
 * Each tab is a list of items; each item opens in the accordion and has its own photo.
 */
const TABS = [
  {
    id: 'events',
    label: 'Maquillaje y peinado',
    intro: 'Podés contratar maquillaje, peinado o los dos, y sumar una prueba.',
    cta: 'Consultar fecha',
    items: [
      {
        id: 'makeup',
        title: 'Maquillaje',
        image: makeupImage,
        alt: 'Invitada con maquillaje de fiesta y ondas en el pelo',
        content: (
          <p>
            Maquillaje profesional adaptado a tu estilo y a la ocasión. Busco resaltar tus rasgos de forma armónica,
            logrando un acabado que te represente y te haga sentir cómoda y segura durante todo el evento.
          </p>
        ),
      },
      {
        id: 'hairstyle',
        title: 'Peinado',
        image: hairstyleImage,
        alt: 'Recogido con ondas y flores blancas, visto de espaldas',
        content: (
          <p>
            Transformá tu look y destacá en cualquier ocasión con un servicio de peinado profesional pensado para vos.
            Uso productos de calidad y técnicas actuales para resaltar tu estilo y hacer que te sientas seguro/a desde
            el primer momento.
          </p>
        ),
      },
      {
        id: 'trial',
        title: 'Prueba',
        tag: 'Adicional',
        image: trialImage,
        alt: 'Clienta con maquillaje de prueba',
        content: (
          <>
            <p>
              <strong>Opcional, con un costo adicional.</strong> La prueba de maquillaje y/o peinado se recomienda sumar para definir detalles y
              asegurar el resultado final el día del evento.
            </p>
            <p>
              Se coordina con anticipación, idealmente entre uno y dos meses antes, especialmente si ya contás con la
              vestimenta.
            </p>
          </>
        ),
      },
    ],
  },
  {
    id: 'brands',
    label: 'Marcas',
    intro: 'Maquillaje y peinado para las promociones y producciones de tu marca.',
    cta: 'Pedir presupuesto',
    items: [
      {
        id: 'promotions',
        title: 'Promociones',
        image: fashionImage,
        alt: 'Maquillando a una modelo durante una producción',
        content: (
          <>
            <p>
              Servicio de maquillaje y peinado orientado a producciones de moda, campañas y proyectos editoriales.
            </p>
            <p>
              Trabajo en función del objetivo creativo de cada equipo, adaptándome a la dirección artística para lograr
              una estética coherente, actual y visualmente impactante. Cuento con experiencia en videoclips, desfiles y
              producciones de moda, así como en jornadas largas de trabajo, cambios de look y acompañamiento durante
              toda la producción.
            </p>
          </>
        ),
      },
      {
        id: 'clients',
        title: 'Confiaron en mí',
        image: editorialImage,
        alt: 'Modelo con maquillaje editorial',
        content: <LogoMarquee logos={BRANDS} label="Marcas" />,
      },
    ],
  },
]

// The first service of each tab starts open
const INITIAL_OPEN_ITEMS = Object.fromEntries(TABS.map((tab) => [tab.id, tab.items[0].id]))

/*
 * Services page: the page title, then the two parts of the service in tabs
 * (Maquillaje y peinado / Marcas), each with a short intro.
 * Each tab is an accordion with one service open at a time, and a photo of the open
 * service (they fade into each other). Phones: photo above the list. Desktop: side by side.
 * Tabs follow the WAI-ARIA tabs pattern: arrow keys, Home and End move between them.
 */
export function ServiceTabsSection() {
  const [activeTabId, setActiveTabId] = useState(TABS[0].id)
  const [openItems, setOpenItems] = useState(INITIAL_OPEN_ITEMS)
  const tabRefs = useRef({})

  const selectTab = (index) => {
    const tab = TABS[(index + TABS.length) % TABS.length] // loops: after the last comes the first
    setActiveTabId(tab.id)
    tabRefs.current[tab.id].focus()
  }

  const handleTabKeyDown = (event, index) => {
    const keys = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: TABS.length - 1 }
    if (event.key in keys) {
      event.preventDefault()
      selectTab(keys[event.key])
    }
  }

  // Clicking the open service closes it; clicking another one opens it instead
  const toggleItem = (tabId, itemId) => {
    setOpenItems((current) => ({ ...current, [tabId]: current[tabId] === itemId ? null : itemId }))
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

      <div className={styles.tabList} role="tablist" aria-label="Tipo de servicio">
        {TABS.map((tab, index) => {
          const isActive = tab.id === activeTabId
          return (
            <button
              key={tab.id}
              ref={(element) => {
                tabRefs.current[tab.id] = element
              }}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              className={styles.tab}
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveTabId(tab.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {TABS.map((tab) => {
        const openItemId = openItems[tab.id]
        // With everything closed, the photo of the first service stays
        const shownItemId = openItemId ?? tab.items[0].id

        return (
          <div
            key={tab.id}
            id={`panel-${tab.id}`}
            className={styles.panel}
            role="tabpanel"
            aria-labelledby={`tab-${tab.id}`}
            hidden={tab.id !== activeTabId}
          >
            {/* All photos stacked in one cell; only the open service's is visible */}
            <div className={styles.photos}>
              {tab.items.map((item) => (
                <img
                  key={item.id}
                  src={item.image}
                  alt={item.id === shownItemId ? item.alt : ''}
                  loading="lazy"
                  className={`${styles.photo} ${item.id === shownItemId ? styles.isShown : ''}`}
                />
              ))}
            </div>

            <div className={styles.accordion}>
              <p className={styles.intro}>{tab.intro}</p>

              {tab.items.map((item) => {
                const isOpen = item.id === openItemId
                const contentId = `service-${item.id}`
                return (
                  <div key={item.id} className={`${styles.item} ${isOpen ? styles.isOpen : ''}`}>
                    <h2 className={styles.itemHeading}>
                      <button
                        type="button"
                        className={styles.itemButton}
                        aria-expanded={isOpen}
                        aria-controls={contentId}
                        onClick={() => toggleItem(tab.id, item.id)}
                      >
                        <span className={styles.itemTitle}>
                          {item.title}
                          {item.tag && <span className={styles.tag}>{item.tag}</span>}
                        </span>
                        <span className={styles.itemIcon} aria-hidden="true" />
                      </button>
                    </h2>
                    {/* Collapsed content stays in the page (so it can animate) but `inert` hides it from keyboard and screen readers */}
                    <div id={contentId} className={styles.itemBody} inert={!isOpen}>
                      <div className={styles.itemContent}>{item.content}</div>
                    </div>
                  </div>
                )
              })}

              <ButtonLink to={ROUTES.CONTACT} className={styles.cta}>
                {tab.cta}
              </ButtonLink>
            </div>
          </div>
        )
      })}
    </section>
  )
}
