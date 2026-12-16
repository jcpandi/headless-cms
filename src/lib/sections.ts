import type {StegaBranded} from '@sanity/client/stega'
import type {LANDING_PAGE_QUERY_RESULT} from '@/sanity/types'

/**
 * In draft mode strings carry invisible click-to-edit data ("stega"), which the
 * branded types flag. Run stegaClean() on a string before comparing it.
 */
export type LandingPage = NonNullable<StegaBranded<LANDING_PAGE_QUERY_RESULT>>
export type Section = NonNullable<LandingPage['sections']>[number]
export type SectionOf<T extends Section['_type']> = Extract<Section, {_type: T}>
export type Home = SectionOf<'listingsSection'>['listings'][number]

const NAV: Record<Section['_type'], {id: string; label: string}> = {
  listingsSection: {id: 'homes', label: 'Homes'},
  aboutSection: {id: 'about', label: 'About'},
  neighborhoodsSection: {id: 'neighborhoods', label: 'Neighborhoods'},
  processSection: {id: 'how-it-works', label: 'How it works'},
  testimonialsSection: {id: 'reviews', label: 'Reviews'},
  faqSection: {id: 'questions', label: 'Questions'},
}

/** Anchor for a section. A second section of the same type gets its key appended. */
export function sectionId(section: Section, all: Section[]) {
  const {id} = NAV[section._type]
  const first = all.find((item) => item._type === section._type)
  return first?._key === section._key ? id : `${id}-${section._key}`
}

/** Menu links follow whatever sections the editor has added, in their order. */
export function navLinks(sections: Section[]) {
  return sections
    .filter((section, index) => sections.findIndex((s) => s._type === section._type) === index)
    .map((section) => ({href: `#${NAV[section._type].id}`, label: NAV[section._type].label}))
}
