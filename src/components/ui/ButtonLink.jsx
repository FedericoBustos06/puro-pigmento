import { Link } from 'react-router'
import styles from './ButtonLink.module.css'

// Internal link that looks like the primary (pink) button
export function ButtonLink({ to, children, className = '' }) {
  return (
    <Link to={to} className={`${styles.button} ${className}`}>
      {children}
    </Link>
  )
}
