import { AboutSection } from '../components/sections/AboutSection.jsx'
import { BusinessSection } from '../components/sections/BusinessSection.jsx'
import { ContactSection } from '../components/sections/ContactSection.jsx'
import { DigitalServicesSection } from '../components/sections/DigitalServicesSection.jsx'
import { HeroSection } from '../components/sections/HeroSection.jsx'
import { getPageTitle } from '../constants/site.js'

export default function HomePage() {
  return (
    <>
      <title>{getPageTitle()}</title>
      <HeroSection />
      <AboutSection />
      <BusinessSection />
      <DigitalServicesSection />
      <ContactSection />
    </>
  )
}
