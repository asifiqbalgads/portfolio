# Md. Asif Iqbal — Personal Portfolio

A lightweight, static personal portfolio for an independent Digital Marketing & Web Solutions Specialist. It is built with semantic HTML, CSS and vanilla JavaScript for GitHub Pages; no build step or runtime dependency is required.

## Local preview

From the repository root, run:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. To test the GitHub Pages project subdirectory locally, run the same server from the repository's parent directory and open `http://localhost:8000/portfolio/`. All page assets and section links use relative paths so they work from the GitHub Pages `/portfolio/` URL as well.

## Project files

- `index.html` — homepage, metadata, structured data and content
- `css/style.css` — responsive layout, design tokens and accessibility states
- `js/script.js` — mobile navigation and certificate lightbox
- `assets/logo/` — custom personal-brand wordmarks and favicon in SVG
- `assets/icons/` — service icons in SVG
- `assets/certificates/` — original certificate screenshots supplied for this redesign
- `assets/images/portfolio-og.png` — 1200×630 social sharing image, with `portfolio-og.svg` as its editable vector source
- `images/` — original portfolio imagery retained from the previous website
- `fonts/manrope-latin-wght-normal.woff2` — locally served Manrope variable font; its SIL Open Font License is in `fonts/LICENSE-Manrope.txt`

## Brand and content notes

The redesign keeps the existing brand palette values in the CSS tokens: `#021520`, `#0b2e40`, `#0d3348`, `#f0b429`, `#DDA32D`, `#c99a20`, `#ffffff`, `#f8f7f2`, `#eef0f3`, `#96a0aa`, `#5e6b77`, `#00d4aa`, `#4facfe`, `#25D366`, `#1ebe5a`, `#0077B5` and `#0095e0`. The visual system is light-first; the original deep navy remains an ink/accent and footer color.

The four primary service areas are Google Ads & Lead Generation, Local SEO, Web Design & Development, and Tracking & Analytics. The certificate gallery uses the user-provided images without editing them and opens each at full size. No case study content is rendered; the legacy `images/Case_study-1.webp` and `images/Case_study-2.webp` files are intentionally retained in the repository for possible future use. Other original files, including the previous logo and social-cover image, are also kept rather than deleted.

There is no contact form or simulated submission. Contact actions use the existing email, phone/WhatsApp and social links. A client-project portfolio has not been added because no verified web project examples were supplied for this redesign.

## GitHub Pages

The site is plain static content and can be published from the repository root. Keep the paths relative when adding assets so they continue to resolve from the `/portfolio/` project URL. The repository's `.nojekyll` file is retained.
