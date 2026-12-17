# ITkasta.com static landing

Static international landing for the ITkasta AI pedestrian-detection camera. English is served from `/`; German, French, Spanish, Italian, Polish, Dutch and Portuguese use `/de/`, `/fr/`, `/es/`, `/it/`, `/pl/`, `/nl/` and `/pt/`. The project has no build step, database, CMS or analytics. Enquiries are handled by Formspree.

## Local preview

```bash
python3 -m http.server 4173
```

Open `http://127.0.0.1:4173/`.

Check the localized routes as well:

```text
http://127.0.0.1:4173/de/
http://127.0.0.1:4173/fr/
http://127.0.0.1:4173/es/
http://127.0.0.1:4173/it/
http://127.0.0.1:4173/pl/
http://127.0.0.1:4173/nl/
http://127.0.0.1:4173/pt/
http://127.0.0.1:4173/insights/
http://127.0.0.1:4173/insights/how-ai-pedestrian-detection-cameras-work/
```

Every locale has a product page, privacy notice, Insights index and localized guide. All pages share the same root-relative CSS, fonts, images and video paths so nested routes work both locally and on the `itkasta.com` custom domain.

## Publish with GitHub Pages

1. Create a public GitHub repository, for example `timakon/itkasta-com`.
2. Push the contents of this folder to the `main` branch.
3. Open `Settings → Pages` in the repository.
4. Select `Deploy from a branch`, branch `main`, folder `/ (root)`.
5. Keep the custom domain set to `itkasta.com`. The included `CNAME` file preserves it during deployments.
6. Test the temporary `github.io` address before changing DNS.
7. After the DNS switch completes, enable `Enforce HTTPS`.

The site publishes directly from the repository root. No GitHub Actions workflow is required.

## DNS records

Set the apex `A` records to:

```text
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

Set `www` to:

```text
CNAME timakon.github.io.
```

Do not change the existing MX or SPF/TXT records used by email.

## Start Google indexing

After `https://itkasta.com/` is live:

1. Add `itkasta.com` as a Domain property in Google Search Console.
2. Add Google's verification TXT record without replacing existing TXT records.
3. Submit `https://itkasta.com/sitemap.xml` in `Indexing → Sitemaps`.
4. Inspect the English home page and one representative localized URL, then request indexing after each material update. The submitted sitemap exposes the full locale set.

## International SEO

- Canonical and reciprocal `hreflang` links are declared on every locale page.
- `sitemap.xml` lists all 48 localized URLs and their reciprocal alternates.
- Each locale includes localized WebPage, Service, VideoObject and FAQPage structured data under the shared ITkasta organization.
- Language switches appear in the desktop header, mobile menu and footer.
- Product, privacy, Insights and article pages use the same locale-prefixed URL structure.

## Insights publishing

English articles live under `/insights/<slug>/`; localized equivalents use `/<locale>/insights/<slug>/`. Each article includes a canonical URL, Article or BlogPosting JSON-LD, a visible publication date, descriptive media, internal links and source links for factual safety guidance. Add every published URL to each localized Insights index and `sitemap.xml`, then verify it locally before pushing.

All three guides are available in all eight locales. The English routes are `/insights/how-ai-pedestrian-detection-cameras-work/`, `/insights/prevent-forklift-pedestrian-collisions/` and `/insights/forklift-blind-spots/`.

## Lead form

All eight locale forms post to Formspree form `xyeypeab`. The forms work without JavaScript; `assets/site.js` adds inline loading, success and error states when JavaScript is available. The endpoint is public configuration, while recipient addresses and submissions remain in the Formspree account.

Before promoting the site, set Formspree's **Restrict to Domain** option to `itkasta.com` and send one manual test enquiry to confirm the configured recipient receives it.

## Homepage regression checks

Run the zero-dependency checks with Node.js:

```bash
node --test tests/homepage-seo.test.mjs
```

They cover the approved English SEO copy, metadata and JSON-LD consistency, configuration-section order, the five retained Deployment cards, the trial-installation contact link, the Formspree field contract and local links. Use the local preview for responsive visual checks; these tests do not send enquiries or verify email delivery.
