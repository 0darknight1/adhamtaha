# Adham Taha — Personal Portfolio & Project Case Studies

A lightweight, Hostinger-ready personal developer portfolio for **Adham Taha** (Full-Stack Developer | ERP & Business Applications — Tangier, Morocco), presenting projects through a dedicated `/projects/` archive and individual static case-study pages with interactive fullscreen screenshot galleries.

---

## 1. Project Architecture

```text
public_html/ (Root of Adham-Taha-Portfolio-Hostinger-Final.zip)
├── index.html                        # Homepage (Hero, About, Experience, 6 Featured Projects, Skills, Education, Contact)
├── style.css                         # Dark/Light portfolio design system & responsive layout
├── app.js                            # Homepage logic, bilingual EN/FR, timeline, skills, Web3Forms validation
├── orbit.js                          # Interactive 3D triangulated sphere & orbital animation
├── Adham-Taha-CV.pdf                 # Authoritative downloadable CV
├── favicon.ico                       # Multi-browser favicon
├── robots.txt                        # Search engine indexing rules
├── assets/
│   ├── at.svg                        # Personal AT logo mark
│   ├── inter.woff2                   # Local Inter font
│   ├── inter-license.txt             # Inter license
│   ├── fonts/space-grotesk.woff2     # Local Space Grotesk display font
│   ├── css/projects.css              # Dedicated styles for Projects listing, case studies & lightbox
│   ├── js/
│   │   ├── projects-data.js          # Single source of truth for all 11 projects (EN & FR)
│   │   └── projects-app.js           # Listing filters, scroll/category restoration, case-study renderer & lightbox
│   └── projects/                     # Optimized desktop, mobile & concept screenshots
└── projects/
    ├── index.html                    # Dedicated Projects listing page (11 projects, 7 category filters)
    ├── vogtis/index.html             # 01 — VOGTIS (Corporate Website)
    ├── veto-gc/index.html            # 02 — VETO-GC (ERP & Business Applications)
    ├── awani-rachid/index.html       # 03 — Awani Rachid (Intelligent E-commerce Platform)
    ├── awani-wlad-lhaj/index.html    # 04 — Awani Wlad Lhaj (E-commerce Platform)
    ├── odoo-erp/index.html           # 05 — Odoo ERP (ERP Implementation & Project Management)
    ├── madrasti/index.html           # 06 — MADRASTI (School Management Platform — Concept/WIP)
    ├── alami-jouets/index.html       # 07 — Alami Jouets
    ├── la-famille-store/index.html   # 08 — La Famille Store
    ├── traiteur-al-akhawin/index.html# 09 — Traiteur Al Akhawin
    ├── carivo/index.html             # 10 — CARIVO
    └── stoki/index.html              # 11 — Stoki
```

### Backups Stored Outside Production
- Original pre-update site backup: `C:\xampp\htdocs\Adham-Taha-Portfolio-Demos-Hostinger-BACKUP`
- Previous interactive mini-project demos archive: `C:\xampp\htdocs\Adham-Taha-Portfolio-Demos-Archive-BACKUP`

---

## 2. How to Run Locally

```powershell
php -S 127.0.0.1:8080 -t C:\xampp\htdocs\Adham-Taha-Portfolio-Demos-Hostinger
```
Open `http://127.0.0.1:8080` in your browser (or via XAMPP Apache at `http://localhost/Adham-Taha-Portfolio-Demos-Hostinger/`).

---

## 3. How to Modify Content & Add Projects

- **Personal Info & Contact**: Update `index.html` (including the `Person` JSON-LD block) and `app.js`.
- **Add or Edit a Project**:
  1. Edit or append an entry inside `window.PORTFOLIO_PROJECTS.items` in `assets/js/projects-data.js`.
  2. Add screenshots to `assets/projects/`.
  3. Create `projects/<your-slug>/index.html` copying any existing project page and setting `data-slug="<your-slug>"`.
- **Replace CV**: Overwrite `Adham-Taha-CV.pdf` at the project root using the same filename.

---

## 4. How to Deploy on Hostinger (`public_html`)

1. Open **Hostinger hPanel → Files → File Manager → `public_html`**.
2. Upload **`Adham-Taha-Portfolio-Hostinger-Final.zip`** directly inside `public_html`.
3. Extract it into `.` (`index.html` sits directly at the root of the ZIP — no nested `public_html` folder).
4. Delete the uploaded `.zip` file from `public_html`.
5. No database, Node.js, PHP backend, or `.htaccess` rewrite configuration is required; every project URL (`/projects/`, `/projects/veto-gc/`, etc.) maps cleanly to a static `index.html`.
