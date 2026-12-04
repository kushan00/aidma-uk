# AIDMA UK website

React 19 + TypeScript + Vite 8 + Tailwind CSS 4. Motion: GSAP + ScrollTrigger, Lenis smooth scrolling.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run map      # redraw the world map after editing src/data/locations.json
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Us |
| `/products` | Products (category overview, materials & finishes, customisation) |
| `/products/:slug` | One template for all 8 product categories |
| `/creative-solutions` | Creative Solutions |
| `/global-network` | Global Network |
| `/sustainability` | Sustainability |
| `/quality-compliance` | Quality & Compliance |
| `/certificates` | Certificates & Compliance |
| `/contact` | Contact Us (`?type=product`, `?type=samples`, `&product=<slug>` pre-fill the form) |
| `/privacy-policy`, `/cookie-policy`, `/terms`, `/sitemap` | Footer pages |

## Where things live

- `src/index.css`: design tokens (palette from the approved homepage concept, Cormorant Garamond + Jost) and shared classes (`.btn`, `.eyebrow`, `.title`, …).
- `src/data/`: all editable content: `site.ts` (contact details, navigation), `products.ts`, `certificates.ts`, `locations.json`.
- `src/motion/usePageMotion.ts`: scroll animations, switched on with data attributes (`data-reveal`, `data-wipe`, `data-count`, `data-draw`, …).
- `src/components/ui/`: Rail (self-moving card strip), Marquee, PageHero, Ledger, Steps, Faq, WorldMap, CtaBand, Media (photo or "image to come" placeholder).

When a real photo arrives, put it in `src/assets/images/`, import it in the data file and set `src` on the picture.

## Content to confirm (all shown in [square brackets] on the site)

- Email, phone, address, company number, opening hours, social links: `src/data/site.ts`
- Google Maps address: `company.mapQuery` in `src/data/site.ts`
- Production countries on the map are examples: `src/data/locations.json`
- Home stats (8 production countries, 24h reply), founding year and history chapters (About)
- Certificate issuers, holders, numbers and validity dates; PDF files for download: `src/data/certificates.ts`
- Minimum order quantities and sampling times in product FAQs
- Retailer logos ("Trusted by"), hang tag collection names, departmental email addresses
- Product photography for printed, care & size, price tickets, trims and RFID categories
- Legal pages are drafts and need review

## Not wired up yet

- Contact and product enquiry forms validate and show a thank-you message, but do not send anywhere: connect them in `onSubmit` in `src/pages/Contact.tsx`.
- Cookie banner stores the choice; no analytics is installed yet.

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` builds and publishes the site on every push to `main`, to https://kushan00.github.io/aidma-uk/.

- The workflow builds with `BASE_PATH=/aidma-uk/`; the router reads it, so links and assets keep the prefix. Local `npm run dev` / `npm run build` still use `/`.
- GitHub Pages has no rewrites, so the workflow copies `index.html` to `404.html` and deep links such as `/aidma-uk/products/hang-tags` still load.
- Import files (images, PDFs) from `src/assets/` rather than linking to `/something` in `public/`, so the base path is added for you.
- Moving to a custom domain later (e.g. aidma.co.uk at the root): change `BASE_PATH` in the workflow to `/` and add the domain under Settings → Pages.
