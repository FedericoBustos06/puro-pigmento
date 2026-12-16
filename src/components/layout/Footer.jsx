import { useRef } from 'react'
import { Link } from 'react-router'
import { useHeightVariable } from '../../hooks/useHeightVariable.js'
import logo from '../../assets/img/header/logo.svg'
import { CONTACT_LINK, NAV_LINKS } from '../../constants/navigation.js'
import { ROUTES } from '../../constants/routes.js'
import { SITE_NAME } from '../../constants/site.js'
import { SOCIAL_LINKS } from '../../constants/social.js'
import styles from './Footer.module.css'

// The footer lists the same links as the header, in its own order
const FOOTER_ORDER = [ROUTES.ABOUT, ROUTES.CLASSES, ROUTES.SERVICES, ROUTES.PORTFOLIO]
const FOOTER_LINKS = [...FOOTER_ORDER.map((route) => NAV_LINKS.find(({ to }) => to === route)), CONTACT_LINK]

// Read once when the site loads (calling Date during render is impure)
const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const footerRef = useRef(null)
  // Pages can use `--footer-height` to make their last section fill the screen together with the footer
  useHeightVariable(footerRef, '--footer-height')

  return (
    <footer ref={footerRef} className={styles.footer}>
      {/*
       * Phone: one centered column (logo, links, social media, copyright).
       * Desktop: three columns in a row (logo | links | social media), copyright below.
       */}
      <div className={styles.inner}>
        <Link to={ROUTES.HOME} className={styles.logoLink}>
          {/* The logo is drawn with a CSS mask (see Footer.module.css); the hidden text names the link */}
          <span className={styles.logo} style={{ '--mask-image': `url("${logo}")` }} aria-hidden="true" />
          <span className="visually-hidden">{SITE_NAME}, ir al inicio</span>
        </Link>

        <nav aria-label="Pie de página" className={styles.nav}>
          <ul role="list" className={styles.linkList}>
            {FOOTER_LINKS.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className={styles.link}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul role="list" className={styles.socialList} aria-label="Redes sociales">
          {SOCIAL_LINKS.map(({ name, href, icon }) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                {/* Decorative icon drawn with a CSS mask: the accessible name comes from the hidden text */}
                <span className={styles.socialIcon} style={{ '--mask-image': `url("${icon}")` }} aria-hidden="true" />
                <span className="visually-hidden">{name} (se abre en una pestaña nueva)</span>
              </a>
            </li>
          ))}
        </ul>

        <p className={styles.copyright}>
          <small>
            © {CURRENT_YEAR} {SITE_NAME}. Todos los derechos reservados.
          </small>
        </p>
      </div>
    </footer>
  )
}
