# Croydon Plumbing Solutions — Website

Static single-page site (HTML/CSS/JS, no build step) for Croydon Plumbing Solutions — plumbing, heating and bathroom services across Croydon, South London and Surrey. Hosted on GitHub Pages.

## Quick start (local preview)

```bash
python3 -m http.server 8000
# Open http://localhost:8000
```

## Contact form — OWNER ACTION NEEDED

The contact form is **fail-safe by design** and is wired for Formspree:

- app.js holds one constant, `FORMSPREE_ENDPOINT`, documented with an OWNER TODO.
- **While it is unconfigured**, submitting the form shows a clear notice telling the visitor to call or email instead. Nothing is sent anywhere, no mail client silently opens.
- **Once configured**, the form POSTs via `fetch` (Formspree JSON API) and shows a success or failure message; the submit button is disabled while sending.
- Visitors with JavaScript disabled see a `<noscript>` message with the phone number and email.

### To activate the form (2 steps)

1. Create an account at https://formspree.io and add a form; copy the endpoint URL (looks like `https://formspree.io/f/abcdwxyz`).
2. Paste it over `https://formspree.io/f/YOUR-FORM-ID-HERE` in the `FORMSPREE_ENDPOINT` constant near the top of the "Contact form (Formspree, fail-safe)" section in `app.js`, then redeploy.

Done — every future submission lands in your Formspree inbox (which can forward to email, Airtable, Zapier, etc.).

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | Single-page site (hero, services, why-us, gallery, testimonials, FAQ, contact) |
| `app.js` | Nav, animations, carousel, FAQ accordion, and the fail-safe contact-form logic |
| `styles.css` | Full stylesheet |
| `blog/*.html` | Three short SEO articles |
| `assets/images/` | Project gallery photos and icons |

## Deploy (GitHub Pages)

1. Settings → Pages → Source: **Deploy from a branch** → `main` / `(root)`.
2. The site is served at `https://senatorpablo.github.io/croydon-plumbing/` (canonical URL is already set in `index.html`).

## Editing notes

- Colours/typography live in `styles.css` (`:root` variables).
- The contact form's only configuration point is `FORMSPREE_ENDPOINT` in `app.js` — nothing else needs editing to go live.
