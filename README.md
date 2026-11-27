# Free Prompt Cheat Sheet (GitHub Pages)

Static GitHub Pages site for Ada's **Free Prompt Cheat Sheet** (Level 1 of *Level Up with AI*, from [monetization.md](../ada20261127/monetization.md) and [curriculum.md](../ada20261127/curriculum.md)).

## What's included

- `index.html` — Single-page static site featuring:
  - The **4-Part Prompt** formula (Level 1 · Ep 1.2) + copyable master template
  - An interactive **4-Part Prompt Builder** with presets from Episodes 1.1–1.3 and one-click copy
  - **Before / After** prompt cards straight from Level 1 scripts
  - All **8 Level 1 prompting rules** with copyable snippets and "Try today" actions
  - Email signup card (for the downloadable cheat sheet + weekly tips)
  - Built-in **Print / Save as PDF** stylesheet (`@media print`)
  - AI-generated character disclosure
- `styles.css` — Self-contained styling (zero external fonts, scripts, or trackers)
- `script.js` — Vanilla JS for the prompt builder, copy buttons, print button, and form validation
- `assets/ada-avatar.jpg` — Copy of Ada's profile portrait
- `.nojekyll` — Tells GitHub Pages to serve files directly without Jekyll processing

## Before publishing (one-time setup)

1. **Cloudflare Worker:** `<form id="email-form">` in `index.html` already points to `https://ada-cheatsheet-email.ada-20261127.workers.dev` (both `action` and `data-endpoint`). To deploy or change the Worker, see [../ada20261127.worker/](../ada20261127.worker/README.md) (Cloudflare Workers + Resend, with optional Proton Mail `Reply-To`).
2. **Add your links in the footer** (optional):
   Add your social links and, if required in your market (e.g. EU/Germany), your privacy policy / imprint links in the footer comment slot in `index.html`.

## Deploying to GitHub Pages

This folder is the root of the `ada20261127.github.io` repository: push its contents to the `main` branch of that repository, then set **Settings → Pages → Source** to **Deploy from a branch** (`main`, `/ (root)`). The site is served at `https://ada20261127.github.io`.

## Preview locally

From this folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.
