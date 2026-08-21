# AGENTS.md

## Project architecture

Static single-page site, no build step. Everything lives in the project root:

- `index.html` — full page markup, organized by `<section>` matching the site's information architecture (header, hero, about, produce, testimonials, newsletter CTA, footer). All product data (name, description, price) is inline in the markup, not fetched from an API.
- `styles.css` — single stylesheet. Design tokens (colors, fonts, spacing) are defined as CSS custom properties at the top under `:root`. Sections are styled top-to-bottom in the same order they appear in `index.html`.
- `script.js` — vanilla JS, no dependencies. Handles: mobile nav toggle, `IntersectionObserver`-based scroll reveals (`.reveal-scroll` class), an in-memory cart (no persistence — resets on page reload, this is intentional since there's no checkout backend), and the newsletter form's AJAX submission to Netlify Forms.
- `netlify.toml` — sets `publish = "."` since the site has no build output directory.

## Conventions

- Product images are hand-drawn inline SVGs (no external image assets), keeping the page dependency-free and fast-loading. If real photography is added later, replace the `.produce-image` SVGs with `<img>` tags and add `loading="lazy"`.
- Color palette and typography are defined once as CSS variables in `styles.css` — reuse those tokens rather than hardcoding hex values or font names elsewhere.
- Animations are CSS-first (`@keyframes`, `transition`) with JS only toggling classes (`.is-visible`, `.is-open`) — avoid adding a JS animation library.

## Non-obvious decisions

- The cart ("Add to Box" / cart drawer) is intentionally client-side only with no persistence or real checkout — it's a UX enhancement to demonstrate interactivity, not a transactional e-commerce flow. If real checkout is needed, that would require a payment integration and a database for order state (see the `netlify-database` skill), which is out of scope for this landing page.
- The newsletter form uses Netlify Forms (`data-netlify="true"` + AJAX submit in `script.js`) rather than a custom serverless function, since it only needs to capture an email address with spam protection (honeypot field) — no custom processing logic is needed.
