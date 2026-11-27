# Free Prompt Cheat Sheet (GitHub Pages)

Static GitHub Pages site for Ada's **Free Prompt Cheat Sheet** (Level 1 of *Level Up with AI*).

## What's included

The site lives in `src/`; paths in this list are relative to it.

- `index.html` — Landing page with one primary action (the email signup):
  - Hero, **before / after** prompt examples and a word by word tagline section
  - Benefits, three step "how it works" and the **4 part prompt** formula + copyable template
  - An interactive **prompt builder** with presets and one click copy
  - All **8 Level 1 prompting rules**, series roadmap, FAQ (with FAQ schema) and signup form
  - Built-in **Print / Save as PDF** stylesheet (`@media print`)
  - AI-generated character disclosure
- `privacy.html`, `terms.html`, `404.html` — Legal pages and custom "not found" page
- `styles.css` — Flat dark theme (no external fonts, scripts, or trackers)
- `script.js` — Vanilla JS for the builder, copy and print buttons, form validation, mobile menu and scroll effects
- `assets/ada-avatar.jpg` — Copy of Ada's profile portrait
- `assets/fonts/` — Self-hosted Geist and Geist Mono (SIL Open Font License, see `OFL.txt`). Icons are inline [Phosphor](https://phosphoricons.com) SVGs (MIT)

Outside `src/`, `.github/workflows/pages.yml` deploys the site.

## Before publishing (one-time setup)

1. **Email signup:** `<form id="email-form">` in `src/index.html` sends signups to `https://ada-cheatsheet-email.ada-20261127.workers.dev` (both `action` and `data-endpoint`). If the endpoint changes, update both.
2. **Review the legal pages:** check `src/privacy.html` and `src/terms.html`. Add an imprint or contact details if your market requires them (e.g. EU/Germany). If what the Worker collects changes, update the privacy policy.
3. **Add your social links** (optional) to the footer in `src/index.html`.

## Deploying to GitHub Pages

Every push to `main` of the `ada20261127.github.io` repository runs `.github/workflows/pages.yml`, which publishes the contents of `src/`. One-time setup: set **Settings → Pages → Source** to **GitHub Actions**. The site is served at `https://ada20261127.github.io`.

## Preview locally

From the repository root:

```bash
python3 -m http.server 8000 -d src
```

Then open `http://localhost:8000` in your browser.
