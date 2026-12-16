const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export const formatPrice = (price: number) => usd.format(price)

export function formatFacts(home: {
  beds?: number | null
  baths?: number | null
  squareFeet?: number | null
}) {
  return [
    home.beds != null && `${home.beds} bed`,
    home.baths != null && `${home.baths} bath`,
    home.squareFeet != null && `${home.squareFeet.toLocaleString('en-US')} sq ft`,
  ]
    .filter(Boolean)
    .join(', ')
}

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`
