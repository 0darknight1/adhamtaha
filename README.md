# Adham Taha — Personal Portfolio (Hostinger Production Build)

Modern, lightweight, bilingual (English / French) software engineering portfolio for **Adham Taha** — Full-Stack Developer specializing in ERP & Business Applications (Tangier, Morocco).

Live domain: `https://adhamtaha.com/`

## Architecture

Pure static HTML5, CSS3, and ES6+ JavaScript — zero Node.js, database, PHP, or external API requirements on Hostinger shared hosting.

```text
/ (Hostinger public_html root)
├── index.html                  # Main homepage (Hero + 3D sphere, About, Experience, 6 Featured Projects, Skills, Education, Contact)
├── style.css                   # Global design tokens (Dark/Light >= 4.5:1 WCAG AA), typography, responsive grid
├── app.js                      # Homepage data, SVG brand icons, EN/FR i18n, Dark/Light theme, contact form validation
├── orbit.js                    # Optimized 3D triangulated sphere (cached glow sprites, visibility/viewport pause, low-power fallback)
├── Adham-Taha-CV.pdf           # Downloadable authoritative CV
├── favicon.ico
├── robots.txt                  # Crawl rules + sitemap reference
├── sitemap.xml                 # Canonical URLs for /, /projects/, and all 12 project case studies
├── assets/
│   ├── at.svg                  # Personal brand mark
│   ├── inter.woff2             # Self-hosted Inter font
│   ├── fonts/
│   │   └── space-grotesk.woff2 # Self-hosted Space Grotesk font
│   ├── css/
│   │   └── projects.css        # Listing grid, filters, case study pages, adaptive gallery, lightbox
│   ├── js/
│   │   ├── projects-data.js    # Single source of truth for all 12 projects + EN/FR tag translations
│   │   └── projects-app.js     # Listing filters, scroll/filter state restore, case study renderer, accessible lightbox
│   └── projects/               # Optimized WebP screenshots + original PNG/JPG fallbacks
└── projects/
    ├── index.html              # Complete 12-project filterable archive
    ├── vogtis/index.html
    ├── veto-gc/index.html
    ├── awani-rachid/index.html
    ├── awani-wlad-lhaj/index.html
    ├── odoo-erp/index.html
    ├── madrasti/index.html
    ├── alami-jouets/index.html
    ├── la-famille-store/index.html
    ├── traiteur-al-akhawin/index.html
    ├── carivo/index.html
    ├── stoki/index.html
    └── gestion-des-optiques/index.html
```

## Run Locally

Serve the root folder over any static HTTP server (do not open via `file://`):

```bash
# Python
python -m http.server 8080

# Or PHP built-in server
php -S 127.0.0.1:8080
```

Then visit `http://127.0.0.1:8080/`.

## How to Customize

- **Personal information & links:** Edit `index.html` and `app.js` (About, Experience, Skills, Education).
- **Replace CV:** Overwrite `Adham-Taha-CV.pdf` at the project root keeping the same filename.
- **Add or edit a project:** Update `assets/js/projects-data.js` (single source of truth for homepage featured cards, `/projects/` listing, category counts, and case studies), add optimized `.webp` + `.png`/`.jpg` assets to `assets/projects/`, create `/projects/<slug>/index.html`, and add its canonical URL to `sitemap.xml`.
- **Contact form:** Configured with Web3Forms (`app.js`) with client-side validation, spam honeypot (`botcheck`), loading/error states, and duplicate-submit protection.

## Deploy on Hostinger

1. Open Hostinger **hPanel → File Manager → `public_html`**.
2. Upload **`Adham-Taha-Portfolio-Hostinger-Final.zip`**.
3. Extract directly inside `public_html` (`index.html` is already at the ZIP root — no extra nested folder).
4. Note: If your Hostinger site is connected to GitHub auto-deploy (`0darknight1/adhamtaha`), pushing to `main` automatically publishes updates.
