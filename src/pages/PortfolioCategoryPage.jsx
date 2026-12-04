import { useParams } from 'react-router'
import { PagePlaceholder } from '../components/ui/PagePlaceholder.jsx'
import { findPortfolioCategory } from '../constants/portfolio.js'
import NotFoundPage from './NotFoundPage.jsx'

export default function PortfolioCategoryPage() {
  const { category: slug } = useParams()
  const category = findPortfolioCategory(slug)

  // Unknown category in the URL (e.g. /portfolio/abc): show the 404 page
  if (!category) {
    return <NotFoundPage />
  }

  return <PagePlaceholder title={category.label} />
}
