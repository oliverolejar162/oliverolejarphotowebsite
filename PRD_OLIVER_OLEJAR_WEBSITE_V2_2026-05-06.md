# PRD - Oliver Olejar Website V2

Status: Working draft
Date: 2026-05-06
Owner: Oliver Olejar

## Purpose

This document stores the current product direction, technical decisions, scope, assumptions,
and cost model for the next generation of `oliverolejar.cz`.

This PRD is the current source of truth for the project direction at this stage.

## Project Summary

We are rebuilding the Oliver Olejar photography website from a prototype-like Vite SPA into a
content-managed, SEO-friendly production website for a photography business.

The new website must support:

- fast public marketing pages
- CMS-driven content editing
- portfolio and service pages
- delivery pages for individual clients
- low monthly operating cost
- a workflow where image ingestion is handled from a local folder, not manually uploaded one by one in CMS

## Product Priorities

Ordered by importance:

1. low cost
2. ease of build
3. SEO
4. load times
5. ability to edit content through CMS

## Current Decisions

### Locked decisions

- Primary domain is `oliverolejar.cz`
- DNS is already managed in Cloudflare
- CMS should support hidden client delivery pages with a predefined template and gallery
- Image ingestion should be automated from a folder supplied locally by the user
- Media should not be stored in the database

### Working technical direction

- Public website: `Astro`
- CMS: `Directus`
- Database: `Neon Postgres`
- Object storage for images: `Cloudflare R2`
- Public hosting: `Cloudflare Pages` is the preferred default
- CMS hosting for phase 1: local `Directus` exposed through `Cloudflare Tunnel`
- Medium-term ops target: move `Directus` from local machine to a small VPS when needed

### Explicit non-decisions for now

- Whether delivery pages need password protection or only hidden URLs
- Whether client full-resolution downloads are included in v1
- Whether multilingual support is needed in v1
- Whether bookings/availability management belongs in v1 or later

## Why This Stack

### Astro

- Best fit for a static-first content website
- Strong SEO characteristics
- Excellent performance with minimal client JS
- Good match for Pages deployment and image-heavy public pages

### Directus

- Gives us CMS, auth, roles, permissions, collections, and editorial UI quickly
- Good fit for structured content like services, FAQ, pricing, testimonials, and delivery pages
- Allows us to avoid building a custom admin

### Neon

- Good low-cost Postgres option for CMS data
- Easy managed database for Directus

### R2

- Correct place for image binaries
- Cheap storage
- Free egress
- S3-compatible, so it fits Directus storage configuration

### Cloudflare Pages

- Better fit than Vercel Hobby for a commercial website
- Keeps us in the same ecosystem as DNS, Tunnel, and R2
- Works well with Astro static-first deployment

## Why Not Free Vercel

As of 2026-05-06, Vercel Hobby is documented as intended for non-commercial personal use.
For a photography business website, this is not the preferred production path.

Vercel Pro remains a valid fallback option if deployment friction on Cloudflare becomes a problem,
but it is not the low-cost default.

## Core User Flows

### Public visitor

- lands on homepage
- browses portfolio, services, pricing, FAQ, contact
- submits inquiry

### Site owner/editor

- edits homepage and content in Directus
- manages portfolio categories and portfolio items
- edits pricing and FAQ
- creates delivery pages for specific clients
- triggers publish and site rebuild

### Client receiving delivery page

- gets a direct link to a delivery page
- sees a branded gallery page using a predefined template
- optionally views or downloads approved images

## Delivery Pages

Delivery pages are an explicit product requirement.

### Delivery page requirements

- one page per client or shoot delivery
- not visible in public navigation
- not included in sitemap
- marked `noindex`
- based on a predefined template
- contains a gallery
- can have a cover image, title, subtitle, and optional client note

### Delivery page open question

We still need a product decision:

- hidden by obscure URL only
- password-protected
- token-protected magic link

For v1, hidden URL plus `noindex` is the cheapest and fastest option.
If privacy expectations are higher, password or token access should be added.

## Image Strategy

### Storage

All web-facing images should be stored in `Cloudflare R2`.

Not in:

- Neon
- local Directus `uploads/` as the production source of truth

### Asset layers

We should separate:

- archive or master assets
- web assets
- optional delivery download assets

This keeps web performance and storage cost under control.

### Expected image variants

For each source image, the pipeline should be able to create:

- thumbnail
- grid image
- lightbox image
- hero or cover variant when needed

Optional:

- download variant for delivery pages

### Import workflow

The owner should not manually upload images in CMS one by one.

Target workflow:

1. owner places images into a local folder
2. import script scans the folder
3. script generates required variants
4. script uploads files to R2
5. script creates or updates Directus records
6. script assembles gallery relations
7. script optionally creates a delivery page from a predefined template
8. publish triggers site rebuild

## Content Model

### Globals

- `site_settings`
- `homepage`

### Collections

- `users`
- `services`
- `pricing_packages`
- `portfolio_categories`
- `portfolio_items`
- `testimonials`
- `faq_categories`
- `faq_items`
- `contact_methods`
- `deliveries`
- `delivery_images`
- `clients`
- `inquiries`

### Notes on delivery-related collections

`deliveries` should likely contain:

- slug
- title
- client relation
- gallery relation
- cover image
- template
- public visibility flag
- `noindex` flag
- optional password or access token
- optional expiry or archive date

## Public Routes

### Main website

- `/`
- `/portfolio`
- `/portfolio/[slug]`
- `/services`
- `/services/[slug]`
- `/pricing`
- `/faq`
- `/about`
- `/contact`

### Delivery pages

- `/delivery/[slug]`

This route must not be discoverable through normal site navigation.

## CMS / Admin Routes

- `cms.oliverolejar.cz` -> Directus admin
- `images.oliverolejar.cz` -> R2 custom domain
- `oliverolejar.cz` -> public website
- `www.oliverolejar.cz` -> redirect or alias to primary site

## SEO Requirements

Must-have in v1:

- static-first rendering for public pages
- metadata per page
- Open Graph
- canonical URLs
- sitemap
- robots
- `lang` set correctly
- `noindex` for delivery pages

Nice-to-have later:

- structured data for business and portfolio work
- social image automation

## MVP Scope

### In scope for v1

- public website rebuild in Astro
- CMS setup in Directus
- R2-backed media pipeline
- services, pricing, FAQ, about, homepage, contact editing
- portfolio editing
- inquiry form
- delivery pages with gallery template
- local-folder import workflow for images

### Out of scope for v1

- full booking workflow
- calendar sync
- CRM integration
- advanced multilingual support
- complex page builder
- client self-service portal beyond delivery galleries

## Cost Model

All figures below are rough operating estimates as of 2026-05-06 and exclude the already-owned domain.

### Scenario A - Minimum spend

- Cloudflare Pages: `$0`
- Directus self-hosted: `$0` license cost if under Directus self-hosted revenue threshold
- Neon Free: `$0`
- R2: `$0` while within free tier
- Cloudflare Access / Tunnel: `$0` for small-team free usage

Estimated monthly total: `~$0-5`

This is the absolute cheapest path, but relies on Directus running locally.

### Scenario B - Recommended low-cost production start

- Cloudflare Pages: `$0`
- Directus self-hosted locally: `$0`
- Neon Launch: typical spend `~$15/mo`
- R2: likely `$0-2/mo` at small scale

Estimated monthly total: `~$15-20`

### Scenario C - More stable production

- Cloudflare Pages: `$0`
- Directus moved to small VPS: `~$4-6/mo`
- Neon Launch: `~$15/mo`
- R2: `~$0-3/mo`

Estimated monthly total: `~$20-30`

### Notes

- If Vercel Pro is chosen instead of Cloudflare Pages, add roughly `+$20/mo`
- R2 image cost depends mostly on total stored variants, not on a database limit
- Large original archives should live outside the web stack if we want to keep costs predictable

## Risks

### Local CMS risk

If Directus stays on a local machine:

- admin availability depends on that machine being online
- preview and editorial workflow are more fragile
- webhook and automation reliability are lower

### Delivery page privacy risk

If we use hidden URLs only:

- pages are not discoverable through navigation or sitemap
- but this is not the same as true access control

### Media cost risk

If we store oversized originals and too many redundant variants in R2:

- storage grows unnecessarily
- import times get slower

## Open Questions

1. Are delivery pages hidden-only or access-controlled?
2. Do clients need downloadable full-resolution files in v1?
3. What language strategy do we want in v1?
4. Do we need inquiry management only, or also booking/availability in CMS?
5. Will testimonials and delivery galleries require consent tracking in CMS?

## Immediate Next Steps

1. Confirm whether delivery pages need password protection
2. Freeze the stack choice for v1
3. Design the Directus schema
4. Design the image import pipeline from local folder to R2 + Directus
5. Set up Astro project skeleton
6. Wire publish flow from Directus to site rebuild

## Related Documents

- `PROJECT_AUDIT_2026-05-06.md`
- `TARGET_ARCHITECTURE_2026-05-06.md` (historical / superseded)
