import { Link } from 'react-router'
import { PORTFOLIO_CATEGORIES } from '../constants/portfolio.js'
import { getPortfolioCategoryPath } from '../constants/routes.js'
import { getPageTitle } from '../constants/site.js'
import editorialsCover from '../assets/img/portfolio/editorials/editorial.webp'
import hairstylesCover from '../assets/img/portfolio/hairstyles/hairstyle.webp'
import socialGlamCover from '../assets/img/portfolio/social-glam/social-glam.webp'
import styles from './PortfolioPage.module.css'

const COVERS = {
  editorials: editorialsCover,
  hairstyles: hairstylesCover,
  'social-glam': socialGlamCover,
}

// Lists the gallery files without loading them (lazy glob), only to count them.
// Gallery photos end in a number (editorial-01.webp); the cover (editorial.webp) doesn't.
const galleryFiles = Object.keys(import.meta.glob('../assets/img/portfolio/*/*.webp'))
  .filter((path) => /-\d+\.webp$/.test(path))

function countPhotos(slug) {
  return galleryFiles.filter((path) => path.includes(`/portfolio/${slug}/`)).length
}

const formatNumber = (number) => String(number).padStart(2, '0')

export default function PortfolioPage() {
  const total = PORTFOLIO_CATEGORIES.length

  return (
    <section>
      <title>{getPageTitle('Portfolio')}</title>
      <h1 className="visually-hidden">Portfolio</h1>

      {/* Each panel sticks under the header, so the next one slides over it while scrolling */}
      <ul className={styles.panels} role="list">
        {PORTFOLIO_CATEGORIES.map((category, index) => (
          <li key={category.slug} className={styles.panel}>
            <Link to={getPortfolioCategoryPath(category.slug)} className={styles.link}>
              <img
                className={styles.image}
                src={COVERS[category.slug]}
                alt=""
                loading={index === 0 ? 'eager' : 'lazy'}
              />
              <div className={styles.content}>
                <span className={styles.number}>
                  {formatNumber(index + 1)} / {formatNumber(total)}
                </span>
                <h2 className={styles.name}>{category.label}</h2>
                <span className={styles.cta}>
                  Ver {countPhotos(category.slug)} fotos <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
