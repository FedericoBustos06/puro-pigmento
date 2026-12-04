import { Link } from 'react-router'
import { PagePlaceholder } from '../components/ui/PagePlaceholder.jsx'
import { PORTFOLIO_CATEGORIES } from '../constants/portfolio.js'
import { getPortfolioCategoryPath } from '../constants/routes.js'
import styles from './PortfolioPage.module.css'

export default function PortfolioPage() {
  return (
    <PagePlaceholder title="Portfolio">
      <ul className={styles.categoryList} role="list">
        {PORTFOLIO_CATEGORIES.map((category) => (
          <li key={category.slug}>
            <Link to={getPortfolioCategoryPath(category.slug)} className={styles.categoryLink}>
              {category.label}
            </Link>
          </li>
        ))}
      </ul>
    </PagePlaceholder>
  )
}
