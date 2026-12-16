import {CogIcon} from '@sanity/icons/Cog'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Agent and site settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'agent', title: 'Agent', default: true},
    {name: 'seo', title: 'Search and sharing'},
  ],
  fields: [
    defineField({
      name: 'agentName',
      type: 'string',
      group: 'agent',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'brokerage', type: 'string', group: 'agent'}),
    defineField({
      name: 'licenseNumber',
      description: 'Shown in the footer, written as it should appear.',
      type: 'string',
      group: 'agent',
    }),
    defineField({
      name: 'phone',
      type: 'string',
      group: 'agent',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'email',
      type: 'string',
      group: 'agent',
      validation: (rule) => rule.required().email(),
    }),
    defineField({name: 'officeAddress', type: 'text', rows: 2, group: 'agent'}),
    defineField({
      name: 'socialLinks',
      type: 'array',
      group: 'agent',
      of: [
        defineArrayMember({
          name: 'socialLink',
          type: 'object',
          fields: [
            defineField({
              name: 'label',
              type: 'string',
              description: 'For example: Instagram',
              validation: (rule) => rule.required(),
            }),
            defineField({name: 'url', type: 'url', validation: (rule) => rule.required()}),
          ],
        }),
      ],
    }),
    defineField({
      name: 'legalNote',
      description: 'Fair housing statement, brokerage disclosures and similar.',
      type: 'text',
      rows: 3,
      group: 'agent',
    }),
    defineField({
      name: 'seoTitle',
      title: 'Page title',
      type: 'string',
      group: 'seo',
      validation: (rule) => [rule.required(), rule.max(60).warning('Search results cut this off')],
    }),
    defineField({
      name: 'seoDescription',
      title: 'Page description',
      type: 'text',
      rows: 3,
      group: 'seo',
      validation: (rule) => rule.max(160).warning('Search results cut this off'),
    }),
    defineField({
      name: 'shareImage',
      description: 'Shown when the page is shared. Uses the hero photo when empty.',
      type: 'image',
      group: 'seo',
      options: {hotspot: true},
    }),
  ],
  preview: {
    select: {subtitle: 'agentName'},
    prepare: ({subtitle}) => ({title: 'Agent and site settings', subtitle}),
  },
})
