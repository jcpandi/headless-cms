import {CommentIcon} from '@sanity/icons/Comment'
import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
import {HomeIcon} from '@sanity/icons/Home'
import {OlistIcon} from '@sanity/icons/Olist'
import {PinIcon} from '@sanity/icons/Pin'
import {UserIcon} from '@sanity/icons/User'
import {defineArrayMember, defineField, defineType} from 'sanity'

const heading = defineField({
  name: 'heading',
  type: 'string',
  validation: (rule) => rule.required().max(80),
})

const intro = defineField({
  name: 'intro',
  title: 'Intro text',
  type: 'text',
  rows: 2,
  validation: (rule) => rule.max(240),
})

export const listingsSection = defineType({
  name: 'listingsSection',
  title: 'Listings',
  type: 'object',
  icon: HomeIcon,
  fields: [
    heading,
    intro,
    defineField({
      name: 'listings',
      description: 'Drag to reorder. The first listing is shown largest.',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'listing'}]})],
      validation: (rule) => rule.required().min(1).unique(),
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title, subtitle: 'Listings'}),
  },
})

export const aboutSection = defineType({
  name: 'aboutSection',
  title: 'About the agent',
  type: 'object',
  icon: UserIcon,
  fields: [
    heading,
    defineField({
      name: 'body',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{title: 'Normal', value: 'normal'}],
          lists: [],
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'photo', type: 'photo', description: 'A portrait works best here.'}),
  ],
  preview: {
    select: {title: 'heading', media: 'photo'},
    prepare: ({title, media}) => ({title, subtitle: 'About the agent', media}),
  },
})

export const neighborhoodsSection = defineType({
  name: 'neighborhoodsSection',
  title: 'Neighborhoods',
  type: 'object',
  icon: PinIcon,
  fields: [
    heading,
    intro,
    defineField({
      name: 'neighborhoods',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'neighborhood'}]})],
      validation: (rule) => rule.required().min(1).unique(),
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title, subtitle: 'Neighborhoods'}),
  },
})

export const processSection = defineType({
  name: 'processSection',
  title: 'How it works',
  type: 'object',
  icon: OlistIcon,
  fields: [
    heading,
    intro,
    defineField({
      name: 'steps',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'step',
          type: 'object',
          fields: [
            defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
            defineField({
              name: 'text',
              type: 'text',
              rows: 3,
              validation: (rule) => rule.required().max(220),
            }),
          ],
        }),
      ],
      validation: (rule) => rule.required().min(2).max(4),
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title, subtitle: 'How it works'}),
  },
})

export const testimonialsSection = defineType({
  name: 'testimonialsSection',
  title: 'Client reviews',
  type: 'object',
  icon: CommentIcon,
  fields: [
    heading,
    defineField({
      name: 'testimonials',
      title: 'Reviews',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'testimonial'}]})],
      validation: (rule) => rule.required().min(1).unique(),
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title, subtitle: 'Client reviews'}),
  },
})

export const faqSection = defineType({
  name: 'faqSection',
  title: 'Questions and answers',
  type: 'object',
  icon: HelpCircleIcon,
  fields: [
    heading,
    defineField({
      name: 'items',
      title: 'Questions',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'faqItem',
          type: 'object',
          fields: [
            defineField({name: 'question', type: 'string', validation: (rule) => rule.required()}),
            defineField({
              name: 'answer',
              type: 'text',
              rows: 4,
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title, subtitle: 'Questions and answers'}),
  },
})
