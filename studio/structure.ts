import {CogIcon} from '@sanity/icons/Cog'
import {CommentIcon} from '@sanity/icons/Comment'
import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {HomeIcon} from '@sanity/icons/Home'
import {MasterDetailIcon} from '@sanity/icons/MasterDetail'
import {PinIcon} from '@sanity/icons/Pin'
import type {StructureResolver} from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .id('root')
    .title('Content')
    .items([
      S.listItem().singleton('landingPage').title('Landing page').icon(MasterDetailIcon),
      S.listItem().singleton('siteSettings').title('Agent and site settings').icon(CogIcon),
      S.divider(),
      S.documentTypeListItem('listing').title('Listings').icon(HomeIcon),
      S.documentTypeListItem('neighborhood').title('Neighborhoods').icon(PinIcon),
      S.documentTypeListItem('testimonial').title('Client reviews').icon(CommentIcon),
      S.divider(),
      S.listItem()
        .id('inquiries')
        .title('Inquiries')
        .icon(EnvelopeIcon)
        .child(
          S.documentTypeList('inquiry')
            .title('Inquiries')
            .defaultOrdering([{field: 'submittedAt', direction: 'desc'}]),
        ),
    ])
