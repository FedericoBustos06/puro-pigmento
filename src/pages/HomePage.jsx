import { BusinessSection } from '../components/sections/BusinessSection.jsx'
import { ContactSection } from '../components/sections/ContactSection.jsx'
import { HeroSection } from '../components/sections/HeroSection.jsx'
import { getPageTitle } from '../constants/site.js'

export default function HomePage() {
  return (
    <>
      <title>{getPageTitle()}</title>
      <HeroSection />
      <BusinessSection />
      <ContactSection />
    </>
  )
}
