import { Link } from 'react-router'
import logo from '../../assets/img/header/logo.svg'
import { CONTACT_LINK, NAV_LINKS } from '../../constants/navigation.js'
import { PORTFOLIO_CATEGORIES } from '../../constants/portfolio.js'
import { getPortfolioCategoryPath, ROUTES } from '../../constants/routes.js'
import { SITE_NAME } from '../../constants/site.js'
import { SOCIAL_LINKS } from '../../constants/social.js'
import styles from './Footer.module.css'

const SECTION_LINKS = [...NAV_LINKS, CONTACT_LINK]

const PORTFOLIO_LINKS = PORTFOLIO_CATEGORIES.map(({ slug, label }) => ({
  to: getPortfolioCategoryPath(slug),
  label,
}))

// Read once when the site loads (calling Date during render is impure)
const CURRENT_YEAR = new Date().getFullYear()

function FooterLinkList({ title, links, className }) {
  return (
    <nav aria-label={title} className={`${styles.column} ${className ?? ''}`}>
      <h2 className={styles.columnTitle}>{title}</h2>
      <ul role="list" className={styles.linkList}>
        {links.map(({ to, label }) => (
          <li key={to}>
            <Link to={to} className={styles.link}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      {/*
       * Phone: one centered column (logo, sections, social media, copyright).
       * Desktop: brand on top, then three centered columns (sections | portfolio | social media).
       */}
      <div className={styles.inner}>
        <Link to={ROUTES.HOME} className={styles.logoLink}>
          <img
            src={logo}
            alt={`${SITE_NAME}, ir al inicio`}
            width="211"
            height="18"
            className={styles.logo}
          />
        </Link>

        <FooterLinkList title="Secciones" links={SECTION_LINKS} className={styles.sections} />
        <FooterLinkList title="Portfolio" links={PORTFOLIO_LINKS} className={styles.portfolio} />

        <div className={`${styles.column} ${styles.social}`}>
          <h2 className={styles.columnTitle}>Seguinos</h2>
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
