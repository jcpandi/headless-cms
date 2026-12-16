// Public identifiers, not secrets. Override them in web/.env.local (see .env.example).
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'yvmiftkl'
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
export const studioUrl = process.env.NEXT_PUBLIC_SANITY_STUDIO_URL || 'http://localhost:3333'
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
export const apiVersion = '2026-06-01'
