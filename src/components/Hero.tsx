'use client'

import {useRef} from 'react'
import {telHref} from '@/lib/format'
import {gsap, MOTION_OK, ScrollTrigger, swing, useGSAP} from '@/lib/gsap'
import type {LandingPage} from '@/lib/sections'
import {Photo} from './Photo'

type HeroProps = Pick<LandingPage, 'headline' | 'heroPhoto' | 'buttonLabel' | 'rider'> & {
  phone: string
  buttonHref: string
}

export function Hero({headline, heroPhoto, buttonLabel, rider, phone, buttonHref}: HeroProps) {
  const scope = useRef<HTMLElement>(null)
  const sign = useRef<HTMLDivElement>(null)
  const riderRef = useRef<HTMLDivElement>(null)

  const {contextSafe} = useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const push = (degrees: number) => {
          if (sign.current) swing(sign.current, degrees)
          // The rider hangs from the sign, so it lags behind and swings wider.
          if (riderRef.current) swing(riderRef.current, degrees * 1.6).delay(0.12)
        }

        // A gust on arrival
        const gust = gsap.delayedCall(0.5, push, [5])

        // Quick scrolling rocks the sign
        let lastPush = 0
        ScrollTrigger.create({
          trigger: scope.current,
          start: 'top top',
          end: 'bottom top',
          onUpdate: (self) => {
            const velocity = self.getVelocity()
            const now = performance.now()
            if (Math.abs(velocity) < 500 || now - lastPush < 900) return
            lastPush = now
            push(gsap.utils.clamp(-4, 4, velocity / 400))
          },
        })

        return () => gust.kill()
      })
    },
    {scope},
  )

  const nudge = contextSafe((event: React.PointerEvent) => {
    if (event.pointerType !== 'mouse' || !sign.current || !window.matchMedia(MOTION_OK).matches) {
      return
    }
    if (gsap.isTweening(sign.current)) return
    swing(sign.current, event.movementX >= 0 ? -2.5 : 2.5)
    if (riderRef.current) swing(riderRef.current, event.movementX >= 0 ? -4 : 4).delay(0.1)
  })

  return (
    <section
      ref={scope}
      id="top"
      className="relative h-[calc(100svh-4.5rem)] max-h-[56rem] min-h-[41rem] overflow-hidden bg-lawn"
    >
      <Photo photo={heroPhoto} sizes="100vw" preload />

      <div className="wrap relative h-full">
        <div className="absolute top-10 bottom-0 left-0 w-full max-w-[33rem]">
          {/* Post and arm */}
          <div aria-hidden className="timber absolute top-0 bottom-0 left-0 w-5" />
          <div
            aria-hidden
            className="timber absolute -top-2 -left-1 h-2.5 w-7 rounded-t-sm"
          />
          <div aria-hidden className="timber-arm absolute top-8 left-0 h-4 w-full" />

          {/* Everything below hangs from the arm */}
          <div
            ref={sign}
            onPointerEnter={nudge}
            className="on-paint absolute top-12 right-3 left-9 origin-[50%_0] sm:right-6 sm:left-14"
          >
            <Hooks className="h-5 px-10" />
            <div className="rounded-lg bg-plum p-6 text-white shadow-[0_18px_40px_-12px_rgb(36_18_29/0.55)] ring-2 ring-white ring-inset sm:p-8">
              <h1 className="lettering text-sign">{headline}</h1>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href={buttonHref}
                  className="rounded-md bg-white px-5 py-3 font-semibold text-plum hover:bg-mist"
                >
                  {buttonLabel}
                </a>
                <a href={telHref(phone)} className="link text-xl font-semibold">
                  {phone}
                </a>
              </div>
            </div>
            {rider && (
              <div ref={riderRef} className="mx-1 origin-[50%_0] sm:mx-8">
                <Hooks className="h-3 px-8" />
                <p className="rounded bg-rider px-3 py-2.5 text-center font-bold text-balance sm:text-lg text-ink shadow-[0_10px_20px_-8px_rgb(36_18_29/0.5)]">
                  {rider}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Hooks({className}: {className: string}) {
  return (
    <div aria-hidden className={`flex justify-between ${className}`}>
      <span className="h-full w-[3px] bg-ink" />
      <span className="h-full w-[3px] bg-ink" />
    </div>
  )
}
