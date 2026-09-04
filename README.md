# ITkasta.com static landing

Static international landing for the ITkasta AI pedestrian-detection camera. English is served from `/`, German from `/de/` and French from `/fr/`. The project has no build step, database, CMS or analytics. Enquiries are handled by Formspree.

## Local preview

```bash
python3 -m http.server 4173
```

Open `http://127.0.0.1:4173/`.

Check the localized routes as well:

```text
http://127.0.0.1:4173/de/
http://127.0.0.1:4173/fr/
```

The three pages share the same CSS, fonts, images and video. Locale HTML uses relative `../assets/` paths so it works both locally and on GitHub Pages.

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
4. Inspect `https://itkasta.com/`, `https://itkasta.com/de/` and `https://itkasta.com/fr/`, then request indexing once for each locale.

## International SEO

- Canonical and reciprocal `hreflang` links are declared on every locale page.
- `sitemap.xml` lists the three locale URLs and the English privacy page.
- Each locale includes localized WebPage, Product, VideoObject and FAQPage structured data under the shared ITkasta organization.
- Language switches appear in the desktop header, mobile menu and footer.
- The privacy page remains English and is labelled accordingly from DE and FR.

## Lead form

All three locale forms post to Formspree form `xyeypeab`. The forms work without JavaScript; `assets/site.js` adds inline loading, success and error states when JavaScript is available. The endpoint is public configuration, while recipient addresses and submissions remain in the Formspree account.

Before promoting the site, set Formspree's **Restrict to Domain** option to `itkasta.com` and send one manual test enquiry to confirm the configured recipient receives it.
