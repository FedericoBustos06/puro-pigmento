import { ClassesTeaserSection } from '../components/sections/ClassesTeaserSection.jsx'
import { ServiceTabsSection } from '../components/sections/ServiceTabsSection.jsx'
import { getPageTitle } from '../constants/site.js'
import styles from './ServicesPage.module.css'

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <title>{getPageTitle('Servicios')}</title>
      <ServiceTabsSection />
      <ClassesTeaserSection />
    </div>
  )
}
