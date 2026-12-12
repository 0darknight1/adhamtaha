# Adham Taha — Portfolio & Interactive Software Demonstrations

A Hostinger-ready personal developer portfolio for **Adham Taha** (Full-Stack Developer | ERP & Business Applications — Tangier, Morocco), integrating four standalone interactive web applications directly on the same domain with zero backend or build-step requirements on the production server.

---

## 1. Project Architecture

```text
public_html/ (Root of Adham-Taha-Portfolio-Hostinger-Final.zip)
├── index.html                  # Main portfolio (SEO, Person JSON-LD, EN/FR, Dark/Light)
├── style.css                   # Portfolio design system & responsive layout
├── app.js                      # Bilingual content, 6 featured projects, timeline, skills, Web3Forms
├── orbit.js                    # Interactive 3D triangulated sphere & orbital animation
├── Adham-Taha-CV.pdf           # Authoritative downloadable CV
├── favicon.ico                 # Multi-browser favicon
├── robots.txt                  # Allows portfolio indexing, disallows /demos/
├── assets/
│   ├── at.svg                  # Personal AT emblem
│   ├── inter.woff2             # Local Inter variable font
│   ├── inter-license.txt       # Inter font license
│   ├── fonts/
│   │   └── space-grotesk.woff2 # Local Space Grotesk display font
│   ├── libraries/              # Locally bundled libraries (no external CDN required)
│   │   ├── chart.umd.min.js    # Chart.js 4.4.7
│   │   ├── jspdf.umd.min.js    # jsPDF 2.5.2
│   │   ├── lucide.min.js       # Lucide Icons 0.469.0
│   │   └── qrcode.min.js       # QRCode Generator 1.4.4
│   └── projects/               # Real captured demo screenshots for portfolio cards & modals
└── demos/
    ├── shared/
    │   ├── css/demo-banner.css # Shared discreet demo banner, toasts & confirmation modal
    │   └── js/
    │       ├── demo-utils.js   # Safe HTML escaping, EN/FR sync, toasts, SVG→PNG helper
    │       └── product-art.js  # Studio SVG product illustration engine (22+ silhouettes)
    ├── vogtis/                 # Demo 1: Corporate IT Website & 4-Step PDF Brief Builder
    ├── awani-rachid/           # Demo 2: Intelligent Appliance Store, Local Assistant & Admin
    ├── awani-wlad-lhaj/        # Demo 3: Moroccan Cookware, Flash Sales & WhatsApp PDF Orders
    └── madrasti/               # Demo 4: 4-Role School ERP, Timetables, Grades & QR Student Cards
```

### Isolated LocalStorage Persistence Keys
Each application stores demonstration edits independently so one demo never overwrites another:
- `portfolio_settings` — Language (`en`/`fr`) and theme (`dark`/`light`)
- `vogtis_demo` — Solution filter, quote wizard draft, generated briefs, simulated inquiries
- `awani_rachid_demo` — Storefront & Admin shared products, categories, stock, promos, cart, orders
- `awani_wlad_lhaj_demo` — Cookware products, variants, flash sale timers, cart, WhatsApp demo orders
- `madrasti_demo` — Shared 4-role school data (students, teachers, classes, grades, attendance, timetable, homework, materials, exams, announcements, notifications, messages)

---

## 2. How to Run Locally

Because browsers restrict some features on `file://`, always serve the folder over a local HTTP server:

**Option A — PHP (XAMPP / PHP 8+):**
```powershell
php -S 127.0.0.1:8080 -t C:\xampp\htdocs\Adham-Taha-Portfolio-Demos-Hostinger
```
Open `http://127.0.0.1:8080` in your browser.

**Option B — XAMPP Apache:**
Start Apache in XAMPP Control Panel and open `http://localhost/Adham-Taha-Portfolio-Demos-Hostinger/`.

**Option C — Python 3:**
```powershell
python -m http.server 8080
```

---

## 3. How to Modify Personal Information

- **Hero, About, Contact & SEO Metadata**: Edit `index.html` (including the `<script type="application/ld+json">` `Person` schema and `data-fr` French attributes).
- **Experience, Education, Skills & About Pillars**: Edit the `jobs`, `educationList`, `skillCategories`, and `pillars` arrays inside `app.js`.
- **Contact Form (Web3Forms)**: The existing Web3Forms endpoint and key are configured in the `#message` submit handler inside `app.js`.

---

## 4. How to Add Another Project

1. Open `app.js` and locate the `projects` array.
2. Append a new object following the existing structure (`id`, `num`, `title`, `filter`, `demo`, `category`, `shortDesc`, `problem`, `solution`, `features`, `responsibilities`, `tags`, `thumb`/`gallery` or `coverHtml`).
3. To add a secondary project to the archive accordion, add an entry to `archiveProjects` in `app.js`.

---

## 5. How to Change Project Screenshots

1. Save your optimized PNG/WebP screenshots in `assets/projects/` using the matching filenames (`vogtis-en.png`, `vogtis-fr.png`, `awani-rachid-en.png`, etc.).
2. Or update the `thumb` and `gallery` paths for that project inside `app.js`.

---

## 6. How to Replace Your CV

1. Replace `Adham-Taha-CV.pdf` at the project root with your updated PDF using the exact same filename (`Adham-Taha-CV.pdf`).
2. All CV download buttons across the header, hero, education section, and footer automatically serve the updated file.

---

## 7. How to Modify Demonstration Products

- **Awani Rachid**: Edit `demos/awani-rachid/js/data.js` (`categories` and `products` arrays). Visitors can also add/edit/delete products live in the browser via **Admin Demo**.
- **Awani Wlad Lhaj**: Edit `demos/awani-wlad-lhaj/js/data.js` (`categories`, `products`, `sizes`, `colors`, and `colorSwatches`). Flash sale defaults are configured in `defaultState()` inside `demos/awani-wlad-lhaj/js/lhaj.js`.
- **MADRASTI**: Edit `demos/madrasti/data/seed.js` (`school`, `classes`, `subjects`, `teachers`, `parents`, `rawStudents`, `timetable`, `homework`, `materials`, `exams`).

---

## 8. How to Reset Demonstration Data

- Inside any of the four demonstrations, click the **Reset Demo / Réinitialiser** button in the top demonstration banner and confirm.
- This restores that single demo's original sample dataset without affecting the portfolio settings or any other demo.

---

## 9. How to Deploy on Hostinger (`public_html`)

1. Log in to your **Hostinger hPanel** and open **Files → File Manager**.
2. Open the **`public_html`** directory (back up or clear any old files if replacing an existing site).
3. Upload **`Adham-Taha-Portfolio-Hostinger-Final.zip`** directly inside `public_html`.
4. Right-click the ZIP file and select **Extract** into `.` (the current `public_html` directory).
   - `index.html`, `style.css`, `app.js`, `assets/`, and `demos/` are stored directly at the root of the ZIP (no extra `public_html/` subfolder).
5. Delete the uploaded `.zip` file from `public_html` after extraction.
6. Visit your domain over HTTPS to verify the portfolio and all four demonstrations.
7. *(Optional)* Once your custom domain is live, add `<link rel="canonical" href="https://yourdomain.com/">` to `index.html` and create a `sitemap.xml` referencing only your main portfolio URL.

---

### Backup Location
A full untouched backup of the original project prior to modifications was created at:
`C:\xampp\htdocs\Adham-Taha-Portfolio-Demos-Hostinger-BACKUP`
