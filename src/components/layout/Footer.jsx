import { Link } from 'react-router'
import logo from '../../assets/img/header/logo.svg'
import { CONTACT_LINK, NAV_LINKS } from '../../constants/navigation.js'
import { ROUTES } from '../../constants/routes.js'
import { SITE_NAME } from '../../constants/site.js'
import { SOCIAL_LINKS } from '../../constants/social.js'
import styles from './Footer.module.css'

const FOOTER_LINKS = [...NAV_LINKS, CONTACT_LINK]

// Read once when the site loads (calling Date during render is impure)
const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <Link to={ROUTES.HOME} className={styles.logoLink}>
            <img
              src={logo}
              alt={`${SITE_NAME}, ir al inicio`}
              width="211"
              height="18"
              className={styles.logo}
            />
          </Link>

          <nav aria-label="Pie de página">
            <ul role="list" className={styles.navList}>
              {FOOTER_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className={styles.navLink}>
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
                  {/* Decorative icon: the accessible name comes from the hidden text */}
                  <img src={icon} alt="" width="20" height="20" />
                  <span className="visually-hidden">{name} (se abre en una pestaña nueva)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className={styles.copyright}>
          <small>
            © {CURRENT_YEAR} {SITE_NAME}. Todos los derechos reservados.
          </small>
        </p>
      </div>
    </footer>
  )
}
