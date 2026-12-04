import { ROUTES } from './routes.js'

// Main site navigation, shared by the Header and the Footer
export const NAV_LINKS = [
  { to: ROUTES.SERVICES, label: 'Servicios' },
  { to: ROUTES.CLASSES, label: 'Clases' },
  { to: ROUTES.ABOUT, label: 'Sobre mí' },
  { to: ROUTES.PORTFOLIO, label: 'Portfolio' },
]

// Highlighted as a call to action
export const CONTACT_LINK = { to: ROUTES.CONTACT, label: 'Contacto' }
