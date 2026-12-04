export const SITE_NAME = 'Puro Pigmento'

// Browser tab title for a page, e.g. "Servicios | Puro Pigmento"
export function getPageTitle(pageName) {
  return pageName ? `${pageName} | ${SITE_NAME}` : SITE_NAME
}
