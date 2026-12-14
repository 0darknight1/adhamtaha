# Quality Assurance & Test Report — Portfolio Case-Study Architecture

**Date:** 2026-12-14  
**Environment:** Local PHP 8.5 static server & headless Google Chrome DevTools Protocol suite  
**Deployment Target:** Hostinger Shared Hosting (`public_html`)

---

## 1. Completed Architecture Changes

- **Removed all public interactive demo applications** (`/demos/`) and unused heavy JS demo libraries (`assets/libraries/`), archiving them safely outside production at `C:\xampp\htdocs\Adham-Taha-Portfolio-Demos-Archive-BACKUP`.
- **Dedicated Projects Listing Page (`/projects/index.html`)**: 3-column desktop / 2-column tablet / 1-column mobile clickable card grid covering all **11 projects** (6 Featured + 5 Additional) with smooth client-side filtering across all **7 categories** (`All Projects`, `Web Applications`, `E-commerce`, `ERP & Business Solutions`, `Corporate Websites`, `Educational Platforms`, `Desktop Applications`).
- **11 Dedicated Individual Project Details Pages (`/projects/<slug>/index.html`)**: Real static URLs supporting direct navigation and browser refresh (`F5`) on Hostinger without server rewrites.
- **Interactive Screenshot Gallery Lightbox**: Enlarge any screenshot, navigate prev/next via buttons or arrow keys, toggle fullscreen, close with `Escape`, and swipe on mobile touchscreens. Concept mockups are clearly labeled as illustrative mockups.
- **State Preservation on Return**: Clicking **Back to Projects** restores the visitor's selected category filter and scroll position via `sessionStorage`.
- **Homepage Integration**: Displays the 6 Featured Projects as clickable cards linking directly to `/projects/<slug>/index.html` plus a prominent **View All Projects** button linking to `/projects/index.html`.

---

## 2. Automated Browser Verification Results

| Verification Check | Details | Result |
| :--- | :--- | :--- |
| **Homepage (`index.html`)** | 6 featured project cards linking to `/projects/<slug>/index.html`, `"View All Projects"` CTA present, zero `demos/` links, zero broken images | **PASS** |
| **Projects Listing (`/projects/index.html`)** | All 7 category filters tested (`all: 11, web: 9, ecommerce: 4, erp: 5, corporate: 2, education: 1, desktop: 1`), zero broken images | **PASS** |
| **All 11 Case-Study Pages** | Loaded all 11 static URLs, verified headings, structured case-study sections, and screenshot galleries | **PASS** |
| **Browser Refresh (`Page.reload`)** | Reloaded `/projects/veto-gc/index.html` directly — rendered `VETO-GC` cleanly | **PASS** |
| **Screenshot Lightbox** | Opened cover screenshot (`1 / 2`), stepped next (`2 / 2`), closed via `Escape` key | **PASS** |
| **Back-to-Projects State Restore** | Filtered to `ERP`, navigated to `VETO-GC`, clicked `Back to Projects` → restored `erp` filter (`5` cards) | **PASS** |
| **EN/FR & Dark/Light Modes** | Tested switching to French (`← Retour aux projets`) and Light Mode on detail pages | **PASS** |
| **Responsive Overflows** | Verified `0px` horizontal overflow at `320, 375, 430, 768, 1024, 1440px` on Home, Listing & Detail pages | **PASS** |
| **Console & Network** | DevTools Runtime exception & HTTP 4xx/5xx listener across all 13 pages | **0 Console Errors / 0 Failed Requests** |

---

## 3. Bugs Caught & Fixed During QA

1. **Global `<header>` & `<nav>` CSS selector leak (`style.css`):** Visual inspection of `/projects/veto-gc/index.html` caught that `<header class="cs-hero">` inherited `position: fixed; top: 0` from the global `header` rule (and `<nav class="cs-pager">` would inherit mobile hiding from global `nav`). Scoped both rules strictly to `#site-header` and `#navigation` and visually re-verified the fixed page.
2. **Card title trailing purple dot inconsistency (`projects.css`):** Removed inherited `h2::after` period on `.p-title` so project card headings match identically between Homepage and `/projects/`.
3. **Mobile screenshot capture timing:** Re-captured `awani-wlad-lhaj-mobile.png` (`188 KB`) with full paint settle before removing `/demos/`.
