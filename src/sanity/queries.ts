import {defineQuery} from 'next-sanity'

export const SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings" && _id == "siteSettings"][0]{
    agentName, brokerage, licenseNumber, phone, email, officeAddress,
    socialLinks[]{_key, label, url},
    legalNote, seoTitle, seoDescription,
    "shareImage": coalesce(shareImage, *[_type == "landingPage" && _id == "landingPage"][0].heroPhoto){asset, hotspot, crop}
  }
`)

export const LANDING_PAGE_QUERY = defineQuery(`
  *[_type == "landingPage" && _id == "landingPage"][0]{
    _id,
    headline, buttonLabel, rider,
    heroPhoto{alt, hotspot, crop, asset->{_id, metadata{lqip, dimensions{width, height}}}},
    contactHeading, contactIntro, contactSuccess,
    sections[]{
      _key,
      _type,
      _type == "listingsSection" => {
        heading, intro,
        "listings": listings[]->{
          _id, address, status, openHouse, price, beds, baths, squareFeet, summary, detailsUrl,
          "neighborhood": neighborhood->name,
          photo{alt, hotspot, crop, asset->{_id, metadata{lqip, dimensions{width, height}}}}
        }
      },
      _type == "aboutSection" => {
        heading, body,
        photo{alt, hotspot, crop, asset->{_id, metadata{lqip, dimensions{width, height}}}}
      },
      _type == "neighborhoodsSection" => {
        heading, intro,
        "neighborhoods": neighborhoods[]->{
          _id, name, description,
          photo{alt, hotspot, crop, asset->{_id, metadata{lqip, dimensions{width, height}}}}
        }
      },
      _type == "processSection" => {
        heading, intro, steps[]{_key, title, text}
      },
      _type == "testimonialsSection" => {
        heading,
        "testimonials": testimonials[]->{_id, quote, clientName, context}
      },
      _type == "faqSection" => {
        heading, items[]{_key, question, answer}
      }
    }
  }
`)
