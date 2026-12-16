'use client'

import {stegaClean, type StegaCleaned} from '@sanity/client/stega'
import {useRef, useState} from 'react'
import {formatFacts, formatPrice} from '@/lib/format'
import {Flip, gsap, MOTION_OK, motionAllowed, ScrollTrigger, swing, useGSAP} from '@/lib/gsap'
import {inquireAbout} from '@/lib/inquire'
import type {Home, SectionOf} from '@/lib/sections'
import {Photo} from '../Photo'

type Status = StegaCleaned<Home['status']>

const STATUS: Record<Status, {label: string; rider: string}> = {
  forSale: {label: 'For sale', rider: 'bg-rider text-ink'},
  underContract: {label: 'Under contract', rider: 'bg-white text-plum ring-2 ring-plum ring-inset'},
  sold: {label: 'Sold', rider: 'bg-plum text-white'},
}

export function Listings({id, section}: {id: string; section: SectionOf<'listingsSection'>}) {
  // References to deleted or unpublished listings come back as null.
  const homes = (section.listings ?? []).filter((home) => home !== null)
  const statuses = (Object.keys(STATUS) as Status[]).filter((status) =>
    homes.some((home) => stegaClean(home.status) === status),
  )

  const [filter, setFilter] = useState<Status | 'all'>('all')
  const grid = useRef<HTMLUListElement>(null)
  const before = useRef<{cards: Flip.FlipState; height: number} | null>(null)

  const isVisible = (home: Home) => filter === 'all' || stegaClean(home.status) === filter
  const featuredId = homes.find(isVisible)?._id

  function choose(next: Status | 'all') {
    if (next === filter) return
    if (motionAllowed() && grid.current) {
      before.current = {
        cards: Flip.getState(grid.current.children),
        height: grid.current.offsetHeight,
      }
    }
    setFilter(next)
  }

  // Cards glide to their new places when the filter changes
  useGSAP(
    () => {
      if (!before.current || !grid.current) return
      // Cards leave the layout while they move, so the grid's height is animated too.
      gsap.fromTo(
        grid.current,
        {height: before.current.height},
        {
          height: grid.current.offsetHeight,
          duration: 0.65,
          ease: 'power3.inOut',
          clearProps: 'height',
          overwrite: true,
        },
      )
      Flip.from(before.current.cards, {
        duration: 0.65,
        ease: 'power3.inOut',
        absolute: true,
        onEnter: (cards) => gsap.fromTo(cards, {opacity: 0}, {opacity: 1, duration: 0.4, delay: 0.25}),
        onLeave: (cards) => gsap.to(cards, {opacity: 0, duration: 0.2}),
        onComplete: () => {
          gsap.set(grid.current!.children, {clearProps: 'opacity'})
          ScrollTrigger.refresh()
        },
      })
      before.current = null
    },
    {scope: grid, dependencies: [filter]},
  )

  // Riders swing as each photo scrolls into view
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        ScrollTrigger.batch('[data-rider]', {
          start: 'top 88%',
          once: true,
          onEnter: (riders) => riders.forEach((rider, i) => swing(rider, 9).delay(i * 0.12)),
        })
      })
    },
    {scope: grid},
  )

  return (
    <section id={id} className="py-20 sm:py-28">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <div className="max-w-2xl">
            <h2 className="lettering text-heading">{section.heading}</h2>
            {section.intro && <p className="mt-4 text-lg text-ink-soft">{section.intro}</p>}
          </div>
          {statuses.length > 1 && (
            <div role="group" aria-label="Filter homes by status" className="flex flex-wrap gap-2">
              {(['all', ...statuses] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  aria-pressed={filter === status}
                  onClick={() => choose(status)}
                  className="rounded-md bg-mist px-4 py-2.5 text-base font-semibold hover:bg-ink/15 aria-pressed:bg-plum aria-pressed:text-white"
                >
                  {status === 'all' ? 'All' : STATUS[status].label}
                </button>
              ))}
            </div>
          )}
        </div>

        <ul ref={grid} className="relative mt-12 grid content-start gap-x-8 gap-y-14 md:grid-cols-2">
          {homes.map((home) => (
            <ListingCard
              key={home._id}
              home={home}
              hidden={!isVisible(home)}
              featured={home._id === featuredId}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}

function ListingCard({home, hidden, featured}: {home: Home; hidden: boolean; featured: boolean}) {
  // A draft in preview may not have a status yet
  const status = stegaClean(home.status) ?? 'forSale'
  const facts = formatFacts(home)

  return (
    <li
      hidden={hidden}
      className={
        featured ? 'md:col-span-2 md:grid md:grid-cols-[2fr_1fr] md:items-end md:gap-x-8 md:pb-10' : ''
      }
    >
      <div className="relative">
        <div
          className={`relative overflow-hidden rounded-sm bg-mist ${featured ? 'aspect-[4/3] md:aspect-[16/10]' : 'aspect-[4/3]'}`}
        >
          <Photo
            photo={home.photo}
            sizes={
              featured ? '(min-width: 768px) 66vw, 100vw' : '(min-width: 768px) 50vw, 100vw'
            }
          />
        </div>
        {/* Sign rider, hung from the bottom edge of the photo */}
        <div data-rider className="absolute top-full left-5 origin-[50%_0]">
          <div aria-hidden className="flex h-2.5 justify-between px-4">
            <span className="w-[3px] bg-ink" />
            <span className="w-[3px] bg-ink" />
          </div>
          <p className={`rounded-sm px-4 py-1.5 font-bold whitespace-nowrap ${STATUS[status].rider}`}>
            {status === 'forSale' && home.openHouse ? home.openHouse : STATUS[status].label}
          </p>
        </div>
      </div>

      <div className={featured ? 'pt-18 md:pt-0' : 'pt-18'}>
        <h3 className="lettering text-2xl">{home.address}</h3>
        {home.neighborhood && <p className="mt-1 text-ink-soft">{home.neighborhood}</p>}
        <p className="mt-3 text-xl font-semibold">{formatPrice(home.price)}</p>
        {facts && <p>{facts}</p>}
        {home.summary && <p className="mt-3 max-w-prose text-ink-soft">{home.summary}</p>}
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-plum">
          {status !== 'sold' && (
            <a href="#contact" onClick={() => inquireAbout(home._id)} className="link py-1">
              Ask about this home
              <span className="sr-only"> at {home.address}</span>
            </a>
          )}
          {home.detailsUrl && (
            <a href={stegaClean(home.detailsUrl)} target="_blank" rel="noreferrer" className="link py-1">
              See the full listing
              <span className="sr-only"> for {home.address} (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </li>
  )
}
