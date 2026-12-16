# Falcon1 Real Estate Services — website

Static website (HTML/CSS/JS, no build step). Upload the whole folder to any host
(Netlify, Vercel, GitHub Pages, Hostinger, cPanel).

## Pages
- `index.html` — home: hero, quick search, services, featured listings, broker profile, process, areas, FAQ, contact form
- `listings.html` — all lots/property for sale and condos/houses for rent, with sale/rent tabs, search, type, area and price sort

## Before going live, replace these placeholders
1. Phone `+63 9XX XXX XXXX` / `tel:+639000000000` — in `index.html`, `listings.html`, `llms.txt`
2. Email `info@falcon1realestate.com` — same files plus `assets/js/main.js` (CONTACT_EMAIL)
3. Domain `https://www.falcon1realestate.com` — canonical, Open Graph, JSON-LD, `sitemap.xml`, `robots.txt`, `llms.txt`
4. Facebook / Messenger links `facebook.com/falcon1realestate`, `m.me/falcon1realestate`
5. Office street address (JSON-LD `address` and the Contact section)
6. **Listings are SAMPLE DATA.** Replace titles, prices, specs and the SVG illustrations in
   `assets/img/listings/` with real properties and real photos (JPG/WebP, 1200x750 recommended).
7. Review the FAQ and "About" text so every claim (financing help, no buyer fee, hours) matches how you work.

## SEO / AEO / GEO included
- Unique titles, meta descriptions, canonical, Open Graph and Twitter cards, `en-PH` + geo meta tags
- JSON-LD: RealEstateAgent/LocalBusiness, Person (broker with PRC credential), WebSite, FAQPage,
  BreadcrumbList, ItemList of RealEstateListing with PHP Offers
- Question-style FAQ with direct answers (answer engines), `llms.txt` summary for AI search,
  robots.txt allowing AI crawlers, sitemap.xml
- Semantic HTML, accessible labels, fast (no frameworks), lazy-loaded images, mobile-first layout

After launch: add the site to Google Search Console and Bing Webmaster Tools, submit `sitemap.xml`,
and create/verify a Google Business Profile with the same name, address and phone.

## Contact form
Forms open the visitor's email app with a pre-filled message. For inbox delivery without email apps,
connect a form service (Formspree, Netlify Forms) in `assets/js/main.js`.
