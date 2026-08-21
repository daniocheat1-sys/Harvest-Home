# Harvest & Home

A single-page, farm-to-table landing site for Harvest & Home, a small organic farm selling weekly produce boxes. The page introduces the farm, tells its story, showcases its four core crops (yam, carrots, tomatoes, potatoes), builds trust with customer testimonials, and collects newsletter signups — with a working "Add to Box" cart experience along the way.

## Tech stack

- Plain HTML5 (semantic markup), CSS3 (Grid/Flexbox, custom properties, scroll-triggered reveal animations), and vanilla JavaScript — no framework or build step required.
- Google Fonts: Playfair Display (headings) and Lato (body).
- Netlify Forms for the newsletter signup (serverless, no backend code).

## Running locally

Open `index.html` directly in a browser, or serve it with the Netlify CLI to emulate Netlify Forms locally:

```bash
netlify dev --port 8889
```

Then visit `http://localhost:8889`.

## Project structure

- `index.html` — all page content and sections
- `styles.css` — design tokens, layout, and animations
- `script.js` — mobile nav, scroll reveals, cart drawer, newsletter AJAX submission
- `netlify.toml` — publish directory configuration

## Deployment

Deploys as a static site on Netlify. No build command is required since there is no build step — the publish directory is the project root.
