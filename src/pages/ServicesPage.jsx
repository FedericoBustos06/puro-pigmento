import { ClassesTeaserSection } from '../components/sections/ClassesTeaserSection.jsx'
import { FashionServicesSection } from '../components/sections/FashionServicesSection.jsx'
import { SocialServicesSection } from '../components/sections/SocialServicesSection.jsx'
import { getPageTitle } from '../constants/site.js'
import styles from './ServicesPage.module.css'

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <title>{getPageTitle('Servicios')}</title>
      <SocialServicesSection />
      <FashionServicesSection />
      <ClassesTeaserSection />
    </div>
  )
}
