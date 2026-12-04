// Portfolio categories. `slug` is used in the URL and matches the folder in assets/img/portfolio.
export const PORTFOLIO_CATEGORIES = [
  { slug: 'editorials', label: 'Editoriales' },
  { slug: 'hairstyles', label: 'Peinados' },
  { slug: 'social-glam', label: 'Social glam' },
]

export function findPortfolioCategory(slug) {
  return PORTFOLIO_CATEGORIES.find((category) => category.slug === slug)
}
