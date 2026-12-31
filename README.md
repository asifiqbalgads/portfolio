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
| Portrait | `images/md-asif-iqbal-*.webp`, and `images/md-asif-iqbal.jpg` for search engines |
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

- The page is open to search engines (`index, follow`), with one canonical address: https://asifiqbalgads.github.io/portfolio/
- Title, description and the structured data (`application/ld+json`: the person, services, certificates and questions) are in the `<head>` of `index.html`. If a service, certificate, question or phone number changes on the page, change it there too.
- After a real content change, update `<lastmod>` in `sitemap.xml`.
- There is no `robots.txt` here on purpose. Search engines only read that file at the root of a domain, never in a folder such as `/portfolio/`. The sitemap is submitted in Search Console instead.
- Keep `googlec5878d4d0aa04dbe.html` (Search Console ownership) and `a6f42d68312f5d573ccf4b0b325be397.txt` (IndexNow, used by Bing), and the `msvalidate.01` line in `index.html` (Bing Webmaster Tools). Removing them ends the verification.

## After changing CSS, JavaScript or a logo

Browsers keep old copies for a while. In `index.html`, change the number after `?v=` on that file (today's date works) so visitors get the new one straight away.

## Preview on a computer

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000/
