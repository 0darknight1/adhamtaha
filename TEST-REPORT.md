# Portfolio UI/UX Optimization & QA Test Report

**Date:** 2026-12-14  
**Scope:** Complete UI/UX refinement, layout density optimization, scroll animation fix, contrast/accessibility upgrade, SVG brand icons, 12th project integration (`Gestion des Optiques`), WebP image optimization, EN/FR translation audit, 15-viewport responsive audit, Lighthouse 12.8.2 audit, and Hostinger ZIP verification.

---

## 1. Key Measurable Improvements

| Metric | Before | After | Improvement |
| --- | --- | --- | --- |
| Homepage height (`1363×936`) | `8,223 px` | `6,485 px` | `-1,738 px (-21.1%)` |
| Truncated project descriptions | `6 / 6` truncated (`66px` vs `88–111px`) | `0 / 6` truncated | 100% resolved |
| Project image payload (`assets/projects/`) | `10.18 MB` (44 PNG/JPG) | `2.33 MB` (44 WebP + PNG/JPG fallback) | `-77%` size reduction |
| Desktop navbar link font size | `11px` uppercase | `13.5px` medium + smooth underline | Improved legibility & FR fit |
| Dark-mode helper/note text contrast | `~3.89:1` (`#71717A`) | `> 6.8:1` (`#B8B8C7` / `#9D9DAE`) | WCAG AA+ (`100` Accessibility) |
| Skills 7th card (`AI-Assisted Development`) | `1/3` width (2/3 empty row) | `1212 px` full-width Row 3 | Balanced 3-row layout |
| Total published projects | `11` | `12` (+ verified `Gestion des Optiques`) | Clean 4×3 desktop grid |
| Filter bar rows (`1366px`) | Wrapped orphan filter | `1` balanced row (`7` filters) | Zero orphan filters |
| Blank sections during fast scrolling | Opacity `0` on full sections | `minSectionOpacity: 1` always | Zero blank flashes |
| Back-to-Top URL hash cleanup | Left `#contact` in URL | Clean URL via `history.replaceState` | Resolved |

---

## 2. Actual Measured Lighthouse 12.8.2 Results (Local HTTP Server)

| Target | Performance | Accessibility | Best Practices | SEO | FCP | LCP | CLS | TBT |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Homepage (Desktop)** | **94** | **100** | **100** | **100** | `0.3 s` | `0.7 s` | `0` | `200 ms` |
| **Homepage (Mobile)** | **96** | **100** | **100** | **100** | `1.2 s` | `2.7 s` | `0` | `70 ms` |
| **All Projects (Desktop)** | **100** | **100** | **100** | **100** | `0.3 s` | `0.6 s` | `0` | `0 ms` |
| **Case Study VETO-GC (Desktop)** | **100** | **100** | **100** | **100** | `0.3 s` | `0.6 s` | `0` | `0 ms` |

- Zero failed Accessibility, Best Practices, or SEO audits on all four tested pages.

---

## 3. Complete Responsive & Zoom Audit Results

Verified in headless Chrome with `body { overflow-x: visible }` (no global horizontal overflow masking):

| Viewport / Mode | Homepage Horizontal Overflow | `/projects/` Horizontal Overflow | Result |
| --- | :---: | :---: | :---: |
| `320 × 568` (Small Mobile) | `0 px` | `0 px` | PASS |
| `360 × 800` (Mobile) | `0 px` | `0 px` | PASS |
| `375 × 812` (Mobile) | `0 px` | `0 px` | PASS |
| `390 × 844` (Mobile) | `0 px` | `0 px` | PASS |
| `430 × 932` (Large Mobile) | `0 px` | `0 px` | PASS |
| `844 × 390` (Mobile Landscape) | `0 px` | `0 px` | PASS |
| `768 × 1024` (Tablet Portrait) | `0 px` | `0 px` | PASS |
| `820 × 1180` (Tablet Portrait) | `0 px` | `0 px` | PASS |
| `1024 × 768` (Tablet Landscape) | `0 px` | `0 px` | PASS |
| `1280 × 720` (Laptop) | `0 px` | `0 px` | PASS |
| `1366 × 768` (Laptop) | `0 px` | `0 px` | PASS |
| `1440 × 900` (Laptop) | `0 px` | `0 px` | PASS |
| `1536 × 864` (Desktop) | `0 px` | `0 px` | PASS |
| `1920 × 1080` (Full HD) | `0 px` | `0 px` | PASS |
| `2560 × 1440` (QHD) | `0 px` | `0 px` | PASS |
| `125%` Browser Zoom (`1152px` eff.) | `0 px` | — | PASS |
| `150%` Browser Zoom (`960px` eff.) | `0 px` | — | PASS |
| `200%` Browser Zoom (`720px` eff.) | `0 px` | — | PASS |

---

## 4. Functional, Gallery, i18n & Packaging Verification

- **All 12 Case Studies Verified (`52 / 52` images loaded, `0` broken, `0` console errors, `0` failed requests):**
  - `vogtis`, `veto-gc`, `awani-rachid`, `awani-wlad-lhaj`, `odoo-erp`, `madrasti`, `alami-jouets`, `la-famille-store`, `traiteur-al-akhawin`, `carivo`, `stoki`, `gestion-des-optiques`.
- **Adaptive Gallery Verified:**
  - Single-image projects (`CARIVO`, `Stoki`): centered `.is-single` showcase, swipe instructions removed, lightbox prev/next arrows hidden.
  - Two-image projects (`VETO-GC`, `Odoo ERP`, `Gestion des Optiques`): balanced 2-column `.is-pair` layout, shimmer skeleton behind image (`z-index: 0`), eager loading for instant display, adjacent preloading in lightbox, keyboard focus trap & trigger focus restoration on close.
- **EN / FR Translations Verified:**
  - All descriptive tags, categories, status badges, ARIA labels (`Navigation principale`, `Galerie de captures`, `Télécharger le CV`, `Aller aux projets`), and natural singular/plural counters (`1 project displayed` / `12 projects displayed` / `1 projet affiché` / `12 projets affichés`) verified.
- **Dark & Light Mode Verified:**
  - Icon-only Sun/Moon toggle persists across all pages with pre-paint anti-flash script.
- **Contact Form & CV Verified:**
  - Client-side validation (name, email, message, `16px` input font size, `aria-invalid`) verified without transmitting live test emails; `Adham-Taha-CV.pdf` served with `200 OK` (`application/pdf`).
- **Education CV Verification Note:**
  - `Adham-Taha-CV.pdf` contains only the European Master's in Intelligent Applications and Big Data (2025 – Present) and Bachelor's Degree in Mobile and Web Development (2024 – 2025) at Institut CIEL – Tangier. TGI is not listed in the CV and was therefore not added.
- **Extracted Hostinger ZIP Verified:**
  - `Adham-Taha-Portfolio-Hostinger-Final.zip` extracted to an isolated directory and verified via local HTTP server & headless Chrome (`index.html` at ZIP root, `0` console errors, `0` broken resources).
