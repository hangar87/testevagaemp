# Versalo landing page

One-page landing page for **Versalo**, a fictional Shopify app that translates a store into 30 languages in one click.

**Live:** https://versalo-translate.netlify.app/

## Stack

Plain HTML, CSS and vanilla JavaScript. There is no framework and no build step, so the page ships the minimum bytes and scores well on mobile PageSpeed.

- `index.html`: markup, SEO and Open Graph tags
- `styles.css`: design tokens, layout and responsive rules
- `main.js`: signup form validation, lead event, live translation preview
- `assets/`: self-hosted fonts (Bricolage Grotesque, Geist) and the Open Graph image
- `netlify.toml`: publish settings and cache headers

## Requirements covered

| Requirement | Where |
| --- | --- |
| Headline "Sell in 30 languages by Friday" | Hero `<h1>` |
| Three benefit blocks | `#benefits` |
| Pricing card: Starter, $19/month | `#pricing` |
| Signup form with inline errors and success message (no reload) | `#signup`, `main.js` |
| `window.dataLayer.push({event: "generate_lead", plan: "starter"})` on success | `main.js` |
| Title, meta description, Open Graph title, description and image, canonical | `<head>` |
| No sideways scrolling at 390 px | Tested at 390 × 844 |
| Mobile PageSpeed 90+ | Lighthouse mobile: Performance 99, Accessibility, Best Practices and SEO 100 |

## Run locally

Any static server works:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.
