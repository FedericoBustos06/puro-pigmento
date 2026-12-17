import { useRef, useState } from 'react'
import makeupImage from '../../assets/img/portfolio/social-glam/social-glam-11.webp'
import hairstyleImage from '../../assets/img/portfolio/hairstyles/hairstyle-08.webp'
import naturaLogo from '../../assets/img/services/brand-a.webp'
import lasMargaritasLogo from '../../assets/img/services/brand-b.webp'
import wetNWildLogo from '../../assets/img/services/brand-c.webp'
import konjacLogo from '../../assets/img/services/brand-d.webp'
import dapopLogo from '../../assets/img/services/brand-e.webp'
import brandsImage from '../../assets/img/services/services-d.webp'
import { ROUTES } from '../../constants/routes.js'
import { useTallestHeightVariable } from '../../hooks/useTallestHeightVariable.js'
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

// Makeup and hairstyling for events: each one can add a trial session, at an extra cost
const EVENT_SERVICES = [
  {
    id: 'makeup',
    title: 'Maquillaje',
    image: makeupImage,
    alt: 'Invitada con maquillaje de fiesta y ondas en el pelo',
    text: 'Maquillaje profesional adaptado a tu estilo y a la ocasión. Busco resaltar tus rasgos de forma armónica, logrando un acabado que te represente y te haga sentir cómoda y segura durante todo el evento.',
    trial: 'Una prueba de maquillaje para definir los detalles antes del evento.',
  },
  {
    id: 'hairstyle',
    title: 'Peinado',
    image: hairstyleImage,
    alt: 'Recogido con ondas y flores blancas, visto de espaldas',
    text: 'Transformá tu look y destacá en cualquier ocasión con un servicio de peinado profesional pensado para vos. Uso productos de calidad y técnicas actuales para resaltar tu estilo y hacer que te sientas seguro/a desde el primer momento.',
    trial: 'Una prueba de peinado para definir los detalles antes del evento.',
  },
]

const TABS = [
  { id: 'events', label: 'Maquillaje y peinado' },
  { id: 'brands', label: 'Marcas' },
]

// Lashes over the makeup tab: spread across the middle, the outer ones leaning outwards
const LASH_COUNT = 7
const LASHES = Array.from({ length: LASH_COUNT }, (_, index) => {
  const position = (index + 0.5) / LASH_COUNT // 0 (left) … 1 (right)
  return { position, lean: (position - 0.5) * 50 }
})

// Corners of a camera viewfinder around the brands tab
const VIEWFINDER_CORNERS = ['cornerTopLeft', 'cornerTopRight', 'cornerBottomLeft', 'cornerBottomRight']

/*
 * Services page: the page title, then the two parts of the service in tabs.
 * - "Maquillaje y peinado": an accordion (one service open at a time) next to a photo
 *   of the open service; each service explains its optional trial session.
 * - "Marcas": open to any collaboration with brands, and the brands that already did.
 * Phones: photo above the text. Desktop: side by side.
 * The section keeps the same height whatever is shown, so the page below never jumps:
 * both tab panels share one grid cell (the taller one sets the height), the open
 * service reserves the space of the longest one (see useTallestHeightVariable), and
 * with both closed an empty spacer at the end takes that same space.
 * Tabs follow the WAI-ARIA tabs pattern: arrow keys, Home and End move between them.
 */
export function ServiceTabsSection() {
  const [activeTabId, setActiveTabId] = useState(TABS[0].id)
  // The tab effects only play after the visitor switches tabs, not when the page loads
  const [hasSwitchedTab, setHasSwitchedTab] = useState(false)
  const [openServiceId, setOpenServiceId] = useState(EVENT_SERVICES[0].id)
  // The photo of the last opened service stays while both are closed
  const [shownServiceId, setShownServiceId] = useState(EVENT_SERVICES[0].id)
  const tabRefs = useRef({})
  const eventsContentRef = useRef(null)
  useTallestHeightVariable(eventsContentRef, `.${styles.itemInner}`, '--open-content-height')

  const changeTab = (tabId) => {
    if (tabId === activeTabId) return
    setActiveTabId(tabId)
    setHasSwitchedTab(true)
  }

  const selectTab = (index) => {
    const tab = TABS[(index + TABS.length) % TABS.length] // loops: after the last comes the first
    changeTab(tab.id)
    tabRefs.current[tab.id].focus()
  }

  const handleTabKeyDown = (event, index) => {
    const keys = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: TABS.length - 1 }
    if (event.key in keys) {
      event.preventDefault()
      selectTab(keys[event.key])
    }
  }

  // Clicking the open service closes it (both can be closed); clicking another one opens it instead
  const toggleService = (serviceId) => {
    if (openServiceId === serviceId) {
      setOpenServiceId(null)
    } else {
      setOpenServiceId(serviceId)
      setShownServiceId(serviceId)
    }
  }

  const getPanelProps = (tabId) => ({
    id: `panel-${tabId}`,
    className: `${styles.panel} ${tabId === activeTabId ? '' : styles.isHidden}`,
    role: 'tabpanel',
    'aria-labelledby': `tab-${tabId}`,
    // Hidden but still taking up space (see the CSS); `inert` keeps it out of the tab order
    inert: tabId !== activeTabId,
  })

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

      <div
        className={styles.tabList}
        role="tablist"
        aria-label="Tipo de servicio"
        style={{ '--active-index': TABS.findIndex((tab) => tab.id === activeTabId) }}
      >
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
              onClick={() => changeTab(tab.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              {tab.label}
            </button>
          )
        })}

        {/*
          Decoration over the selected tab: lashes curling up for makeup, a camera viewfinder
          recording for brands. `key` makes React create it again on every switch, which
          restarts its CSS animations.
        */}
        {hasSwitchedTab && (
          <span key={activeTabId} className={styles.tabEffect} aria-hidden="true">
            {activeTabId === 'events' ? (
              LASHES.map((lash) => (
                <span
                  key={lash.position}
                  className={styles.lash}
                  style={{
                    '--lash-position': lash.position,
                    '--lash-lean': `${lash.lean}deg`,
                    '--lash-delay': Math.abs(lash.position - 0.5), // the middle ones first
                  }}
                />
              ))
            ) : (
              <>
                {VIEWFINDER_CORNERS.map((corner) => (
                  <span key={corner} className={`${styles.corner} ${styles[corner]}`} />
                ))}
                <span className={styles.recordingDot} />
              </>
            )}
          </span>
        )}
      </div>

      <div className={styles.panels}>
        {/* ---------- Makeup and hairstyling for events ---------- */}
        <div {...getPanelProps('events')}>
          {/* Both photos stacked in one cell; only the open service's is visible */}
          <div className={styles.photos}>
            {EVENT_SERVICES.map((service) => (
              <img
                key={service.id}
                src={service.image}
                alt={service.id === shownServiceId ? service.alt : ''}
                loading="lazy"
                className={`${styles.photo} ${service.id === shownServiceId ? styles.isShown : ''}`}
              />
            ))}
          </div>

          <div ref={eventsContentRef} className={styles.content}>
            <p className={styles.kicker}>Por separado o juntos</p>

            <div className={styles.accordion}>
              {EVENT_SERVICES.map((service) => {
                const isOpen = service.id === openServiceId
                const contentId = `service-${service.id}`
                return (
                  <div key={service.id} className={`${styles.item} ${isOpen ? styles.isOpen : ''}`}>
                    <h2 className={styles.itemHeading}>
                      <button
                        type="button"
                        className={styles.itemButton}
                        aria-expanded={isOpen}
                        aria-controls={contentId}
                        onClick={() => toggleService(service.id)}
                      >
                        {service.title}
                        <span className={styles.itemIcon} aria-hidden="true" />
                      </button>
                    </h2>
                    {/* Collapsed content stays in the page (so it can animate) but `inert` hides it from keyboard and screen readers */}
                    <div id={contentId} className={styles.itemBody} inert={!isOpen}>
                      <div className={styles.itemContent}>
                        <div className={styles.itemInner}>
                          <p>{service.text}</p>
                          <div className={styles.trial}>
                            <p className={styles.trialLabel}>
                              Prueba opcional <span className={styles.trialCost}>· costo adicional</span>
                            </p>
                            <p>
                              {service.trial} Se coordina entre uno y dos meses antes, idealmente cuando ya tenés la
                              vestimenta.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <ButtonLink to={ROUTES.CONTACT} className={styles.cta}>
              Consultar fecha
            </ButtonLink>

            {/* With both services closed, this empty block takes the room of an open one, so the page below doesn't move */}
            <div className={`${styles.spacer} ${openServiceId ? '' : styles.isActive}`} aria-hidden="true" />
          </div>
        </div>

        {/* ---------- Collaborations with brands ---------- */}
        <div {...getPanelProps('brands')}>
          <div className={styles.photos}>
            <img
              src={brandsImage}
              alt="Maquillando a una modelo durante una producción"
              loading="lazy"
              className={`${styles.photo} ${styles.isShown}`}
            />
          </div>

          <div className={styles.content}>
            <p className={styles.kicker}>Colaboraciones</p>
            <h2 className={styles.brandsTitle}>Disponible para cualquier colaboración</h2>
            <div className={styles.brandsText}>
              <p>
                Cada marca tiene su propia idea, así que no hay un formato fijo: me adapto a lo que quieras mostrar.
              </p>
              <p>
                Lo más común es mostrar tus productos en un reel, pero también podemos armar campañas, producciones de
                moda o lo que tengas en mente.
              </p>
            </div>

            <div className={styles.clients}>
              <h3 className={styles.clientsTitle}>Confiaron en mí</h3>
              <LogoMarquee logos={BRANDS} label="Marcas" />
            </div>

            <ButtonLink to={ROUTES.CONTACT} className={styles.cta}>
              Proponer una colaboración
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
