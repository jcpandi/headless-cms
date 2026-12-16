import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {defineField, defineType} from 'sanity'

/**
 * Written by the website's contact form (src/app/actions.ts).
 * The site saves these with a dotted ID ("inquiry.<uuid>"), which keeps them
 * unreadable without a token even though the dataset itself is public.
 */
export const inquiry = defineType({
  name: 'inquiry',
  title: 'Inquiry',
  type: 'document',
  icon: EnvelopeIcon,
  liveEdit: true,
  fields: [
    defineField({
      name: 'answered',
      description: 'Turn on once you’ve replied.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({name: 'name', type: 'string', readOnly: true}),
    defineField({name: 'email', type: 'string', readOnly: true}),
    defineField({name: 'phone', type: 'string', readOnly: true}),
    defineField({
      name: 'listing',
      title: 'About this home',
      type: 'reference',
      to: [{type: 'listing'}],
      weak: true,
      readOnly: true,
    }),
    defineField({name: 'message', type: 'text', readOnly: true}),
    defineField({name: 'submittedAt', type: 'datetime', readOnly: true}),
  ],
  preview: {
    select: {name: 'name', message: 'message', answered: 'answered'},
    prepare: ({name, message, answered}) => ({
      title: `${answered ? '✓ ' : ''}${name || 'Unnamed'}`,
      subtitle: message,
    }),
  },
})
