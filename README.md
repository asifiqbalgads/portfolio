# Md. Asif Iqbal, portfolio

One-page portfolio for Md. Asif Iqbal: SEO, Google Ads, web design and conversion tracking for local service businesses.

Live: https://asifiqbalgads.github.io/portfolio/

Plain HTML, CSS and JavaScript. There is no build step: GitHub Pages serves this folder as it is.

## Where things are

| To change | Edit |
| --- | --- |
| Text, links, sections | `index.html` |
| Colours, spacing, layout | `css/style.css` (colours are at the top, under `:root`) |
| Menu, search example, contact message, certificates | `js/script.js` |
| Portrait | `images/portrait-cutout.webp`, `images/portrait-cutout-560.webp`, `images/portrait-avatar.webp` |
| Logo | `assets/logo/logo-*.svg` |
| Browser tab icon | `favicon.ico`, `assets/logo/site-icon.svg`, `assets/logo/site-icon-180.png` (phones) |
| Photos in the website demo | `images/demo/` |
| Platform logos | `assets/icons/brands/` |
| Certificates | `assets/certificates/`, small versions in `thumbs/` |
| Image shown when the link is shared | `assets/images/portfolio-share.jpg` (1200 x 630) |

## Design notes

- The logo is an A with an i cut out of it. The gold dot stands for one customer, and it is the same dot that travels down the services section.
- Colours: ink `#021520`, gold `#f0b429`, mist `#eef0f3`, white. Teal `#00d4aa` marks a recorded enquiry only. Headings are ink, and the closing phrase (`class="hl"`) runs from ink into gold. On dark sections it runs from white into gold.
- Typeface: Mona Sans, self-hosted, SIL Open Font License (`fonts/LICENSE-MonaSans.txt`).
- The results page, map, website and tracking pictures in the services section are examples drawn in HTML. They are not client work, and they use whatever search the visitor types. The kitchen photos in the website demo are 3D renders made for this site, so there is no photo licence to worry about.

## Search engines

The page carries `<meta name="robots" content="noindex, nofollow">`, so Google does not list it. Delete that line in `index.html` to allow indexing.

## After changing CSS, JavaScript or a logo

Browsers keep old copies for a while. In `index.html`, change the number after `?v=` on that file (today's date works) so visitors get the new one straight away.

## Preview on a computer

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000/
