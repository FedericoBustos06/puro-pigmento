import { ClassesTeaserSection } from '../components/sections/ClassesTeaserSection.jsx'
import { ServiceCardsSection } from '../components/sections/ServiceCardsSection.jsx'
import { getPageTitle } from '../constants/site.js'
import styles from './ServicesPage.module.css'

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <title>{getPageTitle('Servicios')}</title>
      <ServiceCardsSection />
      <ClassesTeaserSection />
    </div>
  )
}
