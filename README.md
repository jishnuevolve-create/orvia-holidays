# ORVIA Holidays website

Single-page React site with a working consultation request form.

## Run it

```
npm install
npm run dev      # development, http://localhost:5173
npm run build    # type-check, build and prerender into dist/
npm start        # production server, http://localhost:8080
npm test         # enquiry backend tests
```

Needs Node 22.18 or newer.

## Before launch

1. **Company details:** phone, email, address, WhatsApp and social links are in `src/config/company.ts`. Empty ones show a marked placeholder.
2. **Privacy Policy and Terms:** replace the placeholder text in `src/sections/Footer.tsx`.
3. **Domain:** copy `.env.example` to `.env` and set `VITE_SITE_URL`, then rebuild. This adds the canonical link, `og:url` and sitemap.
4. **Enquiry delivery:** see below.

## Where enquiries go

The form posts to `/api/enquiry`. The server validates the request and sends a copy to every destination set in `.env`:

| Destination | Setting |
| --- | --- |
| File on the server (default) | `ENQUIRY_FILE`, `data/enquiries.jsonl` unless changed |
| Google Sheets, Zapier, Make or a CRM | `ENQUIRY_WEBHOOK_URL` (script for Sheets in `docs/google-sheets.gs`) |
| Email through Resend | `RESEND_API_KEY`, `ENQUIRY_EMAIL_FROM`, `ENQUIRY_EMAIL_TO` |

The visitor sees the thank-you message only after at least one destination accepts the request. Set up email or a webhook before launch, otherwise nobody is notified of new enquiries. Failed deliveries are written to the server log with a reference number.

## Hosting

- **Any Node host** (VPS, Render, Railway): run `npm run build`, then `npm start`. On hosts that wipe the disk on deploy, do not rely on the file.
- **Static hosting only:** upload `dist/` and set `VITE_ENQUIRY_ENDPOINT` to a form service such as Formspree before building.

### Client preview (GitHub Pages)

Every push to `main` publishes https://jishnuevolve-create.github.io/orvia-holidays/ through `.github/workflows/preview.yml`. The preview is hidden from search engines and its form sends nothing. Setting Pages > Source to "GitHub Actions" in the repository settings avoids a blank page for a minute after each push.

The preview settings (`BASE_PATH`, `VITE_PREVIEW`) live only in that workflow. A normal `npm run build` is ready for the main domain.

## Where things are

- `src/content/`: destinations, services, gallery and photos
- `src/sections/`: one file per page section
- `src/styles/index.css`: colours, type and other design tokens
- `shared/enquiry.ts`: form fields and validation, used by the page and the server
- `public/brand/`: official logo, colour and white, extracted from the supplied PDF

Photos are from Unsplash. Its CDN serves AVIF or WebP at the right size and turns each one into the logo blue and white (`SHADE` in `src/content/images.ts`).

The site uses two colours only: the logo blue, `#1b78b5`, and white. Headings use Young Serif and text uses Montserrat, the closest open-licence matches to the lettering in the logo.
