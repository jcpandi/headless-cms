import {PinIcon} from '@sanity/icons/Pin'
import {defineField, defineType} from 'sanity'

export const neighborhood = defineType({
  name: 'neighborhood',
  title: 'Neighborhood',
  type: 'document',
  icon: PinIcon,
  fields: [
    defineField({name: 'name', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'description',
      description: 'What it’s like to live there. Describe places, not the people who live there.',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required().max(320),
    }),
    defineField({name: 'photo', type: 'photo'}),
  ],
  preview: {select: {title: 'name', subtitle: 'description', media: 'photo'}},
})
