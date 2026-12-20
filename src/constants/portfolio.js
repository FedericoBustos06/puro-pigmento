// Portfolio categories. `slug` is used in the URL and matches the folder in assets/img/portfolio.
// `photoAlt` starts the alt text of every photo in the gallery ("Maquillaje editorial, foto 3 de 39").
export const PORTFOLIO_CATEGORIES = [
  { slug: 'editorials', label: 'Editoriales', photoAlt: 'Maquillaje editorial' },
  { slug: 'hairstyles', label: 'Peinados', photoAlt: 'Peinado' },
  { slug: 'social-glam', label: 'Social glam', photoAlt: 'Maquillaje social' },
]

export function findPortfolioCategory(slug) {
  return PORTFOLIO_CATEGORIES.find((category) => category.slug === slug)
}

/*
 * Every gallery photo, found by Vite at build time. `eager` + `import: 'default'` gives
 * only the final URLs (strings), not the images: the browser downloads each one when
 * its <img> needs it. Gallery photos end in a number (editorial-01.webp); the cover
 * (editorial.webp) doesn't, so it's left out. Adding a photo to a folder is enough.
 */
const PHOTO_URLS = import.meta.glob('../assets/img/portfolio/*/*-[0-9][0-9].webp', {
  eager: true,
  import: 'default',
})

// Photos of one category, in file order (01, 02…)
export function getPortfolioPhotos(slug) {
  return Object.keys(PHOTO_URLS)
    .filter((path) => path.includes(`/portfolio/${slug}/`))
    .sort()
    .map((path) => PHOTO_URLS[path])
}
