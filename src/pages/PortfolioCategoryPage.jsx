import { useState } from 'react'
import { NavLink, useParams } from 'react-router'
import { Lightbox } from '../components/ui/Lightbox.jsx'
import {
  PORTFOLIO_CATEGORIES,
  findPortfolioCategory,
  getPortfolioPhotos,
} from '../constants/portfolio.js'
import { getPortfolioCategoryPath } from '../constants/routes.js'
import { getPageTitle } from '../constants/site.js'
import NotFoundPage from './NotFoundPage.jsx'
import styles from './PortfolioCategoryPage.module.css'

export default function PortfolioCategoryPage() {
  const { category: slug } = useParams()
  const category = findPortfolioCategory(slug)
  // Index of the photo open in the viewer, or null when it's closed
  const [openIndex, setOpenIndex] = useState(null)

  // A different category (the chips) starts with the viewer closed: reset during render,
  // the way React recommends for state that depends on a prop or the URL
  const [shownSlug, setShownSlug] = useState(slug)
  if (slug !== shownSlug) {
    setShownSlug(slug)
    setOpenIndex(null)
  }

  // Unknown category in the URL (e.g. /portfolio/abc): show the 404 page
  if (!category) {
    return <NotFoundPage />
  }

  const urls = getPortfolioPhotos(category.slug)
  const photos = urls.map((src, index) => ({
    src,
    alt: `${category.photoAlt}, foto ${index + 1} de ${urls.length}`,
  }))

  return (
    <section className={styles.gallery} aria-labelledby="gallery-title">
      <title>{getPageTitle(`Portfolio: ${category.label}`)}</title>

      {/* Same two-line title as the portfolio page */}
      <h1 id="gallery-title" className={styles.pageTitle}>
        <span className={styles.pageKicker}>portfolio</span>
        <span className={styles.pageTitleMain}>{category.label.toLowerCase()}</span>
      </h1>

      {/* Jump between categories without going back */}
      <nav className={styles.chips} aria-label="Categorías del portfolio">
        <ul className={styles.chipList} role="list">
          {PORTFOLIO_CATEGORIES.map((item) => (
            <li key={item.slug}>
              <NavLink
                to={getPortfolioCategoryPath(item.slug)}
                className={({ isActive }) => `${styles.chip} ${isActive ? styles.isActive : ''}`}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Masonry: CSS columns keep each photo's own proportions */}
      <ul className={styles.photos} role="list">
        {photos.map((photo, index) => (
          <li key={photo.src} className={styles.photoItem}>
            <button
              type="button"
              className={styles.photoButton}
              onClick={() => setOpenIndex(index)}
              aria-label={`Ver en grande: ${photo.alt}`}
            >
              <img
                className={styles.photo}
                src={photo.src}
                alt=""
                loading={index < 4 ? 'eager' : 'lazy'}
              />
            </button>
          </li>
        ))}
      </ul>

      {openIndex !== null && (
        <Lightbox
          photos={photos}
          index={openIndex}
          onIndexChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
          title={category.label}
        />
      )}
    </section>
  )
}
