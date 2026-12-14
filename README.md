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
| `/products/:slug` | One page per product (16, incl. care, rotary, screen and thermal transfer labels, silicone patches and price tickets). Products with JFZ content (`src/data/content/pages.json`) render it through `DocBody`; the rest use the original template. |
| `/global-manufacturing` | Global Manufacturing (map of HQ, offices and manufacturing countries) |
| `/innovation-technology` | Innovation & Technology overview, linking to every solution page (`#rfid`, `#dpp`, `#nfc`, `#guides` still work) |
| `/innovation-technology/:slug` | Solution pages: `digital-product-passport`, `nfc`, `rfid-360`, `rfid-labels`, `rfid-hardware`, `rfid-software`, `guides` |
| `/inspiration` | Inspiration, laid out like JFZ's: creative partner, creative & custom solutions, `#collections` (12), `#showrooms` |
| `/inspiration/:slug` | One creative collection: story, samples, materials and technology |
| `/sustainability` | Sustainability |
| `/quality-compliance` | Quality & Compliance (`#certifications`) |
| `/contact` | Contact Us (`?product=<slug>`, `?type=samples`, `?subject=` and `?design=` pre-fill the form) |
| `/design-your-label` | Label designer: live preview of a woven label, swing tag, care label, leather patch, metal plate or rubber label; "Email this design" opens the enquiry form with the specification (`?product=woven\|swing\|care\|leather\|metal\|rubber` chooses the start). Also on Home. |
| `/privacy-policy`, `/cookie-policy`, `/terms`, `/sitemap` | Footer pages |

Old addresses redirect: `/global-network`, `/creative-solutions`, `/certificates`, and the earlier product slugs (`productRedirects` in `src/data/products.ts`).

## Where things live

- `src/index.css`: design tokens (palette from the approved homepage concept, Cormorant Garamond + Jost) and shared classes (`.btn`, `.eyebrow`, `.title`, …).
- `src/data/`: all editable content: `site.ts` (contact details, navigation, AIDMA principles), `menus.ts` (dropdowns), `products.ts`, `certificates.ts`, `locations.json`, `solutions.ts` (solution names and order).
- `src/data/content/pages.json` + `src/data/pages.ts`: product, solution and inspiration content adapted from jfzlp.com (AIDMA has JFZ's permission to reuse its text and photos; JFZ's name is replaced by AIDMA and JFZ-only facts are removed). Edit the JSON to change the wording. Photos are in `src/assets/images/jfz/` and looked up by file name with `photo()`.
- `src/components/doc/DocBody.tsx`: renders a page document; each section gets an anchor from its title (e.g. `#choose-your-passport-label`).
- `src/motion/usePageMotion.ts`: scroll animations, switched on with data attributes (`data-reveal`, `data-wipe`, `data-count`, `data-draw`, …).
- `src/components/ui/`: Rail (self-moving card strip), Marquee, PageHero, Ledger, Steps, Faq, WorldMap, CtaBand, Media (photo or "image to come" placeholder).

When a real photo arrives, put it in `src/assets/images/`, import it in the data file and set `src` on the picture.

## Content to confirm (shown in [square brackets] on the site, or listed here)

- Opening hours and company number: `src/data/site.ts`
- Which manufacturing locations are owned facilities and which are partners (the map shows one marker type until confirmed): `src/data/locations.json`
- Product detail lists (materials, finishes, options, FAQs) are drafts; minimum order quantities: `src/data/products.ts`
- Certificates (DRAFT, the owner is confirming the list): `src/data/certificates.ts`. Logos are in `src/assets/images/certificates/`; SMETA and Higg Index have no logo yet and show a text seal. "RAIN Alliance member" is JFZ's wording: confirm AIDMA's own membership.
- Many JFZ photos show the JFZ name or logo on the product (labels, tags, passport labels): replace them with AIDMA photos over time.
- Dropdown menu links and descriptions: `src/data/menus.ts`
- Product photography for categories still showing "Image to come" (Heat Transfers, Sublimation & DTF, Polybags, Self-Adhesive, RFID, and some menu previews)
- Photo rights, from the image library (`../index.html`): check the source of `embossed-a-hang-tag`, `trims-branded`, `packaging-boxes` (mailer boxes), `label-collar`, `label-jacket` and both `printed-label-*` photos. `foil-hang-tag-knit` is kept in `src/assets/images` but not used, because its source is another brand's photo. All photos live in `src/assets/images`; the parent folder holds no image copies. `hang-tag` and `foil-hang-tag-red-dark` are stock photos: keep the licence note.
- Environmental claims must be verified before publication; legal pages are drafts and need review
- "Brands we work with" logos (`src/data/brands.ts`) are cut from AIDMA's screenshot in `modifications.docx`: replace with the official artwork, and confirm AIDMA may show each brand
- RFID hardware/software and NFC wording on Innovation & Technology is a draft (supplied with technology partners): `src/pages/Innovation.tsx`

## Design rules from AIDMA's feedback

- No italics anywhere (`em` is upright in `index.css`; don't add `italic` classes).
- Page banners have no satin waves and no gold strip on the diagonal photo edge; no wave dividers between sections.

## Not wired up yet

- The enquiry form validates and shows a thank-you message, but does not send anywhere: connect it in `onSubmit` in `src/pages/Contact.tsx`.
- Cookie banner stores the choice; no analytics is installed yet.

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` builds and publishes the site on every push to `main`, to https://kushan00.github.io/aidma-uk/.

- The workflow builds with `BASE_PATH=/aidma-uk/`; the router reads it, so links and assets keep the prefix. Local `npm run dev` / `npm run build` still use `/`.
- GitHub Pages has no rewrites, so the workflow copies `index.html` to `404.html` and deep links such as `/aidma-uk/products/hang-tags` still load.
- Import files (images, PDFs) from `src/assets/` rather than linking to `/something` in `public/`, so the base path is added for you.
- Moving to a custom domain later (e.g. aidma.co.uk at the root): change `BASE_PATH` in the workflow to `/` and add the domain under Settings → Pages.
