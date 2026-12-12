# The Momentia website

Next.js 16 + Tailwind CSS 4, exported as a static site: 13 pages plus a 404 page.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies (once) |
| `npm run dev` | Local development at http://localhost:3000 |
| `npm run build` | Build the live site into `out/` |
| `npm run preview` | Serve `out/` locally to check the build |
| `npm run images` | Process photos in `photos-src/` (also runs before every build) |

## Where to change things

| What | File |
|---|---|
| Phone, WhatsApp number, address, hours, starting price | `lib/momentia-data.ts` (`SITE`) |
| Page text, FAQs, occasion pages, gallery | `lib/momentia-data.ts` and `app/**/page.tsx` |
| Domain, search-engine data (business details) | `lib/seo.ts` |
| Page titles and descriptions | `export const metadata` at the top of each `app/**/page.tsx` |
| Colours and type | `app/globals.css` |

## Photos

The photos are the Stitch design images, stored as WebP in `public/images/`.
`PHOTOS.md` lists each one and the pages it appears on. To swap one for a real event photo:

1. Save the photo as `photos-src/<name>.jpg` (for example `photos-src/wedding_hero.jpg`).
2. Run `npm run images`. It resizes the photo to a 1920px WebP in `public/images/`.
3. Commit `public/images/`. Originals in `photos-src/` stay on your machine (git ignores them).

## Enquiry forms

Forms check the details (10-digit Indian mobile, date or "flexible"), then open WhatsApp
with the enquiry pre-filled. There is no server and nothing is stored.

## Hosting

`npm run build` produces a plain static site in `out/`. Upload the **contents** of `out/`
to any static host:

- **Hostinger (recommended):** every push to `main` runs a GitHub Action
  (`.github/workflows/hostinger.yml`) that builds the site and puts the finished files on the
  `hostinger` branch. In hPanel → **Websites → Advanced → Git**, add the repository
  `https://github.com/MNIDEV389/momentia.git`, branch **`hostinger`**, install path left empty
  (`public_html`), then turn on **Auto Deployment** and add the webhook URL it shows to
  GitHub (repo → Settings → Webhooks). `public_html` must be empty before the first deploy.
  `.htaccess` handles the 404 page, caching and old short URLs (`/birthdays` → `/events/birthdays/`).
- **Hostinger by hand:** upload the **contents** of `out/` into `public_html/`.
- **Netlify / Cloudflare Pages / Vercel:** build command `npm run build`, output folder `out`.

Pages live at folder URLs with a trailing slash (`/events/birthdays/`).

## Before launch

- [ ] Swap the AI-generated design photos for photos of your own events (see `PHOTOS.md`)
- [ ] Real domain in `lib/seo.ts` (currently assumes `themomentia.com`)
- [ ] Postal code and exact address in `lib/seo.ts`
- [ ] Confirm testimonials and founder quotes are real and approved
