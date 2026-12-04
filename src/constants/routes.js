// Every URL of the site lives here. Use these constants instead of writing paths by hand.
export const ROUTES = {
  HOME: '/',
  SERVICES: '/services',
  CLASSES: '/classes',
  ABOUT: '/about',
  PORTFOLIO: '/portfolio',
  PORTFOLIO_CATEGORY: '/portfolio/:category',
  CONTACT: '/contact',
}

export function getPortfolioCategoryPath(slug) {
  return `${ROUTES.PORTFOLIO}/${slug}`
}
