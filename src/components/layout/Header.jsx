import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import logo from '../../assets/img/header/logo.svg'
import { CONTACT_LINK, NAV_LINKS } from '../../constants/navigation.js'
import { ROUTES } from '../../constants/routes.js'
import { useIsScrolled } from '../../hooks/useIsScrolled.js'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import styles from './Header.module.css'

// Must match the desktop breakpoint in styles/tokens.css
const DESKTOP_QUERY = '(min-width: 64rem)'
const SCROLL_THRESHOLD = 24
// Pages with a light background: the floating logo needs a dark pill to stay readable
const LIGHT_PAGES = [ROUTES.SERVICES]

export function Header() {
  const { pathname } = useLocation()
  const isScrolled = useIsScrolled(SCROLL_THRESHOLD)
  const isDesktop = useMediaQuery(DESKTOP_QUERY)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [lastPathname, setLastPathname] = useState(pathname)
  const menuId = useId()
  const menuButtonRef = useRef(null)

  // Close the menu when the page changes (also covers the browser back button)
  // or when the screen grows to desktop size, where the menu is always visible.
  if (pathname !== lastPathname) {
    setLastPathname(pathname)
    setIsMenuOpen(false)
  }
  if (isDesktop && isMenuOpen) {
    setIsMenuOpen(false)
  }

  // Lock the page scroll behind the open menu
  useEffect(() => {
    if (!isMenuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isMenuOpen])

  // Close the menu with the Escape key and return focus to the menu button
  useEffect(() => {
    if (!isMenuOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)
  const toggleMenu = () => setIsMenuOpen((isOpen) => !isOpen)

  // On the home page the header starts transparent, over the hero image
  const isTransparent = pathname === ROUTES.HOME && !isScrolled && !isMenuOpen
  // Otherwise the bar floats below the top edge, with the navigation in a dark pill.
  // The open menu needs a solid full-width bar, so it never floats.
  const isFloating = !isTransparent && !isMenuOpen

  const headerClassName = [
    styles.header,
    isTransparent && styles.isTransparent,
    isFloating && styles.isFloating,
    isMenuOpen && styles.isMenuOpen,
    LIGHT_PAGES.includes(pathname) && styles.isOnLightPage,
  ]
    .filter(Boolean)
    .join(' ')

  const getNavLinkClassName = ({ isActive }) =>
    isActive ? `${styles.navLink} ${styles.isActive}` : styles.navLink

  return (
    <header className={headerClassName}>
      <a href="#main-content" className={styles.skipLink}>
        Saltar al contenido
      </a>

      <div className={styles.bar}>
        <Link to={ROUTES.HOME} className={styles.logoLink} onClick={closeMenu}>
          {/* The logo is drawn with a CSS mask so it can fade to pink; the hidden text names the link */}
          <span className={styles.logo} style={{ '--mask-image': `url("${logo}")` }} aria-hidden="true" />
          <span className="visually-hidden">Puro Pigmento, ir al inicio</span>
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          className={styles.menuButton}
          aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isMenuOpen}
          aria-controls={menuId}
          onClick={toggleMenu}
        >
          <span className={styles.menuIcon} aria-hidden="true" />
        </button>

        <nav id={menuId} className={styles.nav} aria-label="Principal">
          <ul className={styles.navList} role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={getNavLinkClassName} onClick={closeMenu}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <NavLink to={CONTACT_LINK.to} className={styles.contactLink} onClick={closeMenu}>
            {CONTACT_LINK.label}
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
