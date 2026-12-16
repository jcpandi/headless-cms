import {Contact} from '@/components/Contact'
import {Footer} from '@/components/Footer'
import {Header} from '@/components/Header'
import {Hero} from '@/components/Hero'
import {Sections} from '@/components/sections'
import {navLinks} from '@/lib/sections'
import {siteUrl} from '@/sanity/env'
import {sanityFetch} from '@/sanity/live'
import {LANDING_PAGE_QUERY, SETTINGS_QUERY} from '@/sanity/queries'

export default async function Page() {
  const [{data: page}, {data: settings}] = await Promise.all([
    sanityFetch({query: LANDING_PAGE_QUERY}),
    sanityFetch({query: SETTINGS_QUERY}),
  ])

  if (!page || !settings) return <NotPublished />

  const sections = page.sections ?? []
  const links = navLinks(sections)
  const homes = sections
    .flatMap((section) => (section._type === 'listingsSection' ? (section.listings ?? []) : []))
    .filter((home) => home !== null)
    .map((home) => ({id: home._id, address: home.address}))

  return (
    <>
      <Header
        agentName={settings.agentName}
        brokerage={settings.brokerage}
        phone={settings.phone}
        links={links}
      />
      <main id="main">
        <Hero
          headline={page.headline}
          heroPhoto={page.heroPhoto}
          buttonLabel={page.buttonLabel}
          rider={page.rider}
          phone={settings.phone}
          buttonHref={links[0]?.href ?? '#contact'}
        />
        <Sections sections={sections} />
        <Contact
          heading={page.contactHeading}
          intro={page.contactIntro}
          success={page.contactSuccess}
          phone={settings.phone}
          email={settings.email}
          officeAddress={settings.officeAddress}
          homes={homes}
        />
      </main>
      <Footer settings={settings} />
      <StructuredData />
    </>
  )
}

/** Tells search engines who this is. Fetched without stega so it stays clean in draft mode. */
async function StructuredData() {
  const {data: settings} = await sanityFetch({query: SETTINGS_QUERY, stega: false})
  if (!settings) return null

  const json = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: settings.agentName,
    url: siteUrl,
    telephone: settings.phone,
    email: settings.email,
    address: settings.officeAddress ?? undefined,
    parentOrganization: settings.brokerage
      ? {'@type': 'Organization', name: settings.brokerage}
      : undefined,
    sameAs: settings.socialLinks?.map((social) => social.url),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{__html: JSON.stringify(json).replace(/</g, '\\u003c')}}
    />
  )
}

function NotPublished() {
  return (
    <main id="main" className="wrap flex min-h-svh max-w-prose flex-col justify-center">
      <h1 className="lettering text-heading">Nothing published yet</h1>
      <p className="mt-4 text-lg">
        Publish “Landing page” and “Agent and site settings” in the Studio, or run{' '}
        <code>npm run setup</code> to load the sample content.
      </p>
    </main>
  )
}
