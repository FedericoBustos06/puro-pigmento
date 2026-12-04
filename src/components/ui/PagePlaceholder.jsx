import { getPageTitle } from '../../constants/site.js'
import styles from './PagePlaceholder.module.css'

// Temporary content for pages that aren't built yet.
// Remove its usage from each page as the real content is added.
export function PagePlaceholder({ title, pageTitle = title, description = 'Página en construcción.', children }) {
  return (
    <section className={styles.placeholder}>
      <title>{getPageTitle(pageTitle)}</title>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.description}>{description}</p>
      {children}
    </section>
  )
}
