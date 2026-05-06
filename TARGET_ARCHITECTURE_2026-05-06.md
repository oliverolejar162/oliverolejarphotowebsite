# Cielova architektura - 2026-05-06

> Historical note: this document captured an earlier direction (`Next.js + Payload`).
> The current working direction is documented in `PRD_OLIVER_OLEJAR_WEBSITE_V2_2026-05-06.md`
> and should be treated as the active source of truth.

## Executive summary

Pre novu generaciu tohto webu odporucam:

- `Next.js` ako hlavny web framework
- `Payload CMS` ako primarny admin a content backend
- `Postgres` ako databazu
- `ImageKit` ponechat docasne ako media CDN/transform vrstvu, kym nepotvrdime iny workflow
- `Vercel` alebo vlastny hosting pre Next.js podla preferencii

Toto odporucanie je lepsie ako ponechanie aktualneho `Vite SPA`, pretoze riesi naraz:

- SEO
- admin
- draft/publish workflow
- obsahovy model
- preview
- buduce rozsireniia ako formular, leady, booking a role-based admin

## Preco menit zaklad

Aktualny projekt je:

- frontend-only SPA
- bez serverovej vrstvy
- bez content modelu
- bez auth
- bez adminu
- s hardcoded obsahom priamo v TSX

To je zly fit pre web, kde sa:

- bude menit obsah
- bude menit struktura stranok
- ma vzniknut admin
- potrebujeme lepsiu SEO a preview story

## Overene fakty z oficialnych zdrojov

### Next.js

- Next.js oficialne popisuje App Router ako router zalozeny na file systeme, ktory vyuziva React Server Components, Suspense a Server Functions.
- Next.js sa profiluje ako full-stack React framework, nie len klientsky SPA shell.
- Pri self-hostingu Next.js odporuca reverse proxy pred samotnym app serverom.

### Payload

- Podla oficialnej dokumentacie ma Payload type-safe admin panel.
- Admin panel vie pracovat s preview, diffmi a versions.
- Payload live preview funguje renderovanim frontendu v admin iframe a posiela zmeny pocas editacie.
- Dokumentacia hovori, ze admin je postaveny na Reacte a Next.js App Router a Payload sa da vlozit do existujucej Next.js aplikacie.

### Sanity

- Sanity ma silny Content Lake model pre strukturovany content.
- Ma drafts, perspectives a preview rezimy pre rozlisenie published vs draft obsahu.
- Ma Visual Editing / Presentation tool s live preview, click-to-edit a page-building capabilities.

## Rozhodnutie

### Odporucana volba: Next.js + Payload

Toto je moja odporucana cielova architektura pre tento projekt.

Preco:

- admin a web mozu zit v jednej codebase
- mensi pocet pohyblivych casti
- velmi dobry fit pre marketingovy web plus vlastny admin
- prirodzeny priestor pre vlastne kolekcie ako leads, inquiries, bookings, availability
- jednoduchsi ownership model pre mensi tim

### Kedy by som zvolil Sanity namiesto Payload

Sanity by som odporucil vtedy, ak je najvyssia priorita:

- editorial workflow pre viac ludi
- velmi silne visual editing
- obsah ako shared source pre viac kanalov
- page builder a content operations ako hlavna disciplina timu

Inak je pre tento projekt praktickejsi Payload.

## Navrhovana systemova architektura

### 1. Public web

- `Next.js App Router`
- server-rendered marketing pages
- draft mode pre preview
- route handlers pre kontaktne formulare a webhooky
- `next/image` alebo custom loader podla rozhodnutia pre media vrstvu

### 2. Admin

- `Payload CMS`
- branded admin panel
- roles:
  - owner
  - editor
  - assistant
- collections a globals pre vsetok web content
- preview napojeny na frontend

### 3. Data

- `Postgres`
- Payload collections pre content aj internu operativu
- audit cez versions/history tam, kde treba

### 4. Media

- kratkodobo ponechat `ImageKit`, aby sme nemuseli hned riesit migraciu assetov
- dlhodobo potvrdit:
  - ci media zostanu v ImageKit
  - alebo prejdu pod Payload storage adapter / iny asset workflow

### 5. Integracie

- email notifikacie pre enquiries
- analytics
- optional CRM sync neskor
- optional calendar / booking integracia neskor

## Minimalny admin scope

Admin nema byt len CMS pre texty. Mal by pokryvat aj operativu.

### Content

- Homepage
- Services
- Pricing
- Portfolio categories
- Portfolio items
- Testimonials
- FAQ
- About
- Contact methods
- Footer / social links
- SEO metadata

### Operations

- Leads / enquiries
- booking requests
- availability blocks
- featured work selection
- homepage ordering / visibility

## Navrh content modelu

### Globals

- `siteSettings`
  - brand name
  - legal name
  - email
  - phone
  - social links
  - default SEO
  - business location

- `homepage`
  - hero
  - featured services
  - featured work
  - testimonials block
  - about teaser
  - CTA blocks

### Collections

- `users`
  - auth
  - role

- `services`
  - slug
  - title
  - short description
  - long description
  - hero image
  - gallery
  - active flag
  - sort order

- `pricingPackages`
  - service relation
  - title
  - price from
  - duration
  - features
  - highlighted
  - active flag
  - sort order

- `portfolioCategories`
  - slug
  - title
  - cover image
  - sort order

- `portfolioItems`
  - title
  - slug
  - category
  - client label
  - location
  - shoot date
  - cover image
  - gallery
  - featured flag
  - SEO
  - publish status

- `testimonials`
  - client name
  - initials
  - service relation
  - quote
  - source consent flag
  - featured flag
  - sort order

- `faqCategories`
  - title
  - sort order

- `faqItems`
  - category relation
  - question
  - answer
  - sort order

- `pages`
  - slug
  - title
  - modular sections
  - SEO
  - status

- `inquiries`
  - name
  - email
  - phone
  - service interest
  - preferred date
  - message
  - source
  - status
  - notes

- `availabilityBlocks`
  - start
  - end
  - type
  - note

## Informacna architektura webu

### Public routes

- `/`
- `/portfolio`
- `/portfolio/[slug]`
- `/services`
- `/services/[slug]`
- `/pricing`
- `/faq`
- `/about`
- `/contact`

### Admin routes

- `/admin`
- preview routes podla Payload configu

## SEO a obsahove minimum

### Musi byt od zaciatku

- metadata per page
- Open Graph
- canonical URLs
- structured data pre business a articles/creative work tam, kde to dava zmysel
- sitemap
- robots
- lokalizovany `lang`
- realne social linky, nie placeholdery

### Obsahove cistenie

- odstranit template artefakty
- odstranit stare menove a lokalitne odkazy, ktore nesedia s brandom
- zjednotit jazyk: rozhodnut cestina vs slovencina vs bilingual
- zosuladit homepage teaser prices s realnym pricingom

## Migracna strategia

### Faza 0 - stabilizacia existujuceho repa

- doplnit `.gitignore`
- vycistit build artefakty z pracovnej kopie
- odlisit archival prototype od novej produkcnej vetvy

### Faza 1 - discovery

- potvrdit scope adminu
- potvrdit jazykovy a obsahovy smer
- potvrdit povinne business flows
- potvrdit media workflow

### Faza 2 - schema first

- zalozit novu Next.js app
- nainstalovat Payload
- navrhnut collections/globals
- nastavit auth a roles

### Faza 3 - frontend shell

- app layout
- navigation
- metadata system
- section renderer
- preview mode

### Faza 4 - content migration

- premapovat existujuci obsah do structured records
- vycistit a zvalidovat assety
- naplnit initial content

### Faza 5 - lead capture

- kontakt form
- admin listing inquiries
- email notifikacie
- spam protection

### Faza 6 - launch hardening

- analytics
- error monitoring
- performance pass
- SEO pass
- permissions review

## Co z aktualneho projektu zachovat

- brand direction
- cast visual language
- niektore motion patterns
- vybrane assety
- copy ako vstupny draft

## Co nezachovavat ako source of truth

- hardcoded arrays v TSX
- stara scrollytelling implementacia
- placeholder social links
- nekonzistentne ceny
- template leftovers z inych projektov

## Rizika

### Ak ostaneme na aktualnom Vite SPA

- admin bude drahy custom vyvoj
- obsah sa bude zle spravovat
- SEO ostane limitovane
- preview bude bolestive
- kazda zmena bude zbytocne draha

### Ak pojdeme do replatformy

- vyssia pociatocna investicia
- treba explicitne navrhnut content model
- treba spravit migraciu assetov a copy

Toto je ale zdravy typ investicie, nie technicky dlh.

## Moje odporucanie ako dalsi prakticky krok

Najblizsie by som spravil toto:

1. potvrdit `Next.js + Payload + Postgres` ako ciel
2. navrhnut presny admin scope
3. spisat final content model v technickej forme
4. zalozit novy projektovy skeleton vedla existujuceho prototypu

Ak budeme pokracovat bez dalsieho spresnenia, toto je smer, ktory budem povazovat za predvoleny.

## Zdroje

- Next.js App Router: https://nextjs.org/docs/app
- Next.js self-hosting guide: https://nextjs.org/docs/app/guides/self-hosting
- Payload admin overview: https://payloadcms.com/docs/admin/overview
- Payload preview: https://payloadcms.com/docs/admin/preview
- Payload live preview: https://payloadcms.com/docs/live-preview
- Payload versions: https://payloadcms.com/docs/versions/overview
- Sanity Content Lake: https://www.sanity.io/docs/content-lake
- Sanity drafts: https://www.sanity.io/docs/content-lake/drafts
- Sanity preview/perspectives: https://www.sanity.io/docs/content-lake/presenting-and-previewing-content
- Sanity visual editing: https://www.sanity.io/docs/visual-editing
- Sanity Presentation tool: https://www.sanity.io/docs/visual-editing/configuring-the-presentation-tool
