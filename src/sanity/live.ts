import 'server-only'
import {defineLive} from 'next-sanity/live'
import {client} from './client'

export const {sanityFetch, SanityLive} = defineLive({
  client,
  // Only needed to preview drafts. Published content is read without a token.
  serverToken: process.env.SANITY_API_READ_TOKEN || false,
  // Keeps the token on the server; browsers never receive it.
  browserToken: false,
})
