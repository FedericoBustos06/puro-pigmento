import { AcademySection } from '../components/sections/AcademySection.jsx'
import { ClassPreviewsSection } from '../components/sections/ClassPreviewsSection.jsx'
import { getPageTitle } from '../constants/site.js'

export default function ClassesPage() {
  return (
    <>
      <title>{getPageTitle('Clases')}</title>
      <AcademySection />
      <ClassPreviewsSection />
    </>
  )
}
