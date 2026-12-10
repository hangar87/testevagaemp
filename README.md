# Versalo landing page

One-page landing page for **Versalo**, a fictional Shopify app that translates a store into 30 languages in one click.

**Live:** https://versalo-translate.netlify.app/

## Stack

Next.js 16 (App Router) with React 19 and TypeScript, built as a **static export**. `next build` writes plain HTML, CSS and JS to `out/`, which Netlify serves from its CDN. There is no Node server at runtime.

- `app/layout.tsx`: metadata (title, description, canonical, Open Graph), fonts through `next/font`, `dataLayer` setup
- `app/page.tsx`: the page, rendered to static HTML at build time
- `app/not-found.tsx`: 404 page
- `app/globals.css`: design tokens, layout and responsive rules
- `components/SignupForm.tsx`: form validation, success state, lead event (client component)
- `components/LanguageDemo.tsx`: live translation preview in the hero (client component)
- `components/SmoothScroll.tsx`: smooth scrolling for in-page links (client component)
- `lib/content.ts`: page copy and data
- `scripts/postbuild.mjs`: prepares the HTML for hosting and generates the Content-Security-Policy
- `netlify.toml`: build settings, security and cache headers

Only the form, the preview and smooth scrolling run on the client. Everything else ships as HTML.

## Requirements covered

| Requirement | Where |
| --- | --- |
| Headline "Sell in 30 languages by Friday" | Hero `<h1>` in `app/page.tsx` |
| Three benefit blocks | `#benefits` |
| Pricing card: Starter, $19/month | `#pricing` |
| Signup form with inline errors and success message (no reload) | `components/SignupForm.tsx` |
| `window.dataLayer.push({event: "generate_lead", plan: "starter"})` on success | `components/SignupForm.tsx` |
| Title, meta description, Open Graph title, description and image, canonical | `metadata` in `app/layout.tsx` |
| No sideways scrolling at 390 px | Tested at 390 × 844 |
| Mobile PageSpeed 90+ | Lighthouse mobile: Performance 99 to 100, Accessibility, Best Practices and SEO 100 |

## Security

- **No server attack surface.** Static export means no API routes, server actions, middleware or image optimizer running in production.
- **Strict Content-Security-Policy.** `default-src 'none'`. Scripts are allowed only from this origin or by the SHA-256 hash of each inline script Next.js emitted in that build, so an injected script does not run. No inline styles, no `eval`, `frame-ancestors 'none'`.
- **Headers:** HSTS, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Cross-Origin-Opener-Policy` and a `Permissions-Policy` that turns off camera, microphone, geolocation and payment.
- **No third parties.** Fonts and images are self-hosted. The page loads nothing from other origins.
- **Form input** is rendered by React as text (never as HTML), trimmed and length-limited. It is not sent anywhere: this demo has no backend.
- **Dependencies** are pinned to exact versions with a lockfile. `npm audit` reports 0 vulnerabilities. No production source maps.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm ci
npm run dev        # development server at http://localhost:3000
npm run build      # static site in out/, plus out/_headers with the CSP
npm run typecheck
```
