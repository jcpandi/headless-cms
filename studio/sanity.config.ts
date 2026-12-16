import {visionTool} from '@sanity/vision'
import {defineConfig} from 'sanity'
import {defineDocuments, defineLocations, presentationTool} from 'sanity/presentation'
import {structureTool} from 'sanity/structure'

import {dataset, previewUrl, projectId} from './env'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'

const onLandingPage = defineLocations({
  locations: [{title: 'Landing page', href: '/'}],
})

export default defineConfig({
  name: 'default',
  title: 'Agent landing page',
  projectId,
  dataset,
  schema: {types: schemaTypes},
  document: {
    // One fixed document each: no "create new", no "duplicate".
    singletons: ['landingPage', 'siteSettings'],
    // Inquiries come from the website form, so they can't be created by hand.
    newDocumentOptions: (prev) => prev.filter((item) => item.templateId !== 'inquiry'),
  },
  plugins: [
    structureTool({structure}),
    presentationTool({
      previewUrl: {
        initial: previewUrl,
        previewMode: {enable: '/api/draft-mode/enable'},
      },
      resolve: {
        mainDocuments: defineDocuments([{route: '/', type: 'landingPage'}]),
        locations: {
          landingPage: onLandingPage,
          siteSettings: onLandingPage,
          listing: onLandingPage,
          neighborhood: onLandingPage,
          testimonial: onLandingPage,
        },
      },
    }),
    visionTool(),
  ],
})
