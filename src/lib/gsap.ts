import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import {Flip} from 'gsap/Flip'
import {ScrollTrigger} from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, Flip, ScrollTrigger)

/** All animation is wrapped in this query, so reduced-motion visitors get a still page. */
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'

export function motionAllowed() {
  return typeof window !== 'undefined' && window.matchMedia(MOTION_OK).matches
}

/**
 * Push a hanging element and let it settle like a real sign.
 * Set the element's transform-origin to the hooks it hangs from.
 */
export function swing(element: Element, degrees: number) {
  return gsap
    .timeline({defaults: {overwrite: 'auto'}})
    .to(element, {rotation: degrees, duration: 0.4, ease: 'sine.out'})
    .to(element, {rotation: 0, duration: 2.8, ease: 'elastic.out(1.15, 0.2)'})
}

export {Flip, gsap, ScrollTrigger, useGSAP}
