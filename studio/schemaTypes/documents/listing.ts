import {HomeIcon} from '@sanity/icons/Home'
import {defineField, defineType} from 'sanity'

export const LISTING_STATUSES = [
  {title: 'For sale', value: 'forSale'},
  {title: 'Under contract', value: 'underContract'},
  {title: 'Sold', value: 'sold'},
]

export const listing = defineType({
  name: 'listing',
  title: 'Listing',
  type: 'document',
  icon: HomeIcon,
  fields: [
    defineField({
      name: 'address',
      title: 'Street address',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'neighborhood', type: 'reference', to: [{type: 'neighborhood'}]}),
    defineField({
      name: 'status',
      type: 'string',
      options: {list: LISTING_STATUSES, layout: 'radio', direction: 'horizontal'},
      initialValue: 'forSale',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'openHouse',
      description: 'Replaces “For sale” on the sign rider, such as “Open Sunday, 1 to 3 pm”.',
      type: 'string',
      hidden: ({document}) => document?.status !== 'forSale',
      validation: (rule) => rule.max(32),
    }),
    defineField({
      name: 'price',
      title: 'Price in US dollars',
      type: 'number',
      validation: (rule) => rule.required().positive().integer(),
    }),
    defineField({name: 'beds', type: 'number', validation: (rule) => rule.min(0).integer()}),
    defineField({name: 'baths', type: 'number', validation: (rule) => rule.min(0)}),
    defineField({
      name: 'squareFeet',
      type: 'number',
      validation: (rule) => rule.positive().integer(),
    }),
    defineField({
      name: 'photo',
      type: 'photo',
      validation: (rule) => rule.required().assetRequired(),
    }),
    defineField({
      name: 'summary',
      description: 'One or two sentences a buyer would remember.',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(200),
    }),
    defineField({
      name: 'detailsUrl',
      title: 'Link to full listing',
      description: 'Optional: the MLS or brokerage page for this home.',
      type: 'url',
    }),
  ],
  orderings: [
    {title: 'Price, high to low', name: 'priceDesc', by: [{field: 'price', direction: 'desc'}]},
  ],
  preview: {
    select: {title: 'address', status: 'status', price: 'price', media: 'photo'},
    prepare: ({title, status, price, media}) => ({
      title,
      subtitle: [
        LISTING_STATUSES.find((item) => item.value === status)?.title,
        price && `$${Number(price).toLocaleString('en-US')}`,
      ]
        .filter(Boolean)
        .join(', '),
      media,
    }),
  },
})
