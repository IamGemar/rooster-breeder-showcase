# Field & Feather — Rooster Breeder Showcase

A responsive, frontend-only rooster catalog and breeder portfolio built with Vue 3, Vite, JavaScript, Bootstrap 5, Bootstrap Icons, and Vue Router. This is a direct-inquiry showcase: it intentionally has no cart, checkout, payment processing, authentication, or fake contact form.

> **Important:** All business identity, product listings, prices, availability, specifications, and descriptions currently in the project are demonstration content. Replace them with verified owner-provided information before publishing. The remote photographs are visual placeholders and should be replaced with the breeder's own rooster photographs.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Vite outputs the deployable website to `dist/`.

## Update the business information

Edit `src/data/business.js`:

- `name`, `tagline`, `ownerName`, `introduction`, and `about`
- `phone` (international format recommended, e.g. `639XXXXXXXXX` for WhatsApp)
- `email`
- `facebook`, `messenger`, and `instagram` (full HTTPS URLs)
- `location` and `hours` (only if the owner wants these public)

The contact page automatically shows the contact methods that have been provided. The inquiry button uses Messenger first, then WhatsApp when a phone number is provided, then email, and finally the contact page.

## Update rooster listings

Edit `src/data/products.js`. Each product supports:

- `id`, `slug`, `name`, `breed`, `price`
- `description`, `shortDescription`
- `age`, `weight`
- `images` (array of image paths or HTTPS URLs)
- `videoUrl` (optional YouTube URL)
- `status` (`Available`, `Reserved`, or `Sold`)
- `featured`, `dateAdded`, `additionalSpecifications`

Put locally owned and optimized photographs in `public/images/roosters/` and reference them as `/images/roosters/filename.webp`. Use descriptive image alt text by updating `ProductCard.vue` / `ProductGallery.vue` if your images need more context. The fallback image is `public/images/rooster-placeholder.svg`.

## Video support

Add a YouTube watch URL or youtu.be URL to a product's `videoUrl`. The detail page renders a privacy-enhanced, lazy-loaded YouTube embed only when a supported URL is present. No video player is loaded on catalog cards.

## SEO and domain setup

- Update the title, description, Open Graph image, and canonical metadata in `index.html` for the final business and domain.
- Replace `example.com` in `public/robots.txt` and `public/sitemap.xml` with the deployed domain.
- Add a real social preview image at `public/images/social-preview.jpg`.
- For a large catalog, consider generating a sitemap containing each product route during the build.

## Deploy to Cloudflare Pages through GitHub

1. Create a GitHub repository and push this project to its default branch.
2. In the Cloudflare dashboard, open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Authorize GitHub and select the repository.
4. Use these build settings:
   - Framework preset: **Vue** (or **None**)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: `/` (if the project is at repository root)
5. Deploy. Cloudflare Pages serves the built static assets over HTTPS.
6. Add the custom domain in the Pages project settings, then update the canonical/social metadata, sitemap, and robots file to use that domain.

The app uses Vue Router history mode. Cloudflare Pages automatically applies its SPA fallback behavior when no top-level `404.html` is present, so direct route navigation and refreshes are handled by `index.html`.

## Project structure

```text
public/
  images/                 # fallback and business media
  favicon.svg
  robots.txt
  sitemap.xml
src/
  assets/styles/main.css
  components/             # navigation, footer, cards, gallery, video, etc.
  data/                   # centralized business and product data
  layouts/MainLayout.vue
  pages/                  # home, catalog, details, about, contact, 404
  router/index.js
  utils/
  App.vue
  main.js
index.html
vite.config.js
package.json
```

## Before publishing checklist

- Replace all demonstration business details and sample product data.
- Replace remote sample images with photos you own or are licensed to use.
- Confirm every price, status, breed, age, weight, and product description.
- Add and test the owner's actual phone, email, and social links.
- Update domain-specific SEO, sitemap, robots, and Open Graph image.
- Run `npm run build` and review the site on desktop and mobile.
