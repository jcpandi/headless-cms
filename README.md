# Real estate agent landing page

A one-page site for a real estate agent, built with Next.js 16, Tailwind CSS 4 and GSAP.
All words and photos come from Sanity.

| Part              | What it is                               | Local address         |
| ----------------- | ---------------------------------------- | --------------------- |
| Repository root   | The site                                 | http://localhost:3000 |
| `studio/`         | Sanity Studio, where content is edited   | http://localhost:3333 |

They are two separate apps, each with its own `package.json` and install.

## Run the site

Needs Node 22.21 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. It reads published content from the Sanity project set in
`src/sanity/env.ts`, so no env file is needed to view the site.

## Run the Studio

In a second terminal:

```bash
cd studio
npm install
npm run dev
```

Open http://localhost:3333 and sign in with an account that has access to the Sanity project.

To load the sample content into a new, empty project, set its ID in `studio/env.ts` and
`src/sanity/env.ts`, run `npx sanity login`, then `npm run setup` from `studio/`. This publishes the
sample content and allows `http://localhost:3000` in the project's CORS origins.

After changing the schema or a query, run `npm run typegen` from `studio/` to update
`src/sanity/types.ts`.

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

To publish the Studio, set the preview address in `studio/env.ts` to the live site, then run
`npm run deploy` from `studio/`.

## Where things are

- `src/app`: the page, the contact form action and the draft preview routes
- `src/components/sections`: one component for each section type an editor can add
- `src/sanity`: client, queries and generated types (`types.ts` is generated from the Studio's schema)
- `studio/schemaTypes`: the content model
- `studio/seed`: sample content
- `src/lib/gsap.ts`: shared animation setup; motion is off for visitors who prefer reduced motion
- `src/app/globals.css`: colors and type sizes
