'use client'

import {useState} from 'react'
import type {SectionOf} from '@/lib/sections'
import {Disclosure} from '../Disclosure'

export function Faq({id, section}: {id: string; section: SectionOf<'faqSection'>}) {
  const [openKey, setOpenKey] = useState<string | null>(null)

  return (
    <section id={id} className="py-20 sm:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <h2 className="lettering text-heading">{section.heading}</h2>
        <div>
          {(section.items ?? []).map((item) => (
            <Disclosure
              key={item._key}
              title={item.question}
              open={openKey === item._key}
              onToggle={() => setOpenKey(openKey === item._key ? null : item._key)}
              titleClassName="text-xl font-bold"
            >
              <p className="max-w-prose pb-6 whitespace-pre-line">{item.answer}</p>
            </Disclosure>
          ))}
        </div>
      </div>
    </section>
  )
}
