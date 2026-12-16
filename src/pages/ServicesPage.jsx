import { ClassesTeaserSection } from '../components/sections/ClassesTeaserSection.jsx'
import { FashionServicesSection } from '../components/sections/FashionServicesSection.jsx'
import { SocialServicesSection } from '../components/sections/SocialServicesSection.jsx'
import { getPageTitle } from '../constants/site.js'

export default function ServicesPage() {
  return (
    <>
      <title>{getPageTitle('Servicios')}</title>
      <SocialServicesSection />
      <FashionServicesSection />
      <ClassesTeaserSection />
    </>
  )
}
