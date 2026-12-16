import {MasterDetailIcon} from '@sanity/icons/MasterDetail'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const landingPage = defineType({
  name: 'landingPage',
  title: 'Landing page',
  type: 'document',
  icon: MasterDetailIcon,
  groups: [
    {name: 'hero', title: 'Yard sign (top)', default: true},
    {name: 'sections', title: 'Sections'},
    {name: 'contact', title: 'Contact form'},
  ],
  fields: [
    defineField({
      name: 'headline',
      description: 'Painted on the yard sign. Short lines read best.',
      type: 'string',
      group: 'hero',
      validation: (rule) => rule.required().max(60),
    }),
    defineField({
      name: 'heroPhoto',
      title: 'Background photo',
      description:
        'A house with a lawn in front suits the sign. The sign covers the left side on desktop.',
      type: 'photo',
      group: 'hero',
      validation: (rule) => rule.required().assetRequired(),
    }),
    defineField({
      name: 'buttonLabel',
      description: 'The button scrolls to the first section below.',
      type: 'string',
      group: 'hero',
      validation: (rule) => rule.required().max(28),
    }),
    defineField({
      name: 'rider',
      title: 'Sign rider',
      description:
        'The small strip hanging under the sign, such as “Open house Sunday, 1 to 3 pm”. Leave empty to take it down.',
      type: 'string',
      group: 'hero',
      validation: (rule) => rule.max(36),
    }),
    defineField({
      name: 'sections',
      description: 'Add, remove or drag to reorder. The menu at the top of the site follows along.',
      type: 'array',
      group: 'sections',
      of: [
        defineArrayMember({type: 'listingsSection'}),
        defineArrayMember({type: 'aboutSection'}),
        defineArrayMember({type: 'neighborhoodsSection'}),
        defineArrayMember({type: 'processSection'}),
        defineArrayMember({type: 'testimonialsSection'}),
        defineArrayMember({type: 'faqSection'}),
      ],
    }),
    defineField({
      name: 'contactHeading',
      type: 'string',
      group: 'contact',
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: 'contactIntro',
      type: 'text',
      rows: 3,
      group: 'contact',
      validation: (rule) => rule.max(240),
    }),
    defineField({
      name: 'contactSuccess',
      title: 'Message after sending',
      type: 'string',
      group: 'contact',
      validation: (rule) => rule.required().max(160),
    }),
  ],
  preview: {prepare: () => ({title: 'Landing page'})},
})
