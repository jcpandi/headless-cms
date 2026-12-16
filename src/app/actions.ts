'use server'

import {randomUUID} from 'node:crypto'
import {client} from '@/sanity/client'

type Values = {name: string; email: string; phone: string; message: string}

export type InquiryState =
  | {status: 'idle'}
  | {status: 'sent'}
  | {
      status: 'error'
      message: string
      fields?: Partial<Record<keyof Values, string>>
      values: Values
    }

const LIMITS: Record<keyof Values, number> = {name: 120, email: 200, phone: 40, message: 4000}

function read(data: FormData, name: string, max: number) {
  const value = data.get(name)
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

/** Saves a contact form message as an "inquiry" document in Sanity. */
export async function sendInquiry(_: InquiryState, data: FormData): Promise<InquiryState> {
  // Honeypot filled in: pretend it worked
  if (read(data, 'company', 10)) return {status: 'sent'}

  const values: Values = {
    name: read(data, 'name', LIMITS.name),
    email: read(data, 'email', LIMITS.email),
    phone: read(data, 'phone', LIMITS.phone),
    message: read(data, 'message', LIMITS.message),
  }

  const fields: Partial<Record<keyof Values, string>> = {}
  if (!values.name) fields.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    fields.email = 'Enter an email address, like name@example.com.'
  }
  if (!values.message) fields.message = 'Write a short message.'
  if (Object.keys(fields).length > 0) {
    return {status: 'error', message: 'Check the highlighted fields.', fields, values}
  }

  const token = process.env.SANITY_API_WRITE_TOKEN
  if (!token) {
    console.error('Contact form: SANITY_API_WRITE_TOKEN is not set, so the inquiry was not saved.')
    return {
      status: 'error',
      message: 'This form can’t send messages right now. Please call or email instead.',
      values,
    }
  }

  const listing = read(data, 'listing', 128)

  try {
    await client.withConfig({token, useCdn: false, stega: false}).create({
      // The dot keeps this document private: public queries can't see dotted IDs.
      _id: `inquiry.${randomUUID()}`,
      _type: 'inquiry',
      answered: false,
      ...values,
      ...(/^[\w-]+$/.test(listing) && {
        listing: {_type: 'reference', _ref: listing, _weak: true},
      }),
      submittedAt: new Date().toISOString(),
    })
    return {status: 'sent'}
  } catch (error) {
    console.error('Contact form: could not save the inquiry.', error)
    return {
      status: 'error',
      message: 'Your message wasn’t sent. Try again in a minute, or call or email instead.',
      values,
    }
  }
}
