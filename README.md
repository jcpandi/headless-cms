# Real estate agent landing page (frontend)

A one-page site for a real estate agent, built with Next.js 16, Tailwind CSS 4 and GSAP.
All words and photos come from Sanity.

This repository holds the frontend only. The Sanity Studio, where content is edited, is a separate app.

## Run it

Needs Node 22.21 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. It reads published content from the Sanity project set in
`src/sanity/env.ts`, so no env file is needed to view the site.

## Environment variables

Copy `.env.example` to `.env.local` to change any of these. Never commit tokens.

| Variable                        | Needed for                                                |
| ------------------------------- | --------------------------------------------------------- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Using a different Sanity project                          |
| `NEXT_PUBLIC_SANITY_DATASET`    | Using a different dataset                                 |
| `NEXT_PUBLIC_SANITY_STUDIO_URL` | Click-to-edit links in draft preview                      |
| `NEXT_PUBLIC_SITE_URL`          | Canonical and sharing links; set it to the live address   |
| `SANITY_API_WRITE_TOKEN`        | Saving contact form messages (Editor role, server only)   |
| `SANITY_API_READ_TOKEN`         | Previewing drafts from the Studio (Viewer role, server only) |

Without the write token, the contact form asks visitors to call or email instead.

## Deploy

Import the repository into Vercel and add the variables above. Then allow the live address in the
Sanity project's CORS origins, with credentials, so content updates appear live.

## Where things are

- `src/app`: the page, the contact form action and the draft preview routes
- `src/components/sections`: one component for each section type an editor can add
- `src/sanity`: client, queries and generated types (`types.ts` is generated from the Studio's schema)
- `src/lib/gsap.ts`: shared animation setup; motion is off for visitors who prefer reduced motion
- `src/app/globals.css`: colors and type sizes
