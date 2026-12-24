# Oppolia Woodworks Kenya website

The website for **Oppolia Woodworks Kenya**: fitted kitchens, wardrobes, bathroom vanities, doors and windows, furniture and whole-home interiors. Visitors browse the catalogue, open a product, and ask for a quote or a design consultation, mostly over WhatsApp.

**Live:** [new-opploia.vercel.app](https://new-opploia.vercel.app)

## What's in it

| Area | Routes | Notes |
|---|---|---|
| Home | `/` | Hero, collection grid, signature strip, about, visual breaks. Content in `lib/data/homepage.ts`. |
| Products | `/products/...` | Kitchen (modern, island, L, U, T, straight, G-shaped), bedroom wardrobes (built-in, custom, hinged, sliding, walk-in), bathroom vanities, doors and windows (aluminium, interior, WPC), furniture and home solutions. Each category has a listing page and a `[slug]` detail page. |
| Showcase | `/showcase`, `/home-cases`, `/commercial-projects` | Finished projects. |
| Company | `/company/...`, `/about`, `/team`, `/factory-tour` | About, factory, showroom, team, quality and after-sales, news, blog, videos. |
| Academy | `/academy/...` | Foundation, professional and master programmes, modules, admissions, certification. |
| Contact | `/contact/...`, `/dealership`, `/free-catalog` | Consultation requests, business meetings, FAQ, dealership enquiries. |
| SEO landing pages | `/kitchen-cabinets-kenya`, `/wardrobes-kenya`, `/interior-doors-kenya` | Pages aimed at Kenyan search terms. |
| Legal | `/privacy-policy`, `/terms-and-conditions` | |

Site-wide: a mega-menu (`lib/navigation.ts`), product search (`components/ui/SearchModal.tsx`, fed by `lib/data/all-products.ts`), a quote modal, and a floating WhatsApp button with ready-made messages.

## Editing content

All products live in `lib/data/` as TypeScript, one file per category (`modern-kitchen-data.ts`, `walk-in-closet-data.ts`, and so on). `all-products.ts` combines them for search. Product images are in `public/images/products/<category>/<type>/`.

## Before launch

- **The lead and quote forms don't send anything yet.** `components/ui/LeadForm.tsx` waits 1.5 seconds and shows the success message. Connect it to email, a CRM or WhatsApp before relying on it. Until then the WhatsApp links are the working way to reach the team.
- `app/team/page.tsx` shows monograms in place of portraits until the team's real photos are added (see the `TODO(Lenny)` there).
- `scratch/` holds one-off Node scripts used while cleaning up the product data and image paths. The site doesn't use them.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run lint
```

Pushing to `main` deploys to Vercel.

## Built with

Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.
