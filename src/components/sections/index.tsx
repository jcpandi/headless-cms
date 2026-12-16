import {sectionId, type Section} from '@/lib/sections'
import {About} from './About'
import {Faq} from './Faq'
import {Listings} from './Listings'
import {Neighborhoods} from './Neighborhoods'
import {Process} from './Process'
import {Testimonials} from './Testimonials'

/** Renders the sections an editor has arranged on the landing page, in order. */
export function Sections({sections}: {sections: Section[]}) {
  return sections.map((section) => {
    const id = sectionId(section, sections)
    switch (section._type) {
      case 'listingsSection':
        return <Listings key={section._key} id={id} section={section} />
      case 'aboutSection':
        return <About key={section._key} id={id} section={section} />
      case 'neighborhoodsSection':
        return <Neighborhoods key={section._key} id={id} section={section} />
      case 'processSection':
        return <Process key={section._key} id={id} section={section} />
      case 'testimonialsSection':
        return <Testimonials key={section._key} id={id} section={section} />
      case 'faqSection':
        return <Faq key={section._key} id={id} section={section} />
      default:
        return null
    }
  })
}
