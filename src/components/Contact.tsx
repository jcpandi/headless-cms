'use client'

import {startTransition, useActionState, useEffect, useRef, useState} from 'react'
import {sendInquiry, type InquiryState} from '@/app/actions'
import {telHref} from '@/lib/format'
import {onInquire} from '@/lib/inquire'

type ContactProps = {
  heading: string
  intro: string | null
  success: string
  phone: string
  email: string
  officeAddress: string | null
  homes: {id: string; address: string}[]
}

const FIELD =
  'mt-1.5 block w-full rounded-md border-2 border-transparent bg-white px-3.5 py-3 text-ink aria-invalid:border-rider'

export function Contact(props: ContactProps) {
  const [state, action, pending] = useActionState<InquiryState, FormData>(sendInquiry, {
    status: 'idle',
  })
  const [listingId, setListingId] = useState('')
  const result = useRef<HTMLParagraphElement>(null)

  useEffect(() => onInquire(setListingId), [])
  useEffect(() => {
    if (state.status !== 'idle') result.current?.focus()
  }, [state])

  // Submitting by hand stops React from clearing the form when there's an error.
  // The form's own action still works before the page's JavaScript has loaded.
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    startTransition(() => action(data))
  }

  const errors = state.status === 'error' ? state.fields : undefined
  const values = state.status === 'error' ? state.values : undefined

  return (
    <section id="contact" className="on-paint bg-plum py-20 text-white sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="lettering text-heading">{props.heading}</h2>
          {props.intro && <p className="mt-5 max-w-prose text-lg">{props.intro}</p>}
          <address className="mt-10 space-y-2 not-italic">
            <p>
              <a href={telHref(props.phone)} className="link text-2xl font-semibold">
                {props.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${props.email}`} className="link text-lg">
                {props.email}
              </a>
            </p>
            {props.officeAddress && <p className="pt-3 whitespace-pre-line">{props.officeAddress}</p>}
          </address>
        </div>

        {state.status === 'sent' ? (
          <p
            ref={result}
            tabIndex={-1}
            role="status"
            className="self-start rounded-md bg-rider p-6 text-2xl font-bold text-ink"
          >
            {props.success}
          </p>
        ) : (
          <form action={action} onSubmit={submit} noValidate className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" name="name" autoComplete="name" required error={errors?.name} defaultValue={values?.name} />
              <Field label="Phone (optional)" name="phone" type="tel" autoComplete="tel" defaultValue={values?.phone} />
            </div>
            <Field label="Email" name="email" type="email" autoComplete="email" required error={errors?.email} defaultValue={values?.email} />
            {props.homes.length > 0 && (
              <label className="block font-semibold">
                Is this about a home? (optional)
                <select
                  name="listing"
                  value={listingId}
                  onChange={(event) => setListingId(event.target.value)}
                  className={`${FIELD} h-[3.25rem] font-normal`}
                >
                  <option value="">Not a specific one</option>
                  {props.homes.map((home) => (
                    <option key={home.id} value={home.id}>
                      {home.address}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <Field label="Message" name="message" multiline required error={errors?.message} defaultValue={values?.message} />

            {/* Hidden from people; bots tend to fill it in */}
            <div aria-hidden className="absolute -left-[999rem]">
              <label>
                Company
                <input name="company" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            {state.status === 'error' && (
              <p ref={result} tabIndex={-1} role="alert" className="font-semibold text-rider">
                {state.message}
              </p>
            )}
            <button
              type="submit"
              disabled={pending}
              className="rounded-md bg-rider px-6 py-3.5 text-lg font-bold text-ink hover:bg-white disabled:opacity-70"
            >
              {pending ? 'Sending…' : 'Send message'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

type FieldProps = {
  label: string
  name: string
  type?: string
  autoComplete?: string
  required?: boolean
  multiline?: boolean
  error?: string
  defaultValue?: string
}

function Field({label, name, error, multiline, type = 'text', ...rest}: FieldProps) {
  const shared = {
    id: `contact-${name}`,
    name,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `contact-${name}-error` : undefined,
    className: `${FIELD} font-normal`,
    ...rest,
  }
  return (
    <div>
      <label htmlFor={shared.id} className="block font-semibold">
        {label}
      </label>
      {multiline ? <textarea rows={5} {...shared} /> : <input type={type} {...shared} />}
      {error && (
        <p id={`contact-${name}-error`} className="mt-1.5 text-rider">
          {error}
        </p>
      )}
    </div>
  )
}
