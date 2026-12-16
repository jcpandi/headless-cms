'use client'

import {PortableText} from 'next-sanity'
import {useRef} from 'react'
import {gsap, MOTION_OK, useGSAP} from '@/lib/gsap'
import type {SectionOf} from '@/lib/sections'
import {Photo} from '../Photo'

export function About({id, section}: {id: string; section: SectionOf<'aboutSection'>}) {
  const frame = useRef<HTMLDivElement>(null)
  const hasPhoto = Boolean(section.photo?.asset)

  // The photo drifts inside its frame as the page moves past
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          '[data-drift]',
          {yPercent: -6},
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {trigger: frame.current, start: 'top bottom', end: 'bottom top', scrub: true},
          },
        )
      })
    },
    {scope: frame},
  )

  return (
    <section id={id} className="bg-mist py-20 sm:py-28">
      <div className={`wrap grid items-center gap-12 ${hasPhoto ? 'md:grid-cols-2 lg:gap-20' : ''}`}>
        <div>
          <h2 className="lettering text-heading">{section.heading}</h2>
          <div className="mt-6 max-w-prose space-y-5 text-lg">
            <PortableText value={section.body ?? []} />
          </div>
        </div>
        {hasPhoto && (
          <div ref={frame} className="relative aspect-[4/5] max-h-[40rem] w-full overflow-hidden rounded-sm">
            <div data-drift className="absolute inset-x-0 -inset-y-[8%]">
              <Photo photo={section.photo} sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
