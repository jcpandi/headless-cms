import {defineEnableDraftMode} from 'next-sanity/draft-mode'
import {client} from '@/sanity/client'

const token = process.env.SANITY_API_READ_TOKEN

// Called by the Studio's Presentation tool, which sends a secret this checks.
export const GET = token
  ? defineEnableDraftMode({client: client.withConfig({token})}).GET
  : () =>
      new Response('Set SANITY_API_READ_TOKEN in web/.env.local to preview drafts.', {status: 501})
