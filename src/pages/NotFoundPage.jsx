import { Link } from 'react-router'
import { PagePlaceholder } from '../components/ui/PagePlaceholder.jsx'
import { ROUTES } from '../constants/routes.js'
import styles from './NotFoundPage.module.css'

export default function NotFoundPage() {
  return (
    <PagePlaceholder
      title="Página no encontrada"
      description="La página que buscás no existe o cambió de dirección."
    >
      <Link to={ROUTES.HOME} className={styles.homeLink}>
        Volver al inicio
      </Link>
    </PagePlaceholder>
  )
}
