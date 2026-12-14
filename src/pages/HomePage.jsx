import { BusinessSection } from '../components/sections/BusinessSection.jsx'
import { DigitalServicesSection } from '../components/sections/DigitalServicesSection.jsx'
import { HeroSection } from '../components/sections/HeroSection.jsx'
import { getPageTitle } from '../constants/site.js'

export default function HomePage() {
  return (
    <>
      <title>{getPageTitle()}</title>
      <HeroSection />
      <BusinessSection />
      <DigitalServicesSection />
    </>
  )
}
