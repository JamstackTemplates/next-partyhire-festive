# Jubilee & Jute Event Hire

A self-contained static Next.js website for **Jubilee & Jute Event Hire**, a fictitious Sussex marquee and party-furniture hire yard near Lewes, East Sussex. Built for the Jamstacks gallery (`next-partyhire-festive`), with red-and-cream marquee canvas stripes, jute bunting, kraft hire tags, an interactive to-scale Lawn Plan, a chalkboard hire estimator, hire-office hours with an open-now status, and an optional hosted Jamstacks enquiry form.

Local development requires Node 24 or later and npm.

```sh
npm ci
npm run dev
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: painted day/night hero of the fête marquee, compact Lawn Plan, furniture spread, Friday–Monday rope timeline, delivery rings, closing hours & `LocalBusiness` JSON-LD |
| `/marquees/` | Full interactive Lawn Plan (seated/standing), six marquee pennants with anchor IDs, garden-fit clearance diagram and seating sums |
| `/furniture/` | Trestle-table furniture package spread, pegboard of kraft add-on tags and "Pairs well with" marquee links |
| `/delivery/` | Delivery zones concentric rings & tariff table, carbon-copy works ticket, chalkboard Hire Estimator, full weekend timeline and ground notes |
| `/contact/` | Hosted Jamstacks availability enquiry form when configured, or visible direct email fallback, plus kraft "What to include" checklist and hire-office hours |
| `/404.html` | "Blown off the green" tumbling pagoda illustration with links to Home and Marquees |

## Make it yours (file ownership)

| File | Owns |
| --- | --- |
| `app/page.tsx`, `app/marquees/page.tsx`, `app/furniture/page.tsx`, `app/delivery/page.tsx`, `app/contact/page.tsx`, `app/not-found.tsx` | Page composition and editable prose (headings, intros, rules, calls to action) |
| `content/business.ts` | Homepage headline and introduction, contact details, yard locality, service area and enquiry wording |
| `content/marquees.ts` | The six marquees: dimensions, capacities, weekend prices, build hours, clearance, includes and seasonal `availability` / `availabilityNote` |
| `content/furniture.ts` | Furniture packages: per-10-guests or flat pricing, guest ranges, contents and `pairsWith` marquee IDs |
| `content/extras.ts` | Add-on lighting, bunting, heaters, chandeliers and ballast weights |
| `content/delivery.ts` | Delivery zones (0–60 miles from the yard) and crew service charges |
| `content/hours.ts` | Hire-office `openingSchedule`, such as `Mo-Fr 08:30–17:30; Sa 09:00–13:00`. Omit closed days or leave it blank to hide hours. |
| `site.config.json` | Public site name, meta description, hostname, `timeZone` and Jamstacks `siteId`/`cdnUrl` |
| `lib/estimate.ts` | Indicative hire-estimate calculation, per-10 and per-50 guest rounding and capacity/availability warnings |
| `lib/validation.ts` | Actionable content validation rules (unique URL-safe IDs, prices, area/capacity ratios, zone contiguity, pairings) |
| `lib/structured-data.ts` | `LocalBusiness` JSON-LD derived from business, hours, delivery towns, marquees and furniture packages |
| `app/tailwind.input.css` | Light ("bright Saturday") and dark ("festoon-lit night marquee") colour tokens, textures, print styles and reduced motion |
| `components/art/*` | Hero painting component, bespoke inline SVG icons, bunting, scalloped valance, kraft tags, section edges (Downs skyline, grass fringe, festoon string, sagging rope), lawn daisies, map contours, delivery rings and 404 art |
| `public/hero-light.webp`, `public/hero-dark.webp` | The hero painting by day and the same scene by festoon light at night (1246 × 742); `public/og.png` is the 1200 × 630 share image built from it |
| `app/sitemap.ts` | Static sitemap entries for all public routes |

### Common owner edits

- **Update seasonal marquee availability** (e.g. marking The Grand Canvas available): open `content/marquees.ts`, find the item with `id: 'grand-canvas-12x24'`, change `availability: 'waitlist'` to `availability: 'available'`, and remove its `availabilityNote` line. Run `npm run check` — the pennant stamp on `/marquees/`, the availability warning in `/delivery/`'s Hire Estimator, and the content tests all update automatically.
- **Change marquee, package or delivery prices**: edit `priceGbp` in `content/marquees.ts`, `pricing.amountGbp` in `content/furniture.ts`, `priceGbp` in `content/extras.ts`, or `returnDeliveryGbp` in `content/delivery.ts`. Prices are GBP including VAT.
- **Add or retire an extra**: add or remove an entry in `content/extras.ts` using a unique lowercase kebab-case `id`. Both the Furniture pegboard and the Delivery Hire Estimator read directly from this list.
- **Replace the hero painting**: swap `public/hero-light.webp` and `public/hero-dark.webp` for two images with identical composition (keep the left third as open sky so the headline stays readable), then update `width`, `height` and the `alt` text in `components/art/hero-scene.tsx`. The page fades both images into the background automatically and shows the night version in dark mode.
- **Rename the business or change contact details**: edit the name, description and domain in `site.config.json`, and the email and phone in `content/business.ts`. Never put private credentials or business collections into `site.config.json` — the Jamstacks provisioner rewrites it.

## Fonts and licences

Self-hosted via Fontsource packages bundled at build time (no external font requests):

- **Holtwood One SC** (`@fontsource/holtwood-one-sc`) — SIL Open Font License 1.1 (display wordmark, headings and numerals).
- **Commissioner Variable** (`@fontsource-variable/commissioner`) — SIL Open Font License 1.1 (body copy and UI, with tabular numerals for prices and dimensions).

## Contact contract and public configuration

```json
{
  "name": "Jubilee & Jute Event Hire",
  "description": "Marquee and party furniture hire: compare marquee sizes, furniture packages, delivery and setup costs, then enquire about your date.",
  "domain": "next-partyhire-festive.jamstacks.net",
  "timeZone": "Europe/London",
  "jamstacks": { "siteId": "", "cdnUrl": "https://cdn.jamstacks.net" }
}
```

When `JAMSTACKS_SITE` (or `site.config.json`'s `jamstacks.siteId`) is set, `/contact/` renders `<jamstacks-support-form>` and loads `{cdn}/sites/{siteId}/embed.js` once. Without a site ID, no embed script is loaded and the direct email fallback is shown. The public email is always visible. A blank phone value hides the phone links. Navigation to and from `/contact/` uses full-document loads via `SiteLink`.

## Checks and preview

```sh
npm run check
PAGES_BASE_PATH=/preview PAGES_BASE_URL=https://owner.github.io/preview npm run build
npm start -- --base /preview --port 3000
```

`npm run check` runs all unit tests (config/provisioner contract, content validation, estimator rounding/warnings, UK DST hire-office hours, structured data escaping, and enquiry wording), Next.js typecheck, and static export (`out/`).

## Publishing assets

`jamstacks/` holds removable gallery metadata and captures (`jamstacks/config.json`, `jamstacks/home-light.jpg`, `jamstacks/home-dark.jpg`, `jamstacks/screenshots.json`) and is never imported by customer builds or tests. Validate it separately with:

```sh
node --test jamstacks/config.test.mjs
```

After reviewing the site, delete `plan/` and `.claude/skills/` before publishing.
