import { Link } from 'react-router'
import { PORTFOLIO_CATEGORIES, getPortfolioPhotos } from '../constants/portfolio.js'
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

const formatNumber = (number) => String(number).padStart(2, '0')

export default function PortfolioPage() {
  return (
    <section className={styles.portfolio} aria-labelledby="portfolio-title">
      <title>{getPageTitle('Portfolio')}</title>
      <div className={styles.inner}>
        {/* Same two-line title as the services page: small italic line over a big pink word */}
        <h1 id="portfolio-title" className={styles.pageTitle}>
          <span className={styles.pageKicker}>mis trabajos</span>
          <span className={styles.pageTitleMain}>portfolio</span>
        </h1>

        {/* One card per category: stacked on phones, three columns from tablet up */}
        <ul className={styles.cards} role="list">
          {PORTFOLIO_CATEGORIES.map((category, index) => (
            <li key={category.slug} className={styles.item}>
              <Link to={getPortfolioCategoryPath(category.slug)} className={styles.link}>
                <div className={styles.media}>
                  <img
                    className={styles.image}
                    src={COVERS[category.slug]}
                    alt=""
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                </div>
                <div className={styles.caption}>
                  <h2 className={styles.name}>
                    <span className={styles.number}>{formatNumber(index + 1)}</span>
                    {category.label}
                  </h2>
                  <span className={styles.cta}>
                    Ver {getPortfolioPhotos(category.slug).length} fotos <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
