# PT MAS INVEST GROUP website

A responsive bilingual (English and Arabic) Next.js website starter for PT MAS INVEST GROUP.

## Requirements
- Node.js 20 LTS recommended
- npm

## Run on Windows
1. Extract this ZIP.
2. Open the extracted folder in VS Code.
3. Open Terminal > New Terminal.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open http://localhost:3000

## Build for production
Run `npm run build`, then `npm start`.

## Update before launch
- Confirm that `https://ptmasinvestgroup.com` is the final domain. Update `metadataBase`, sitemap and robots if the domain changes.
- Confirm the exact product packaging/photos and product specifications. The homepage and product pages now show the supplied real charcoal/carton photographs and clearly marked media slots for the remaining company product and factory photos.
- Confirm whether 2.2 kg, 2.5 kg and 2.6 kg are carton/net weights and add packaging images.
- Confirm the exact company map pin. The embedded map searches the supplied address and should be checked before launch.
- Add a verified company email inbox and test `info@ptmasinvestgroup.com`.
- Replace/extend the sample copy with legally approved company profile, certifications, factory details and export destinations only when verified.

## Included
- Language switcher: EN / AR (Arabic RTL)
- WhatsApp inquiry links and email links
- Product inquiry cards for natural coconut-shell charcoal: raw shells, square briquettes, hexagonal briquettes and BBQ charcoal
- Cinematic product image gallery with motion effects and floating WhatsApp contact button
- Product inquiry cards with request-a-quote wording (no invented prices)
- Google Maps embed based on supplied address
- Basic SEO metadata, sitemap, robots.txt
- Basic security headers
- Responsive layout and reduced-motion accessibility support

## Security and SEO note
This is a front-end company website starter, not a security audit or guarantee of Google ranking. Configure HTTPS at the hosting provider, keep server secrets out of client code, and register the final domain in Google Search Console after deployment.


## Added pages and design updates
- `/products` — 13 briquette shapes, Shisha / BBQ filters, product specifications, general quality standards, custom-size reference table, and packaging section.
- `/gallery` — product gallery plus reserved spaces for the company's real factory photographs and production video.
- `/contact` — inquiry form that prepares a WhatsApp message, company contact details, and location map.
- `/about` and `/blog` — company profile and news landing page.
- A moving export announcement ticker and subtle rising ember animation over product images.
- Footer navigation and PT MAS INVEST GROUP contact details.

### Before publishing
The Products page no longer loads product-shape or packaging photos from the reference company website. Missing product photos, factory images and the production video display marked upload locations instead.

## Media replacement guide (Arabic)
See `MEDIA_GUIDE_AR.md` for the exact file paths used for carton photos, product-photo slots, the About factory image, Gallery production photos, and the production video. Replace files using the same names to keep the existing design unchanged.

### Language and media updates
- The home page language selector now offers English and Arabic only (English is the default).
- The four supplied real product/carton photos are stored under `public/images/real-products/`.
- The 12 remaining product-photo positions, factory image, gallery images and production video have clearly labeled file-path slots. Add your own approved media using the exact paths in `MEDIA_GUIDE_AR.md`.
- WhatsApp floating button has been made smaller and the logo display size has been increased.
- Metadata, Open Graph and Twitter card information have been updated for search/social previews. SEO does not guarantee ranking; verify the final domain and submit the sitemap in Google Search Console after launch.


## GitHub Pages deployment
This project is configured for the repository URL `https://maherqubaty.github.io/pt-mas-invest-group/`. The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the static export and publishes the `out` directory. In GitHub, set **Settings → Pages → Build and deployment → Source: GitHub Actions**. Do not change the custom-domain DNS until the GitHub Pages URL has been tested successfully.

## Google SEO
The project includes page metadata, canonical URLs, Open Graph/Twitter metadata, a sitemap, robots.txt and Organization structured data. After the final domain is serving this build over HTTPS, verify the domain in Google Search Console and submit `https://ptmasinvestgroup.com/sitemap.xml`. Google controls crawl and indexing timing; SEO setup cannot guarantee immediate indexing or ranking.
