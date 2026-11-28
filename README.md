# Md. Asif Iqbal — Digital Marketing & Web Solutions

A premium, custom-built, fully responsive business homepage for **Md. Asif Iqbal**, an independent digital marketing and web solutions specialist based in Dhaka, Bangladesh.

Built with semantic HTML5, mobile-first CSS3 and vanilla JavaScript. No build step, no framework and no runtime dependency — the site is published directly by GitHub Pages from this repository root.

> This repository hosts a **redesign demo**. The homepage is marked `noindex, nofollow` so the demo does not compete with the live business website in search results.

---

## Brand research summary

| Item | Value |
| --- | --- |
| Business name | Md. Asif Iqbal — Digital Marketing & Web Solutions |
| Industry | Digital marketing, paid search, local SEO, web design, conversion tracking |
| Location | Dhaka, Bangladesh (working with clients worldwide) |
| Service areas | Google Search Ads · Local SEO · Web Design & Development · Tracking & Analytics |
| Contact | asifiqbal.gads@gmail.com · +880 1614 021914 · WhatsApp · Calendly (30 min) |
| Social | LinkedIn, Instagram, X |
| Credentials | Google Ads Search, Google Analytics, HubSpot Digital Advertising, Stape server-side tagging |

### Brand identity retained

- **Logo:** a new transparent vector lock-up was drawn for the header and footer from the site's own typefaces (Oswald 600 name, Manrope 800 descriptor), so it stays inside the approved two-font system. The mark is a geometric "A" whose crossbar is a rising gold data line ending in a teal signal node — the search → site → measured growth story in one glyph. Delivered as `assets/logo/logo-primary.svg` (light surfaces), `logo-inverse.svg` (dark surfaces), the standalone `logo-mark.svg`, and a full favicon/touch-icon set. The older lightning-bolt mark and the signature wordmark artwork (`images/logo.webp`) are retired and no longer appear anywhere on the page.
- **Colour palette:** original values only — ink `#021520`, `#0b2e40`, `#0d3348`, gold `#f0b429`, `#dda32d`, `#c99a20`, paper `#f8f7f2`, mist `#eef0f3`, text `#5e6b77`, plus the original accent/service colours `#00d4aa`, `#4facfe`, `#25d366`, `#0077b5`.
- **Imagery:** all photography is the original website's own material (`images/hero.webp`). No stock or AI-generated imagery is presented as real client work.
- **Typography (from the approved list):** **Oswald** for display headings (condensed, editorial, industry-appropriate for a performance marketing specialist) and **Manrope** for body copy and UI. Both are self-hosted.

---

## Design direction

An **editorial performance report** aesthetic: oversized condensed headlines, a strict hairline grid, numbered section kickers, and a restrained navy/paper canvas where gold is reserved for conversion accents. Sections read like a well-set analytics document rather than a generic marketing template.

Key design decisions:

- Asymmetric hero: full-bleed headline above a two-column composition (copy + portrait card with a service ledger). No centred "hero template".
- Services as a **data ledger** — numbered rows with capability chips and platform marks, not repeated rounded cards.
- Deep-navy "standards" band and contact section to alternate rhythm; a single gold CTA colour throughout.
- Mobile-first: the layout is composed at 360 px upward, the mobile menu is a full-height sheet with a phone/email footer, and the floating WhatsApp button never overlaps the footer or the menu.

### Homepage sections

1. Sticky header with brand mark, desktop nav, scrollspy and primary CTA
2. Signature hero + five-service ticker strip
3. Profile / positioning statement and proof statistics
4. Services (five, numbered ledger rows)
5. Working standards (why choose us)
6. Toolkit by discipline
7. Certifications (original certificate documents, lightbox)
8. Contact and final CTA (direct contact panel + signature)
9. Footer and floating WhatsApp action

---

## Project structure

```
.
├── index.html                  # Homepage: meta, Open Graph, JSON-LD, all sections
├── css/
│   └── style.css               # Design tokens, components, mobile-first breakpoints
├── js/
│   └── script.js               # Nav, scroll state, scrollspy, reveal, lightbox
├── fonts/                      # Self-hosted Oswald + Manrope (SIL OFL)
├── images/                     # Original site photography (hero portrait)
├── assets/
│   ├── logo/                   # Original mark, inverse mark, favicon, touch icon
│   ├── icons/brands/           # Original vendor/platform SVG marks
│   ├── certificates/           # Original certificate documents + optimised thumbs
│   └── images/                 # Social card (PNG + editable SVG)
├── robots.txt
├── sitemap.xml
├── .nojekyll
└── README.md
```

All paths are **relative**, so the site works both at `https://<user>.github.io/portfolio/` and on a custom domain.

---

## Local preview

```sh
python3 -m http.server 8000
# then open http://localhost:8000/
```

To reproduce the GitHub Pages project subdirectory, serve the parent directory and open `http://localhost:8000/portfolio/`.

---

## Deployment (GitHub Pages)

1. Repository → **Settings → Pages**.
2. **Source:** Deploy from a branch → branch `main`, folder `/ (root)`.
3. Save. The site publishes at `https://asifiqbalgads.github.io/portfolio/`.
4. `.nojekyll` is included so files are served exactly as committed.

No build step is required.

---

## Implementation notes

- **No fake functionality.** There is no contact form: all contact actions use the real email, phone, WhatsApp and Calendly destinations. No simulated submission or success message exists.
- **Accessibility:** semantic landmarks, a skip link, visible focus states, `aria-expanded` on the menu toggle, focus return from the lightbox dialog, 44 px+ touch targets, keyboard-operable lightboxes, and reduced-motion support. Small gold text uses a darkened token (`#8a6512`) so small-text contrast meets WCAG AA (4.5:1+) on paper and white.
- **Performance:** a single CSS file and a single deferred JS file; locally hosted subset fonts; the four certificate images are lazy-loaded as ~20–30 KB WebP thumbs with the full-resolution originals opening only in the lightbox.
- **SEO:** descriptive title/description, Open Graph and Twitter cards with a dedicated 1200×630 social image, and Person JSON-LD (contact details, `knowsAbout`, `hasCredential`).
- **Noindex:** the demo uses `<meta name="robots" content="noindex, nofollow">` as required so it does not compete with the original website.

## Testing performed

Rendered and inspected in Chromium at **360, 390, 430, 768, 1024, 1280, 1440 and 1920 px**:

- zero horizontal overflow at every breakpoint (document `scrollWidth === clientWidth`);
- mobile menu open/close, Escape key, outside-click close, link close and focus return;
- scrollspy active states and sticky header elevation;
- certificate lightbox (open, close, backdrop click, Escape);
- no console errors, no failed requests, no broken images.

## Credits & licensing

- Oswald and Manrope — SIL Open Font License (see `fonts/`).
- Platform icons — original vendor marks from Simple Icons / Iconify Logos (CC0), retained from the existing website.
