import type {Metadata, Viewport} from 'next'
import {VisualEditing} from 'next-sanity/visual-editing'
import {draftMode} from 'next/headers'
import {createImageUrlBuilder} from '@sanity/image-url'
import {dataset, projectId, siteUrl} from '@/sanity/env'
import {SanityLive, sanityFetch} from '@/sanity/live'
import {SETTINGS_QUERY} from '@/sanity/queries'
import './globals.css'

export async function generateMetadata(): Promise<Metadata> {
  const {data: settings} = await sanityFetch({query: SETTINGS_QUERY, stega: false})
  const title = settings?.seoTitle ?? 'Real estate agent'
  const description = settings?.seoDescription ?? undefined
  const image =
    settings?.shareImage?.asset &&
    createImageUrlBuilder({projectId, dataset})
      .image(settings.shareImage)
      .width(1200)
      .height(630)
      .format('jpg')
      .url()

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {canonical: '/'},
    openGraph: {
      type: 'website',
      title,
      description,
      images: image ? [{url: image, width: 1200, height: 630}] : undefined,
    },
    twitter: {card: 'summary_large_image'},
  }
}

export const viewport: Viewport = {themeColor: '#4a1237'}

export default async function RootLayout({children}: {children: React.ReactNode}) {
  const {isEnabled: isDraft} = await draftMode()

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a
          href="#main"
          className="sr-only z-50 bg-white px-4 py-3 font-semibold focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        {children}
        <SanityLive />
        {isDraft && (
          <>
            <VisualEditing />
            <a
              href="/api/draft-mode/disable"
              className="fixed right-4 bottom-4 z-50 rounded-md bg-ink px-4 py-2 font-semibold text-white"
            >
              Stop previewing drafts
            </a>
          </>
        )}
      </body>
    </html>
  )
}
