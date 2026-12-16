'use client'

import {useState} from 'react'
import type {SectionOf} from '@/lib/sections'
import {Disclosure} from '../Disclosure'
import {Photo} from '../Photo'

type Props = {id: string; section: SectionOf<'neighborhoodsSection'>}

export function Neighborhoods({id, section}: Props) {
  const places = (section.neighborhoods ?? []).filter((place) => place !== null)
  const [openId, setOpenId] = useState<string | null>(places[0]?._id ?? null)

  return (
    <section id={id} className="py-20 sm:py-28">
      <div className="wrap">
        <h2 className="lettering text-heading">{section.heading}</h2>
        {section.intro && <p className="mt-4 max-w-prose text-lg text-ink-soft">{section.intro}</p>}
        <div className="mt-10">
          {places.map((place) => (
            <Disclosure
              key={place._id}
              title={place.name}
              open={openId === place._id}
              onToggle={() => setOpenId(openId === place._id ? null : place._id)}
              titleClassName="lettering text-street"
            >
              <div className="grid gap-8 pb-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
                <p className="max-w-prose text-lg">{place.description}</p>
                {place.photo?.asset && (
                  <div className="relative aspect-[16/9] overflow-hidden rounded-sm bg-mist">
                    <Photo photo={place.photo} sizes="(min-width: 768px) 55vw, 100vw" />
                  </div>
                )}
              </div>
            </Disclosure>
          ))}
        </div>
      </div>
    </section>
  )
}
