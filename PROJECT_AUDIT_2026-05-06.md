# Projektovy audit - 2026-05-06

## Stav dnes

- Projekt je klientsky renderovana React + Vite aplikacia bez backendu, bez API vrstvy, bez autentifikacie a bez adminu.
- `npm run build` prechadza, takze aplikacia je technicky zostavitelna.
- `npm run dev` sa spustil na `http://localhost:5173/` v lokalnej privilegovanej session.
- Projekt vyzera ako export alebo scaffold z Figma/Make workflow, nie ako system navrhnuty pre dlhodoby produktovy rozvoj.

## Aktualny stack

- Build/runtime: Vite, React 18, `react-router`
- Animacie: `motion/react`
- Styling: Tailwind 4 plugin + velke mnozstvo inline stylov
- UI kit v repozitari: Radix/shadcn-like komponenty v `src/app/components/ui/*`
- Fonts: Google Fonts import v `src/styles/fonts.css`
- Assety: externe obrazky cez ImageKit a cast cez ine externe URL

## Hlavne technicke zistenia

- Routing je cisto klientsky v `src/app/routes.ts`.
- Neexistuje ziadna serverova vrstva, ziadne API, ziadne `fetch`, ziadny persistence layer.
- Neexistuje `.gitignore`, takze repozitar miesa zdrojaky s `dist/`, `node_modules/`, `.DS_Store` a lokalnym toolingom.
- V projekte nie je lint, testy, typovy config ani deployment config.
- `index.html` ma len zakladne meta tagy. Chybaju SEO metadata, Open Graph, canonical, structured data, robots a sitemap.
- `public/` obsahuje prakticky len favicon.
- Viacere velke subory su monoliticke:
  - `src/app/components/FullPortfolioPage.tsx` ma 1496 riadkov
  - `src/app/components/AboutSection.tsx` ma 776 riadkov
  - `src/app/components/PortfolioSection.tsx` ma 676 riadkov
  - `src/app/components/PricingPage.tsx` ma 588 riadkov

## Obsahovy model dnes

- Obsah nie je modelovany. Je natvrdo zapisany v TSX suboroch ako polia a JSX.
- FAQ, cennik, testimonials, portfolio preview, kontakt, bio a cast navigacie su priamo v komponentoch.
- Portfolio je silne naviazane na hardcoded zoznamy URL obrazkov.
- V projekte je velky objem externych ImageKit URL priamo v kode.
- `src/imports/*.csv` existuju, ale app ich aktualne nepouziva.

## Nekonzistencie a red flags

- Homepage pouziva nove `*Static` sekcie, ale stare scrollytelling sekcie ostali v kode.
- Ceny su nekonzistentne medzi homepage teasermi a `PricingPage`.
- Footer ma placeholder social linky `href="#"`.
- Kontakt ma Instagram ako `Jiz brzy`, nie realnu integraciu.
- V obsahu su stopy po predchadzajucom template alebo inom projekte:
  - `Deanna website images`
  - `TEMP-Higgsfield`
  - testimonials s lokalitami ako `Phipps Conservatory` a `Carnegie Museum`
- `index.html` ma `lang="en"`, ale obsah webu je v cestine/slovencine.

## UI/architektura

- V kode je sucasne pritomna dvojita architektura:
  - stara scrollytelling verzia s komplikovanou scroll logikou
  - nova staticka landing verzia
- To zvysuje maintenance cost a robi kazdu dalsiu zmenu drahsiu.
- Velka cast UI kniznice v `src/app/components/ui/*` sa na public webe realne nepouziva.
- Styling je kombinacia Tailwind utility classes, inline styles a custom CSS, bez jasneho design system boundary.

## Co chyba pre admin

- Datovy model
- Auth
- Roles/permissions
- CRUD pre obsah
- Media library
- Draft/publish workflow
- SEO fields per page
- Validacie
- Audit log
- Form submissions / leads
- Booking data model

## Co chyba pre seriozny marketingovy web

- SEO/metadata vrstva
- konzistentny content model
- CMS alebo admin
- lead capture flow
- analytics
- monitoring
- image optimization strategy
- deployment pipeline
- test/lint gate

## Hodnotenie sucasnych technologii

### Co je v poriadku

- React je v pohode aj do buducna.
- Vite je dobry na rychly frontend development.
- `motion/react` dava zmysel, ak chceme zachovat art-direction a animacie.

### Kde je limit

- Cisty Vite SPA je slaby zaklad pre obsahovy, SEO-citlivy web s adminom.
- Pridavat admin priamo do tohto kodu je mozne, ale architektonicky to bude lepenie na nespravny zaklad.
- Chyba server side metadata, image pipeline a prirodzena integracia s obsahom.

## Odporucanie

### Neodporucam

- Lepit admin priamo na aktualny SPA scaffold bez predoslej refaktorizacie.
- Zachovat sucasne hardcoded portfolio a obsah ako zdroj pravdy.
- Pokracovat so starou aj novou homepage architekturou naraz.

### Odporucam

- Web postavit nanovo na zaklade content modelu, nie na zaklade existujucich TSX sekcii.
- Rozdelit projekt na:
  - marketingovy web
  - admin/CMS vrstvu
  - media/content model

## Navrhovany cielovy smer

### Varianta A - odporucana

- Next.js ako hlavny web framework
- headless CMS alebo integrovany CMS:
  - Payload ak chceme mat admin a appku blizko seba
  - Sanity ak chceme velmi dobry editorial workflow a silny content-first setup
- ImageKit ponechat len ak dava ekonomicky a workflow zmysel, inak zvazit vlastnu media strategiu

Preco:

- lepsie SEO
- metadata per page
- lepsie renderovanie obsahovych stranok
- prirodzenejsia integracia s adminom a formularmi
- jednoduchsia buduca rozsiritelnost

### Varianta B - rychlejsie, ale slabsia

- Ponechat Vite frontend
- pridat Supabase/Firebase backend
- napisat vlastny admin

Preco nie je idealna:

- marketingovy web zostane SPA
- SEO ostane horsie
- admin bude custom a drahy na udrzbu
- dlhodobo horsi pomer cena/vykon

## Minimalny novy content model

- Site settings
- Homepage sections
- Services
- Pricing packages
- Portfolio categories
- Portfolio entries/projects
- Testimonials
- FAQ categories a FAQ items
- Contact methods
- Leads/inquiries
- SEO metadata per page

## Navrh roadmapy

### Faza 1 - discovery a rozhodnutie

- potvrdit nove business requirements
- rozhodnut CMS/framework
- navrhnut content model
- rozhodnut jazykovu strategiu a ton komunikacie

### Faza 2 - technicky reset

- vycistit repozitar
- doplnit `.gitignore`
- odstranit mrtvy a duplicitny kod
- vytvorit novu informacnu architekturu

### Faza 3 - nova platforma

- postavit novu app shell
- implementovat content model
- napojit admin/CMS
- navrhnut portfolio/media workflow

### Faza 4 - growth essentials

- formular a lead capture
- analytics
- SEO metadata
- schema markup
- performance budget

## Zaverecny zaver

Aktualny projekt je dobry ako vizualny prototyp a zdroj inspiracie pre art direction, ale nie ako stabilny zaklad pre novu generaciu webu s adminom a meniacimi sa business requirements. Ak sa scope realne posunul na obsahovo riadeny produkt s administraciou, odporucany krok je re-architecture, nie len incremental refactor.
