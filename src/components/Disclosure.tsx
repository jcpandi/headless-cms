'use client'

import {useId, useRef} from 'react'
import {gsap, motionAllowed, useGSAP} from '@/lib/gsap'

type DisclosureProps = {
  title: string
  open: boolean
  onToggle: () => void
  titleClassName: string
  children: React.ReactNode
}

/** One row of an accordion. The parent decides which row is open. */
export function Disclosure({title, open, onToggle, titleClassName, children}: DisclosureProps) {
  const id = useId()
  const panel = useRef<HTMLDivElement>(null)
  const firstRender = useRef(true)

  useGSAP(
    () => {
      if (firstRender.current) {
        firstRender.current = false
        return
      }
      gsap.to(panel.current, {
        height: open ? 'auto' : 0,
        duration: motionAllowed() ? 0.5 : 0,
        ease: 'power3.inOut',
        overwrite: true,
      })
    },
    {dependencies: [open]},
  )

  // Only the first value matters: GSAP owns the height afterwards.
  const initialHeight = useRef(open ? 'auto' : 0)

  return (
    <div className="border-b-2 border-ink/15">
      <h3>
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className={`group flex w-full items-center justify-between gap-6 py-5 text-left ${titleClassName}`}
        >
          <span className="group-hover:text-plum">{title}</span>
          <span aria-hidden className="relative size-5 shrink-0">
            <span className="absolute top-1/2 left-0 h-[3px] w-full -translate-y-1/2 bg-current" />
            <span
              className={`absolute top-0 left-1/2 h-full w-[3px] -translate-x-1/2 bg-current transition-transform duration-300 motion-reduce:transition-none ${open ? 'scale-y-0' : ''}`}
            />
          </span>
        </button>
      </h3>
      <div
        ref={panel}
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        inert={!open}
        className="overflow-hidden"
        style={{height: initialHeight.current}}
      >
        {children}
      </div>
    </div>
  )
}
