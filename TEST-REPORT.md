# Quality Assurance & Test Report — Adham Taha Portfolio & Interactive Demos

**Date:** 2026-12-12  
**Environment:** Local PHP 8.5 static HTTP server (`http://127.0.0.1:8787`) & headless Google Chrome (DevTools Protocol automated suite + visual screenshot verification)  
**Target Hosting:** Hostinger Shared Hosting (`public_html` static extraction)

---

## 1. Completed Functionalities

### Main Portfolio (`index.html`, `style.css`, `app.js`, `orbit.js`)
- Preserved cinematic dark/purple visual identity (`#070709`, `#111116`, `#8B5CF6`, `#A78BFA`, `#C4B5FD`) plus full Light Theme toggle persisted under `portfolio_settings`.
- Full EN/FR language switcher translating navigation, hero, about, experience timeline, 6 featured projects, 5 archived projects, 7 skill categories, education, modals, and form validation.
- Enhanced 3D orbital canvas (`orbit.js`) with smooth pointer-parallax easing, lighting aura, IntersectionObserver pause, Pause/Play control, reduced-motion support, and low-power CSS fallback.
- Authoritative personal & academic data sourced directly from `Adham-Taha-CV.pdf` (SDBO, Highers Computing Developer, Highers Computing Intern, Freelance; Master's & Bachelor's at Institut CIEL Tangier — no TGI entry; no invented metrics or certifications).
- Technical skills grouped into 7 icon-badged categories with clear distinction between professional production skills and technologies currently being learned (no arbitrary skill percentages).
- Preserved Web3Forms contact integration (`botcheck` honeypot + strict client validation for name, email format, and message length).
- SEO: optimized title/description, Open Graph tags, `Person` JSON-LD schema, `favicon.ico` + `assets/at.svg`, `robots.txt` (`Disallow: /demos/`), and `noindex, nofollow` on all demo pages.

### Mini-Project 1 — VOGTIS (`/demos/vogtis/`)
- Dark blue / electric blue / white corporate IT solutions identity with Home, About, Filterable Solutions, 9 Interactive Service Cards (with deliverable modals), Sample Project Blueprints, FAQ accordion, Simulated Contact form, and a 4-Step Quotation & Project Brief Builder generating a downloadable PDF (`jsPDF`).

### Mini-Project 2 — Awani Rachid (`/demos/awani-rachid/`)
- Warm neutral & terracotta appliance store with 22 fictional products across 8 categories priced in MAD/DH.
- Live search with suggestions dropdown, category & price slider filtering, promo filter, sorting, 3-angle studio product gallery, specs, stock badges, related products, responsive cart drawer, simulated checkout, and downloadable PDF order summary.
- Simulated local **Intelligent Shopping Assistant** parsing English & French queries, budgets (`under 1500 DH`, `under 500 DH`), categories, smoothies/coffee intents, and promos, displaying clickable recommendation cards with Add-to-Cart buttons.
- Synchronized **Admin Demo Dashboard** (`awani_rachid_demo` localStorage) with Chart.js analytics, Product CRUD, Category management, Order status management, Stock adjustments, and Promotional offers.

### Mini-Project 3 — Awani Wlad Lhaj (`/demos/awani-wlad-lhaj/`)
- Deep forest green, cream, gold & hammered copper Moroccan cookware store with 22 fictional products across 8 categories (tagines, couscoussiers, cast iron, stainless steel, berrad tea sets, tableware, utensils).
- Live Size & Color/Finish variations dynamically updating both prices and studio illustrations.
- Guest checkout only (no registration, no favorites/comparison) with final checkout button labeled **`Commander`**.
- **Flash Sales & Black Friday Engine**: live 1-second countdown timers, Admin configuration (20m, 1h, 5h, custom minutes, selected products, discount %, activate/deactivate, instant expiration test), and automatic price restoration upon expiry.
- **WhatsApp & PDF Workflow**: clicking `Commander` validates the order, generates sequential order numbers (`DEMO-00001+`), saves to Admin Dashboard, renders a simulated WhatsApp message preview, and exports `Commande-DEMO-XXXXX.pdf` containing the store logo, order details, **embedded PNG product images**, variations, discounts, and MAD totals.

### Mini-Project 4 — MADRASTI — Gestion Scolaire (`/demos/madrasti/`)
- Independent Blue / White / Turquoise educational SaaS interface in French (with full English support) and Light/Dark themes.
- Demonstration Role Access portal (`Administration`, `Enseignant`, `Élève`, `Parent`) + Quick Role Switcher + Notification Center + Reset Demo.
- Shared local dataset (`madrasti_demo`): 32 fictional Moroccan students, 6 teachers, 4 classes, 9 subjects with coefficients, 5 parents (with 2 children linked to the demo parent account), Moroccan grading `/20`, attendance, weekly timetable, homework, course materials, exams, announcements, events, and messaging.
- **Administration**: Dashboard KPIs + 4 Chart.js analytics charts, Student & Teacher CRUD, Classes/Subjects, Weekly Timetable with **automatic scheduling conflict detection**, Grades & PDF Report Cards, Attendance, Targeted Announcements (1 / multiple / all classes), and **Gestion des cartes scolaires** (85.6 × 54 mm Recto/Verso live preview, single/batch PDF export with real QR codes, and simulated QR verification modal).
- **Teacher / Student / Parent**: Strictly scoped views sharing live data; Student **Ma carte scolaire** features a distinct modern digital wallet pass with Full-Screen mode, QR verification, and PDF download.

---

## 2. Tested Interfaces & Automated Verification Results

All tests below were executed in headless Google Chrome against the local HTTP server (`127.0.0.1:8787`) and verified again against the independently extracted production ZIP:

| Area | Checks Executed | Result |
| :--- | :--- | :--- |
| **Main Portfolio** | 6 project cards, 4 demo links, 7 skill categories, no TGI entry, EN/FR switch, Dark/Light switch, contact form validation, all images loaded (`naturalWidth > 0`) | **PASS** |
| **VOGTIS** | EN/FR render, solution filtering, 4-step quote wizard completion, saved brief list, PDF brief export button | **PASS** |
| **Awani Rachid** | EN/FR render, `"I want a coffee machine under 1500 DH"` returned 4 recommendations, Add-to-Cart from assistant updated cart badge (`1`), Admin Dashboard charts rendered | **PASS** |
| **Awani Wlad Lhaj** | EN/FR render, variant cart addition, `"Commander"` checkout button verified, simulated WhatsApp preview (`DEMO-00003`) & `Commande-DEMO-00003.pdf` trigger verified, Admin Flash Sales panel rendered | **PASS** |
| **MADRASTI** | Admin 4 charts rendered, Student Cards Studio Recto/Verso + QR rendered, Timetable conflict detection blocked overlapping teacher session (`Prof. Karim Benali`), Teacher grade (`19.5/20`) synced immediately to Student & Parent portals, Parent multi-child selector (`2` children), Student Digital Card pass rendered | **PASS** |
| **Console & Network** | Chrome DevTools Runtime exceptions & HTTP 4xx/5xx monitoring across all 5 apps | **0 Console Errors / 0 Failed Requests** |
| **Responsive Matrix** | Checked horizontal overflow (`scrollWidth <= clientWidth`) at `320, 375, 390, 430, 768, 1024, 1366, 1440, 1920px` across Portfolio + all 4 demos | **PASS (0 overflows)** |
| **Extracted Production ZIP** | Extracted `Adham-Taha-Portfolio-Hostinger-Final.zip` to an isolated folder, verified `index.html` at root, excluded docs/ZIPs, served on separate port and loaded all 5 entrypoints in Chrome | **PASS (Verified after packaging)** |

---

## 3. Bugs Identified & Fixed During QA

1. **VOGTIS `768px` tablet header horizontal overflow (+46px):** Fixed by adjusting the responsive mobile navigation breakpoint in `demos/vogtis/css/vogtis.css` from `760px` to `980px`. Re-verified `0px` overflow across all 9 viewports.
2. **MADRASTI Attendance Rate KPI distortion:** Initial seed data had 4 absences among 8 attendance log rows (displaying `50%`). Updated calculation in `demos/madrasti/js/madrasti.js` against total student-sessions so the dashboard displays a realistic `94%` attendance rate and smooth monthly curve.
3. **Windows missing-glyph fallback on `🪪` emoji:** Replaced `🪪` with crisp universally supported `🆔` across MADRASTI sidebar, KPI card, and student card headers.
4. **Screenshot timing on `awani-rachid-en.png` and toast stack in `madrasti-student.png`:** Re-captured both assets cleanly after full render with zero overlay clutter.

---

## 4. Technical Limitations & External Configuration Notes

- **Client-Side Demo Persistence:** All four mini-projects persist edits in browser `localStorage` so they run cleanly on Hostinger static hosting without a database server. Clearing browser storage or switching devices resets the demos to their default sample datasets.
- **Contact Form Delivery (Web3Forms):** The portfolio form preserves the existing Web3Forms integration. Live email delivery was intentionally NOT triggered during automated testing to avoid sending unsolicited test emails; client-side validation was tested and verified.
- **Domain-Specific SEO Files:** Once deployed to a final custom domain on Hostinger, optionally add `<link rel="canonical">` in `index.html` and a `sitemap.xml` pointing to the final live URL.
- **Simulated External Flows:** Awani Rachid's shopping assistant runs 100% locally (no external AI API keys), Awani Wlad Lhaj's WhatsApp integration displays a realistic preview without sending live messages, and MADRASTI's role login is clearly marked as demonstration access rather than production authentication.
