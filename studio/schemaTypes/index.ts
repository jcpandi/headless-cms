import {inquiry} from './documents/inquiry'
import {landingPage} from './documents/landingPage'
import {listing} from './documents/listing'
import {neighborhood} from './documents/neighborhood'
import {siteSettings} from './documents/siteSettings'
import {testimonial} from './documents/testimonial'
import {photo} from './objects/photo'
import {
  aboutSection,
  faqSection,
  listingsSection,
  neighborhoodsSection,
  processSection,
  testimonialsSection,
} from './objects/sections'

export const schemaTypes = [
  // Documents
  landingPage,
  siteSettings,
  listing,
  neighborhood,
  testimonial,
  inquiry,
  // Objects
  photo,
  listingsSection,
  aboutSection,
  neighborhoodsSection,
  processSection,
  testimonialsSection,
  faqSection,
]
