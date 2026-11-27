# Cheat Sheet Site

Instructions for AI agents working in this repository.

Static GitHub Pages site for Ada's free prompt cheat sheet, with an email signup form. See `README.md` for the full description.

## Working on the site

- Plain HTML, CSS and vanilla JavaScript in `src/` (`index.html`, `styles.css`, `script.js`, `assets/`). No build step. Keep it free of external fonts, scripts and trackers.
- Preview from the repository root with `python3 -m http.server 8000 -d src`.
- The signup form posts to the email Worker. Keep `action` and `data-endpoint` on `<form id="email-form">` identical.
- Keep the AI-generated character disclosure on the page.

## Publishing

- Every push to `main` deploys `src/` to `https://ada20261127.github.io` through `.github/workflows/pages.yml`. Only files in `src/` are published.
- The repository is public. Never add private details (personal email addresses, secrets, internal plans) to any file or commit message, including this one.
