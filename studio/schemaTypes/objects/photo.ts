import {ImageIcon} from '@sanity/icons/Image'
import {defineField, defineType} from 'sanity'

export const photo = defineType({
  name: 'photo',
  title: 'Photo',
  type: 'image',
  icon: ImageIcon,
  options: {hotspot: true},
  fields: [
    defineField({
      name: 'alt',
      title: 'Alternative text',
      description: 'Describe the photo for people who can’t see it.',
      type: 'string',
      validation: (rule) =>
        rule.custom((alt, context) => {
          const parent = context.parent as {asset?: unknown} | undefined
          return parent?.asset && !alt ? 'Add a short description of the photo' : true
        }),
    }),
  ],
})
