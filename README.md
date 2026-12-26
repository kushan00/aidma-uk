# AIDMA UK website

React 19 + TypeScript + Vite 8 + Tailwind CSS 4. Motion: GSAP + ScrollTrigger, Lenis smooth scrolling.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run map      # redraw the world map after editing src/data/locations.json
```

## Pages

Page list and copy follow `Aidma_Website_Content_With_Inspiration.docx` (9 December 2026).

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Us (AIDMA philosophy, vision, mission) |
| `/products` | Products & Solutions (categories, product development & consultancy) |
| `/products/:slug` | One page per product. Every page has the same sections from `changes.docx`: What is …?, … at a glance, Why choose AIDMA?, Made for, and a brand-focused contact card. The copy for the 13 products in that document is in `src/data/productPages.ts`; the other products build the same sections from `src/data/products.ts`. |
| `/global-manufacturing` | Global Manufacturing (map of HQ, offices and manufacturing countries) |
| `/innovation-technology` | Innovation & Technology overview, linking to every solution page (`#rfid`, `#dpp`, `#nfc`, `#guides` still work) |
| `/innovation-technology/:slug` | Solution pages: `digital-product-passport`, `nfc`, `rfid-360`, `rfid-labels`, `rfid-hardware`, `rfid-software`, `guides` |
| `/inspiration` | Inspiration (AIDMA's own layout): intro, creative collections (`#collections`, 12 cards), materials & finishes, trend & sample books, connected product inspiration, bespoke design & development |
| `/inspiration/:slug` | One creative collection: one image, the story, colour code (the `colors` in `pages.json`) and materials list |
| `/sustainability` | Sustainability |
| `/quality-compliance` | Quality & Compliance (`#certifications`) |
| `/contact` | Contact Us (`?product=<slug>`, `?type=samples`, `?subject=` and `?design=` pre-fill the form) |
| `/design-your-label` | Label designer: live preview of a woven label, swing tag, care label, leather patch, metal plate or rubber label; "Email this design" opens the enquiry form with the specification (`?product=woven\|swing\|care\|leather\|metal\|rubber` chooses the start). Also on Home. |
| `/privacy-policy`, `/cookie-policy`, `/terms`, `/sitemap` | Footer pages |

Old addresses redirect: `/global-network`, `/creative-solutions`, `/certificates`, and the earlier product slugs (`productRedirects` in `src/data/products.ts`).

## Where things live

- `src/index.css`: design tokens (palette from the approved homepage concept, Cormorant Garamond + Jost) and shared classes (`.btn`, `.eyebrow`, `.title`, …).
- `src/data/`: all editable content: `site.ts` (contact details, navigation, AIDMA principles), `menus.ts` (dropdowns), `products.ts`, `certificates.ts`, `locations.json`, `solutions.ts` (solution names and order).
- `src/data/content/pages.json` + `src/data/pages.ts`: solution and inspiration content adapted from jfzlp.com (JFZ's name replaced by AIDMA, JFZ-only facts removed). Edit the JSON to change the wording. JFZ's photos are not used: `photo(name)` only finds AIDMA photos in `src/assets/images/aidma/`, and any other name shows the "Image to come" placeholder. To add a collection or solution image, put `<name>.webp` in that folder and use that name in the JSON.
- `src/components/doc/DocBody.tsx`: renders a page document; each section gets an anchor from its title (e.g. `#choose-your-passport-label`).
- `src/motion/usePageMotion.ts`: scroll animations, switched on with data attributes (`data-reveal`, `data-wipe`, `data-count`, `data-draw`, …).
- `src/components/ui/`: Rail (self-moving card strip), Marquee, PageHero, Ledger, Steps, Faq, WorldMap, CtaBand, Media (photo or "image to come" placeholder).

When a real photo arrives, put it in `src/assets/images/`, import it in the data file and set `src` on the picture.

## Content to confirm (shown in [square brackets] on the site, or listed here)

- Opening hours and company number: `src/data/site.ts`
- Which manufacturing locations are owned facilities and which are partners (the map shows one marker type until confirmed): `src/data/locations.json`
- Product detail lists (materials, finishes, options, FAQs) are drafts; minimum order quantities: `src/data/products.ts`
- Certificates (DRAFT, the owner is confirming the list): `src/data/certificates.ts`. Logos are in `src/assets/images/certificates/`; SMETA and Higg Index have no logo yet and show a text seal. "RAIN Alliance member" is JFZ's wording: confirm AIDMA's own membership.
- `src/assets/images/aidma/` holds AIDMA's own product photos as webp (max 1600 px), copied from `../AIDMA Website/`, `../More New images/` and the pictures in `new changes.docx`. The eight RFID format photos (`rfid-*`, `nfc-*`) and the six passport label photos (`dpp-label-*`) came from the documents at about 320 px: ask for larger originals. The passport photos 5 and 6 are named AeroSeal and QuickSeal, while the cards are ArmorSeal and DuraShield: confirm the names. `Care labels/carelabel.png` and `crlbl.png` were left out because they show another brand's name.
- Creative collection photos are `src/assets/images/aidma/collection-<slug>.webp` (from `../creative collection/`); `collections` in `src/data/pages.ts` picks them up by slug for the cards, the collection pages and the Home rail.
- Images still to come: some solution pages and menu previews.
- Colour codes for Ajrakh and Celestial were chosen by us (the source page shows none): confirm them.
- Dropdown menu links and descriptions: `src/data/menus.ts`
- Sublimation & DTF Printing was removed at the client's request; its old address redirects to Heat Transfers.
- Gallery photos showing a whole hang tag use `fit: 'contain'` on the picture (`src/data/products.ts`): the full photo on a soft blurred copy of itself, so nothing is cropped. Covers (hero and product cards) fill their frame instead, at the client's request.
- Home: "From thread to tag" (`<FactoryLine />`) is commented out in `src/pages/Home.tsx` at the client's request and kept for later; "Five principles, one name" (`src/components/home/AidmaMeaning.tsx`, ivory with navy letters) takes its place. The principles and their meanings are in `aidma` in `src/data/site.ts` (shared with the About page).
- About page copy follows `../about us page AIDMA.docx`. Its "Our global network" section (`src/components/about/FactoryMap.tsx`) replaces the three company cards. The map colours each AIDMA country (headquarters crimson, offices navy, manufacturing gold) and shows a flag pin for every site in `sites` in `src/data/locations.json`, with each country's name beside it. Run `npm run map` after editing the sites; it writes `world-map-sites.json` and nudges pins in one city apart. A site's `nudge` ([x, y] in map units) moves its pin by hand first, so close sites keep their real directions (used for the five China pins). Where each country name sits is set in `LABELS` in that component. Nothing opens on load (client, 2026-12-26): the map highlights one pin every 10 s, and clicking a factory or headquarters pin opens a large photo card. Only sites with `photo` open a card; offices and partner-only countries do not. Below desktop width the map keeps a readable size and scrolls sideways. Flags come from the `country-flag-icons` package (MIT). Photos: `factory-*` and `site-aidma-*` in `src/assets/images/aidma/` (from `../new changes.docx`, 2026-12-26). Each card has a "View on Google Maps" link on its close-up map: it searches the site's `maps` text (the address from the About document), or its coordinates if there is none. Tall photos are shown whole over a blurred copy of themselves. Tiruppur, Yangon and Shanghai (Songjiang) still show "Image to come". The photo signed "Anhui Vanzel Label Technology Co., Ltd" has its own Anhui pin (`cn-anhui`): the pin sits at Hefei until the client gives the exact city. Which remaining Shanghai photo is Fengxian is a guess: confirm it. The Narayanganj photo is cropped to the part without the JFZ sign. Zhangjiagang, Narayanganj, Dhaka and Kandal arrived small (about 600 px): ask for larger originals. Pakistan, Egypt, Indonesia, Türkiye, Dubai and the offices have no address, so their pins sit at an approximate city.
- Dubai is listed as a manufacturing location (the client's wording: it is a city in the United Arab Emirates). Counts of manufacturing countries come from `src/data/locations.json`.
- Page documents (`pages.json`): an image can carry `position` (CSS object-position, e.g. `"50% 60%"`) for its crop; `intro.aside` adds the navy definition card beside the intro (Digital Product Passport); a section titled "… timeline" whose points start with a date is drawn as a timeline with a "Today" marker from the visitor's date.
- Photo rights, from the image library (`../index.html`): check the source of `embossed-a-hang-tag`, `trims-branded`, `packaging-boxes` (mailer boxes), `label-collar`, `label-jacket` and both `printed-label-*` photos. `foil-hang-tag-knit` is kept in `src/assets/images` but not used, because its source is another brand's photo. All photos live in `src/assets/images`; the parent folder holds no image copies. `hang-tag` and `foil-hang-tag-red-dark` are stock photos: keep the licence note.
- Environmental claims must be verified before publication; legal pages are drafts and need review
- "Brands we work with" logos (`src/data/brands.ts`) are cut from AIDMA's screenshot in `modifications.docx`: replace with the official artwork, and confirm AIDMA may show each brand
- RFID hardware/software and NFC wording on Innovation & Technology is a draft (supplied with technology partners): `src/pages/Innovation.tsx`

## Design rules from AIDMA's feedback

- No italics anywhere (`em` is upright in `index.css`; don't add `italic` classes).
- Page banners have no satin waves and no gold strip on the diagonal photo edge; no wave dividers between sections. (The one exception is the navy wave inside the Home "Design it yourself" panel, drawn to AIDMA's mock-up.)
- Headings and short display lines have no closing full stop (`src/lib/noStop.ts` strips it in SectionHead, PageHero, CtaBand and the hero slider).
- Bangladesh and Pakistan are shown on the map as ordinary manufacturing locations; there are no "upcoming" markers.

## Not wired up yet

- The enquiry form validates and shows a thank-you message, but does not send anywhere: connect it in `onSubmit` in `src/pages/Contact.tsx`.
- Cookie banner stores the choice; no analytics is installed yet.

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` builds and publishes the site on every push to `main`, to https://kushan00.github.io/aidma-uk/.

- The workflow builds with `BASE_PATH=/aidma-uk/`; the router reads it, so links and assets keep the prefix. Local `npm run dev` / `npm run build` still use `/`.
- GitHub Pages has no rewrites, so the workflow copies `index.html` to `404.html` and deep links such as `/aidma-uk/products/hang-tags` still load.
- Import files (images, PDFs) from `src/assets/` rather than linking to `/something` in `public/`, so the base path is added for you.
- Moving to a custom domain later (e.g. aidma.co.uk at the root): change `BASE_PATH` in the workflow to `/` and add the domain under Settings → Pages.
