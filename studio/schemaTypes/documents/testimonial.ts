import {CommentIcon} from '@sanity/icons/Comment'
import {defineField, defineType} from 'sanity'

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Client review',
  type: 'document',
  icon: CommentIcon,
  fields: [
    defineField({
      name: 'quote',
      type: 'text',
      rows: 4,
      description: 'The client’s own words, used with their permission.',
      validation: (rule) => rule.required().max(400),
    }),
    defineField({name: 'clientName', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'context',
      description: 'For example: Sold in Hyde Park, 2026',
      type: 'string',
    }),
  ],
  preview: {select: {title: 'clientName', subtitle: 'quote'}},
})
