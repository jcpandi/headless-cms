'use client'

import {useRef} from 'react'
import {gsap, MOTION_OK, useGSAP} from '@/lib/gsap'
import type {SectionOf} from '@/lib/sections'

const COLUMNS: Record<number, string> = {2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4'}

export function Process({id, section}: {id: string; section: SectionOf<'processSection'>}) {
  const road = useRef<HTMLDivElement>(null)
  const steps = section.steps ?? []

  // Paint the centre line from left to right with the scroll
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          '[data-line]',
          {clipPath: 'inset(0 100% 0 0)'},
          {
            clipPath: 'inset(0 0% 0 0)',
            ease: 'none',
            scrollTrigger: {trigger: road.current, start: 'top 90%', end: 'top 35%', scrub: 0.6},
          },
        )
      })
    },
    {scope: road},
  )

  return (
    <section id={id} className="pb-20 sm:pb-28">
      <div className="wrap">
        <h2 className="lettering text-heading">{section.heading}</h2>
        {section.intro && <p className="mt-4 max-w-prose text-lg text-ink-soft">{section.intro}</p>}
      </div>
      <div ref={road} aria-hidden className="mt-12 flex h-16 items-center bg-asphalt">
        <div data-line className="road-line h-1.5 w-full" />
      </div>
      <ol className={`wrap mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 ${COLUMNS[steps.length] ?? ''}`}>
        {steps.map((step, index) => (
          <li key={step._key}>
            <h3 className="lettering text-2xl">
              {index + 1}. {step.title}
            </h3>
            <p className="mt-3 max-w-prose">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
