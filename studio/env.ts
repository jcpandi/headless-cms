// Public identifiers, not secrets. Override them with environment variables if needed.
export const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'yvmiftkl'
export const dataset = process.env.SANITY_STUDIO_DATASET || 'production'
/** The site the Presentation tab previews. */
export const previewUrl = process.env.SANITY_STUDIO_PREVIEW_URL || 'http://localhost:3000'
