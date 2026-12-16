/** Lets a listing card preselect its home in the contact form further down the page. */
const EVENT = 'inquire-about-listing'

export function inquireAbout(listingId: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT, {detail: listingId}))
}

export function onInquire(callback: (listingId: string) => void) {
  const handler = (event: Event) => callback((event as CustomEvent<string>).detail)
  window.addEventListener(EVENT, handler)
  return () => window.removeEventListener(EVENT, handler)
}
