'use strict';

const one = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];

// Isolated portfolio storage key with legacy compatibility
const STORAGE_KEY = 'portfolio_settings';
function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
    const legacyLang = localStorage.getItem('lang');
    const legacyTheme = localStorage.getItem('theme');
    return {
      lang: legacyLang === 'fr' ? 'fr' : 'en',
      theme: legacyTheme === 'light' ? 'light' : 'dark'
    };
  } catch {
    return { lang: 'en', theme: 'dark' };
  }
}
function saveSettings(patch) {
  try {
    const next = { ...loadSettings(), ...patch };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    localStorage.setItem('lang', next.lang);
    localStorage.setItem('theme', next.theme);
  } catch {}
}

let settings = loadSettings();
let lang = settings.lang === 'fr' ? 'fr' : 'en';
let activeFilter = 'all';
const tr = (en, fr) => (lang === 'fr' ? fr : en);

function esc(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// =========================================================================
// ABOUT PILLARS
// =========================================================================
const pillars = [
  {
    icon: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    title: ['Web & Desktop Engineering', 'Applications Web & Desktop'],
    desc: [
      'Full-stack business apps in C#/.NET, WinForms, PHP, Laravel, ASP.NET Core, React, and relational SQL databases.',
      'Applications métier en C#/.NET, WinForms, PHP, Laravel, ASP.NET Core, React et bases de données SQL.'
    ]
  },
  {
    icon: '<svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',
    title: ['ERP & Odoo Implementation', 'Systèmes ERP & Odoo'],
    desc: [
      'Workflow customization, data migration, purchasing/sales/inventory/HR setups, client demonstrations, and user training.',
      'Paramétrage de processus, migration de données, modules achats/ventes/stocks/RH, démonstrations et formation.'
    ]
  },
  {
    icon: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>',
    title: ['Databases & Production Deployment', 'Bases de données & Déploiement'],
    desc: [
      'Schema design and query optimization on SQL Server, PostgreSQL, MySQL, and reliable launches on Hostinger and Linux VPS.',
      'Conception de schémas et optimisation SQL (SQL Server, PostgreSQL, MySQL) et mises en production sur Hostinger et VPS Linux.'
    ]
  },
  {
    icon: '<svg viewBox="0 0 24 24"><path d="M12 3v3m0 12v3M3 12h3m12 0h3m-2.6-6.4-2.1 2.1M7.7 16.3l-2.1 2.1m0-12.8 2.1 2.1m8.6 8.6 2.1 2.1"/><circle cx="12" cy="12" r="3"/></svg>',
    title: ['AI-Assisted Workflow', 'Workflow assisté par IA'],
    desc: [
      'Using AI coding tools responsibly to accelerate boilerplate, investigate defects faster, and evaluate technical approaches.',
      'Utilisation raisonnée des outils IA pour accélérer les tâches répétitives, diagnostiquer les bugs et explorer des solutions techniques.'
    ]
  }
];

// =========================================================================
// PROFESSIONAL EXPERIENCE (Authoritative from CV + Section 8)
// =========================================================================
const jobs = [
  {
    company: 'SDBO',
    current: true,
    period: ['Aug 2026 – Present', 'Août 2026 – Aujourd’hui'],
    role: ['Full-Stack Developer Intern', 'Stagiaire Développeur Full-Stack'],
    summary: [
      'Coordinating client software deliveries, executing migrations, building custom web and desktop applications, and configuring Odoo ERP workflows through production launch.',
      'Coordination de projets clients, migrations de données, développement d’applications web et desktop et personnalisation Odoo jusqu’à la mise en production.'
    ],
    points: [
      ['Client project coordination, demonstrations, and user training', 'Coordination de projets clients, démonstrations et formation utilisateurs'],
      ['Software and data migration with production configuration and deployment', 'Migration logicielle et de données, configuration et déploiement en production'],
      ['Website, web application, and desktop application development', 'Développement de sites web, applications web et applications desktop'],
      ['Odoo customization, ERP implementation, and launch technical support', 'Personnalisation Odoo, implémentation ERP et assistance technique au lancement']
    ],
    tags: ['Odoo', 'ERP', 'Full-Stack', 'Migrations', 'Deployment', 'Client Support']
  },
  {
    company: 'Highers Computing',
    current: false,
    period: ['May 2025 – Jan 2026', 'Mai 2025 – Janv. 2026'],
    role: ['Software Developer', 'Développeur Logiciel'],
    summary: [
      'Built and maintained production web and desktop business software for company clients using C#/.NET, PHP, and SQL Server.',
      'Développement et maintenance d’applications métier web et desktop en C#/.NET, PHP et SQL Server.'
    ],
    points: [
      ['Business web and desktop application development in C#/.NET and PHP', 'Développement d’applications métier web et desktop en C#/.NET et PHP'],
      ['ERP module implementation and ongoing application maintenance', 'Implémentation de fonctionnalités ERP et maintenance applicative'],
      ['SQL Server database management and query performance optimization', 'Gestion de bases SQL Server et optimisation des requêtes'],
      ['Root-cause debugging and defect resolution across live modules', 'Résolution d’anomalies et correction de bugs sur les modules existants']
    ],
    tags: ['C#', '.NET', 'WinForms', 'PHP', 'SQL Server', 'ERP']
  },
  {
    company: 'Highers Computing',
    current: false,
    period: ['Oct 2024 – May 2025', 'Oct. 2024 – Mai 2025'],
    role: ['Software Developer Intern', 'Stagiaire Développeur Logiciel'],
    summary: [
      'Contributed to relational database design, feature implementation, and software debugging across business applications.',
      'Contribution à la conception de bases de données relationnelles, à l’implémentation de fonctionnalités et au débogage applicatif.'
    ],
    points: [
      ['SQL Server relational schema design and data modeling', 'Conception de schémas relationnels SQL Server'],
      ['Feature implementation in C# and PHP business modules', 'Développement de fonctionnalités métier en C# et PHP'],
      ['Application debugging, testing, and defect tracking', 'Débogage, tests et suivi des corrections applicatives'],
      ['Collaboration with senior developers on production codebases', 'Collaboration avec l’équipe technique sur des bases de code en production']
    ],
    tags: ['C#', 'PHP', 'SQL Server', 'Database Design', 'Debugging']
  },
  {
    company: 'Freelance',
    current: false,
    period: ['Independent Projects', 'Projets Indépendants'],
    role: ['Full-Stack Developer', 'Développeur Full-Stack'],
    summary: [
      'Designed, built, deployed, and supported multilingual e-commerce platforms, corporate websites, and custom business applications.',
      'Conception, développement, déploiement et support de boutiques multilingues, sites vitrines et applications de gestion sur mesure.'
    ],
    points: [
      ['Custom websites and multilingual e-commerce platforms', 'Sites web sur mesure et plateformes e-commerce multilingues'],
      ['Business management apps with role-based access and PDF/Excel exports', 'Applications de gestion avec rôles utilisateurs et exports PDF/Excel'],
      ['Database architecture, hosting setup, and Linux VPS / Hostinger deployment', 'Architecture base de données et déploiement sur Hostinger et VPS Linux'],
      ['Post-launch maintenance, updates, and direct client technical support', 'Maintenance évolutive et accompagnement technique des clients']
    ],
    tags: ['PHP', 'ASP.NET Core', 'JavaScript', 'MySQL', 'PostgreSQL', 'Hostinger', 'Linux VPS']
  }
];

// =========================================================================
// FEATURED PROJECTS (6 Projects — 4 Interactive Demos + 2 Case Studies)
// =========================================================================
const projects = [
  {
    id: 'vogtis',
    num: '01',
    title: 'VOGTIS',
    filter: ['demo', 'erp'],
    demo: 'vogtis',
    category: ['Corporate Website · IT Solutions', 'Site Corporate · Solutions IT'],
    shortDesc: [
      'Corporate IT solutions website guiding businesses through custom software, ERP integration, migrations, and an interactive multi-step project brief & PDF quote builder.',
      'Site vitrine IT présentant les solutions logicielles, l’intégration ERP et les migrations, enrichi d’un générateur interactif de cahier des charges et devis PDF.'
    ],
    problem: [
      'B2B visitors exploring IT services often struggle to map their operational pain points to concrete services or share structured requirements before a discovery call.',
      'Les entreprises visitant un site de services IT peinent souvent à identifier la bonne offre et à formuler un besoin structuré avant un premier échange.'
    ],
    solution: [
      'A high-contrast dark-blue corporate platform with filterable IT solutions, service breakdowns, FAQ, and a 4-step interactive quote & project brief generator that exports a structured PDF.',
      'Une plateforme corporate bleu nuit structurée autour des solutions filtrables, des fiches services, d’une FAQ et d’un configurateur en 4 étapes générant un brief projet PDF téléchargeable.'
    ],
    features: [
      ['Multi-section corporate navigation (Home, About, Solutions, Services, Projects, FAQ, Quote)', 'Navigation complète (Accueil, À propos, Solutions, Services, Exemples, FAQ, Devis)'],
      ['Interactive solution filtering and expandable service detail views', 'Filtrage interactif des solutions et fiches détaillées des services'],
      ['4-step Quotation & Project Brief Generator with instant scope summary', 'Générateur de devis et cahier des charges en 4 étapes avec synthèse immédiate'],
      ['Client-side PDF project brief download with full bilingual EN/FR support', 'Téléchargement PDF du brief projet et support complet bilingue EN/FR']
    ],
    responsibilities: [
      ['Information architecture and corporate UI/UX system', 'Architecture de l’information et design UI/UX corporate'],
      ['Frontend engineering, interactive filtering, and multi-step form validation', 'Développement frontend, filtrage interactif et validation multi-étapes'],
      ['Client-side PDF brief generation and responsive optimization', 'Génération PDF côté client et optimisation responsive']
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'jsPDF', 'Corporate UI', 'Hostinger'],
    thumb: () => `assets/projects/vogtis-${lang}.png`,
    gallery: () => [
      { src: `assets/projects/vogtis-${lang}.png`, label: tr('Corporate Homepage & Solutions', 'Accueil Corporate & Solutions') },
      { src: `assets/projects/vogtis-quote.png`, label: tr('Multi-Step Quote & Brief Generator', 'Générateur de Devis Multi-Étapes') }
    ]
  },
  {
    id: 'awani-rachid',
    num: '02',
    title: 'Awani Rachid',
    filter: ['demo', 'ecom'],
    demo: 'awani-rachid',
    category: ['Intelligent E-commerce Platform', 'E-commerce Intelligent'],
    shortDesc: [
      'Kitchen & household appliance e-commerce storefront featuring 20+ products in MAD, a simulated intelligent shopping assistant, PDF checkout, and a live synchronized admin dashboard.',
      'Boutique d’électroménager et d’équipements de cuisine avec plus de 20 produits en MAD, assistant d’achat intelligent simulé, commande PDF et tableau de bord admin synchronisé.'
    ],
    problem: [
      'Appliance shoppers frequently know their budget or cooking goal (“espresso under 1500 DH”, “gift under 500 DH”) rather than exact model references, causing drop-offs in standard catalogs.',
      'Les acheteurs d’électroménager connaissent surtout leur budget ou leur usage (« cafetière sous 1500 DH », « cadeau sous 500 DH ») plutôt que la référence exacte d’un modèle.'
    ],
    solution: [
      'An appliance storefront combining instant search suggestions, multi-facet filtering, and a local intent-based shopping assistant that recommends matching products with direct Add-to-Cart actions — backed by a live Admin CRUD panel.',
      'Une boutique complète combinant recherche prédictive, filtres multi-critères et un assistant d’achat local recommandant les produits adaptés avec ajout direct au panier, connecté en temps réel à un panneau d’administration.'
    ],
    features: [
      ['20+ kitchen & home appliances across 8 categories with live search suggestions & price/sort filters', 'Plus de 20 produits répartis en 8 catégories avec suggestions de recherche et filtres'],
      ['Simulated Intelligent Shopping Assistant parsing budget, category, and keywords in EN & FR', 'Assistant d’achat intelligent simulé analysant budget, catégories et mots-clés en EN & FR'],
      ['Full shopping cart, simulated checkout, order confirmation, and downloadable PDF receipt', 'Panier complet, tunnel de commande simulé, confirmation et récapitulatif PDF'],
      ['Live Admin Dashboard with sales charts, product/category/stock CRUD, promotions, and order statuses', 'Dashboard Admin synchronisé avec graphiques, gestion produits/catégories/stocks, promos et commandes']
    ],
    responsibilities: [
      ['Full-stack concept (production built with ASP.NET Core & PostgreSQL; portfolio demo in ES6 JS)', 'Conception full-stack (version production ASP.NET Core & PostgreSQL ; démo autonome ES6)'],
      ['Local NLP/keyword recommendation logic and shopping assistant UX', 'Moteur local de recommandation par mots-clés/budget et UX de l’assistant'],
      ['Shared storefront/admin state persistence and sales analytics dashboard', 'Persistance partagée boutique/admin et tableau de bord analytique']
    ],
    tags: ['ASP.NET Core', 'PostgreSQL', 'JavaScript', 'Chart.js', 'jsPDF', 'AI Assistant'],
    thumb: () => `assets/projects/awani-rachid-${lang}.png`,
    gallery: () => [
      { src: `assets/projects/awani-rachid-${lang}.png`, label: tr('Storefront & Product Catalog', 'Boutique & Catalogue Produits') },
      { src: `assets/projects/awani-rachid-assistant.png`, label: tr('Intelligent Shopping Assistant', 'Assistant d’Achat Intelligent') },
      { src: `assets/projects/awani-rachid-admin.png`, label: tr('Live Administration Dashboard', 'Tableau de Bord Administration') }
    ]
  },
  {
    id: 'awani-wlad-lhaj',
    num: '03',
    title: 'Awani Wlad Lhaj',
    filter: ['demo', 'ecom'],
    demo: 'awani-wlad-lhaj',
    category: ['E-commerce · WhatsApp & Flash Sales', 'E-commerce · WhatsApp & Ventes Flash'],
    shortDesc: [
      'Moroccan cookware & traditional utensils storefront with size/color variations, timed flash sales that auto-expire, guest checkout generating itemized PDFs with product images, and WhatsApp order preview.',
      'Boutique d’ustensiles et arts de la table marocains avec variantes tailles/couleurs, ventes flash à expiration automatique, commande sans compte, PDF illustré et aperçu WhatsApp.'
    ],
    problem: [
      'Many Moroccan retail shoppers prefer ordering quickly without creating an account and confirming orders via WhatsApp, while merchants need structured order lines and automatic flash-sale cutoffs.',
      'De nombreux clients préfèrent commander rapidement sans créer de compte et finaliser via WhatsApp, tandis que le commerçant a besoin de bons de commande structurés et de promotions minutées.'
    ],
    solution: [
      'A deep-green & copper Moroccan-inspired store offering zero-friction guest checkout (“Commander”), automatic countdown flash sales configured from the admin dashboard, and instant `Commande-DEMO-00001.pdf` generation.',
      'Une boutique à l’identité vert profond et cuivre proposant une commande invité fluide (« Commander »), des ventes flash minutées gérées depuis l’admin et la génération immédiate du PDF `Commande-DEMO-00001.pdf`.'
    ],
    features: [
      ['20+ traditional cookware, tagine, copper, stainless steel & tableware items with size/color variants', 'Plus de 20 articles (tajines, cuivre, inox, arts de la table) avec variantes tailles et couleurs'],
      ['Timed Flash Sales & Black Friday engine (20m, 1h, 5h, custom) with automatic price reversion on expiry', 'Moteur Ventes Flash & Black Friday (20 min, 1 h, 5 h, personnalisé) avec retour automatique au prix initial'],
      ['Guest checkout generating `Commande-DEMO-00001.pdf` with logo, product images, refs, variants & MAD totals', 'Commande invité générant `Commande-DEMO-00001.pdf` avec logo, images produits, références, variantes et totaux MAD'],
      ['Simulated WhatsApp order message + Admin Dashboard with promotion scheduling & PDF preview', 'Aperçu message WhatsApp simulé + Dashboard Admin avec pilotage des promotions et aperçu PDF']
    ],
    responsibilities: [
      ['Guest checkout UX and WhatsApp ordering workflow design', 'Conception du parcours de commande invité et du flux WhatsApp'],
      ['Automated flash-sale timer & expiration logic shared between admin and storefront', 'Logique de minuterie et d’expiration automatique des ventes flash partagée admin/boutique'],
      ['Itemized PDF document generation with embedded product visuals', 'Génération de bons de commande PDF illustrés avec images produits']
    ],
    tags: ['E-commerce', 'jsPDF', 'WhatsApp UX', 'Flash Sales', 'Chart.js', 'LocalStorage'],
    thumb: () => `assets/projects/awani-wlad-lhaj-${lang}.png`,
    gallery: () => [
      { src: `assets/projects/awani-wlad-lhaj-${lang}.png`, label: tr('Cookware Storefront & Flash Sales', 'Boutique & Ventes Flash') },
      { src: `assets/projects/awani-wlad-lhaj-checkout.png`, label: tr('Commander Flow & WhatsApp PDF Preview', 'Flux Commander & Aperçu WhatsApp PDF') },
      { src: `assets/projects/awani-wlad-lhaj-admin.png`, label: tr('Flash Sale & Order Admin Panel', 'Admin Ventes Flash & Commandes') }
    ]
  },
  {
    id: 'madrasti',
    num: '04',
    title: 'MADRASTI',
    filter: ['demo', 'erp'],
    demo: 'madrasti',
    category: ['Educational ERP · School Management', 'ERP Scolaire · Gestion d’Établissement'],
    shortDesc: [
      'Complete Moroccan school management platform with 4 synchronized roles (Administration, Teacher, Student, Parent), grades out of 20, attendance, timetables with conflict detection, and physical/digital QR student cards.',
      'Plateforme complète de gestion scolaire marocaine avec 4 espaces synchronisés (Administration, Enseignant, Élève, Parent), notes sur 20, absences, emplois du temps avec détection de conflits et cartes scolaires QR.'
    ],
    problem: [
      'Schools often juggle disconnected spreadsheets for attendance, grading, schedules, student ID cards, and parent communication, causing delayed updates and scheduling conflicts.',
      'Les établissements gèrent souvent séparément présences, notes, emplois du temps, cartes scolaires et communication parents, entraînant retards d’information et conflits de salles.'
    ],
    solution: [
      'A unified SaaS educational ERP where every action syncs immediately across Administration, Teacher, Student, and Parent portals — including recto/verso 85.6×54mm PDF student cards and digital wallet passes with QR verification.',
      'Un ERP scolaire SaaS unifié où chaque saisie (note, absence, annonce, devoir) se synchronise instantanément entre Administration, Enseignant, Élève et Parent, avec cartes scolaires PDF recto/verso et carte numérique QR.'
    ],
    features: [
      ['4 interactive role portals (Admin, Enseignant, Élève, Parent) sharing one live dataset (32 students, 6 teachers, 4 classes, 9 subjects)', '4 portails de rôles (Admin, Enseignant, Élève, Parent) partageant un jeu de données temps réel (32 élèves, 6 enseignants, 4 classes, 9 matières)'],
      ['Admin Dashboard with 4 Chart.js analytics views, Student/Teacher/Class CRUD & Timetable conflict detection', 'Dashboard Admin avec 4 graphiques Chart.js, CRUD Élèves/Enseignants/Classes et détection de conflits horaires'],
      ['Grades (/20 with coefficients), automatic weighted averages, printable/PDF report cards, and Attendance tracking', 'Gestion des notes (/20 avec coefficients), moyennes pondérées automatiques, bulletins PDF et suivi des présences'],
      ['Student Card Studio (85.6×54mm Recto/Verso PDF print) + Student Digital Wallet Card & QR Verification page', 'Module Cartes Scolaires (PDF recto/verso 85,6×54 mm) + Ma Carte Scolaire numérique et vérification QR']
    ],
    responsibilities: [
      ['Multi-role RBAC architecture and cross-portal reactive state synchronization', 'Architecture multi-rôles (RBAC) et synchronisation d’état entre les 4 portails'],
      ['Moroccan grading (/20), timetable conflict checker, and notification routing', 'Système de notation (/20), détection de conflits horaires et routage des notifications'],
      ['Physical 85.6×54mm PDF card layout, QR generation, and bilingual FR/EN educational UI', 'Génération de cartes scolaires PDF 85,6×54 mm, QR codes et interface bilingue FR/EN']
    ],
    tags: ['Educational ERP', 'RBAC', 'Chart.js', 'jsPDF', 'QR Code', 'FR / EN'],
    thumb: () => `assets/projects/madrasti-${lang}.png`,
    gallery: () => [
      { src: `assets/projects/madrasti-${lang}.png`, label: tr('Administration Analytics Dashboard', 'Tableau de Bord Administration') },
      { src: `assets/projects/madrasti-cards.png`, label: tr('Student Cards Recto/Verso & QR Studio', 'Studio Cartes Scolaires Recto/Verso & QR') },
      { src: `assets/projects/madrasti-student.png`, label: tr('Student Portal & Digital Wallet Card', 'Portail Élève & Carte Numérique') }
    ]
  },
  {
    id: 'veto-gc',
    num: '05',
    title: 'VETO-GC',
    filter: ['erp'],
    demo: null,
    category: ['ERP & Invoicing · Case Study', 'ERP & Facturation · Étude de cas'],
    shortDesc: [
      'Multi-company invoicing and commercial management web application (PWA) featuring manager quote approval workflows, isolated numbering sequences, and full credit-note traceability.',
      'Application web (PWA) de facturation et gestion commerciale multi-sociétés avec validation des devis par les responsables, séquences isolées et traçabilité des avoirs.'
    ],
    problem: [
      'Two operating companies shared staff but required strict document isolation, managerial review before converting quotes into legal invoices, and reliable auditing of credit notes.',
      'Deux sociétés partageaient des équipes mais nécessitaient des séquences de numérotation strictement séparées, une validation hiérarchique des devis et un suivi fiable des avoirs.'
    ],
    solution: [
      'Built and deployed a dedicated PHP & MySQL Progressive Web App enforcing role-based approval gates between quotes and invoices while linking every credit note directly to its parent invoice.',
      'Développement et déploiement d’une PWA PHP & MySQL imposant un circuit de validation entre devis et factures et reliant directement chaque avoir à sa facture d’origine.'
    ],
    features: [
      ['Multi-company isolation with independent document numbering sequences', 'Isolation multi-sociétés avec séquences de numérotation indépendantes'],
      ['Manager approval workflow before quote-to-invoice conversion', 'Circuit de validation manager avant transformation des devis en factures'],
      ['End-to-end credit note traceability linked back to original invoices', 'Traçabilité complète de chaque avoir jusqu’à sa facture d’origine'],
      ['Installable Progressive Web App (PWA) for daily office and mobile access', 'Application Web Progressive (PWA) accessible au bureau et sur mobile']
    ],
    responsibilities: [
      ['Database modeling in MySQL and backend commercial logic in PHP', 'Modélisation base de données MySQL et logique métier backend en PHP'],
      ['Approval state machine, PDF invoice generation, and role permissions', 'Workflow de validation, génération des documents et contrôle des rôles'],
      ['Production deployment, launch verification, and staff onboarding', 'Déploiement en production, vérifications et accompagnement des utilisateurs']
    ],
    tags: ['PHP', 'MySQL', 'PWA', 'Invoicing', 'Multi-Company', 'Case Study'],
    coverHtml: () => `
      <div class="cover-art cover-veto">
        <div class="veto-card">
          <div class="veto-head">
            <strong>VETO-GC · ${tr('Document Chain', 'Chaîne documentaire')}</strong>
            <span class="veto-status">${tr('Approved', 'Validé')}</span>
          </div>
          <div class="veto-rows">
            <div class="veto-row"><span>${tr('Quote #DEV-2026-041', 'Devis #DEV-2026-041')}</span><strong>${tr('Manager Reviewed', 'Validé resp.')}</strong></div>
            <div class="veto-row"><span>${tr('Invoice #FAC-2026-019', 'Facture #FAC-2026-019')}</span><strong>${tr('Company A · Locked', 'Société A · Scellée')}</strong></div>
            <div class="veto-row"><span>${tr('Credit Note #AV-2026-003', 'Avoir #AV-2026-003')}</span><strong>→ #FAC-2026-019</strong></div>
          </div>
          <div class="veto-flow">
            <span>${tr('Quote', 'Devis')}</span>
            <span>→</span>
            <span>${tr('Approval', 'Validation')}</span>
            <span>→</span>
            <span>${tr('Invoice', 'Facture')}</span>
            <span>→</span>
            <span>${tr('Credit Note', 'Avoir')}</span>
          </div>
        </div>
      </div>`
  },
  {
    id: 'odoo-erp',
    num: '06',
    title: 'Odoo ERP',
    filter: ['erp'],
    demo: null,
    category: ['ERP Implementation & Project Management', 'Implémentation ERP & Gestion de Projet'],
    shortDesc: [
      'Led a four-person implementation team (Sep – Nov 2026) deploying Odoo ERP for a timber retailer across Purchasing, Sales, Inventory, and Human Resources.',
      'Pilotage d’une équipe de 4 personnes (Sept. – Nov. 2026) pour déployer Odoo ERP chez un négociant en bois : Achats, Ventes, Stocks et Ressources Humaines.'
    ],
    problem: [
      'The timber retailer managed procurement, wood stock levels, commercial sales, and employee administration across fragmented tools, limiting stock visibility and slowing daily operations.',
      'Le négociant en bois gérait ses achats, ses stocks, ses ventes et ses équipes RH sur des outils dispersés, limitant la visibilité temps réel sur les stocks.'
    ],
    solution: [
      'Coordinated requirements analysis, Odoo module configuration, workflow alignment, data structuring, and team training across four interconnected operational departments.',
      'Coordination de l’analyse des besoins, du paramétrage des modules Odoo, de l’alignement des processus métier et de la formation des utilisateurs sur quatre pôles clés.'
    ],
    features: [
      ['Purchasing workflows: supplier orders, reception controls, and billing alignment', 'Processus Achats : commandes fournisseurs, réceptions et suivi facturation'],
      ['Sales pipeline: customer quotations, pricing rules, and order confirmations', 'Cycle Ventes : devis clients, règles tarifaires et confirmation des commandes'],
      ['Inventory management: multi-location stock movements and replenishment visibility', 'Gestion des Stocks : mouvements multi-emplacements et suivi des réapprovisionnements'],
      ['Human Resources: employee directory, internal organization, and operational workflows', 'Ressources Humaines : dossiers employés, organisation interne et suivi opérationnel']
    ],
    responsibilities: [
      ['Project Manager coordinating a 4-person implementation team (Sep – Nov 2026)', 'Chef de projet coordonnant une équipe de 4 personnes (Sept. – Nov. 2026)'],
      ['Business workflow mapping across Purchasing, Sales, Inventory, and HR', 'Cartographie des processus Achats, Ventes, Stocks et RH'],
      ['Client demonstrations, milestone tracking, and end-user adoption support', 'Démonstrations clients, suivi des jalons et accompagnement à l’adoption']
    ],
    tags: ['Odoo', 'ERP', 'Project Management', 'Purchasing', 'Inventory', 'HR', 'Sep – Nov 2026'],
    coverHtml: () => `
      <div class="cover-art cover-odoo">
        <div class="odoo-board">
          <div class="odoo-title">
            <div>Odoo ERP</div>
            <span>Sep – Nov 2026 · 4-${tr('person team', 'pers.')}</span>
          </div>
          <div class="odoo-mods">
            <div class="odoo-mod"><b>${tr('Purchasing', 'Achats')}</b><small>${tr('Suppliers & POs', 'Fournisseurs & commandes')}</small></div>
            <div class="odoo-mod"><b>${tr('Sales', 'Ventes')}</b><small>${tr('Quotes & Orders', 'Devis & facturation')}</small></div>
            <div class="odoo-mod"><b>${tr('Inventory', 'Stocks')}</b><small>${tr('Timber Stock Flow', 'Flux stocks bois')}</small></div>
            <div class="odoo-mod"><b>${tr('Human Resources', 'Ressources Humaines')}</b><small>${tr('Team Operations', 'Gestion équipes')}</small></div>
          </div>
        </div>
      </div>`
  }
];

// =========================================================================
// ADDITIONAL PROJECTS ARCHIVE (5 preserved projects)
// =========================================================================
const archiveProjects = [
  {
    name: 'Alami Jouets',
    desc: ['Multilingual online toy storefront with structured product catalog and mobile checkout.', 'Boutique e-commerce multilingue de jouets avec catalogue structuré et navigation mobile.'],
    tag: ['E-commerce', 'E-commerce']
  },
  {
    name: 'La Famille Store',
    desc: ['Multilingual family retail storefront designed for quick browsing and order management.', 'Boutique en ligne multilingue conçue pour une navigation rapide et le suivi des commandes.'],
    tag: ['E-commerce', 'E-commerce']
  },
  {
    name: 'Traiteur Al Akhawin',
    desc: ['Event catering showcase website presenting menus, packages, and direct booking inquiries.', 'Site vitrine de traiteur présentant les prestations, formules et demandes de contact.'],
    tag: ['Corporate Web', 'Site Vitrine']
  },
  {
    name: 'CARIVO',
    desc: ['Car rental business management application for fleet tracking, bookings, and contracts.', 'Application de gestion de location de véhicules : flotte, réservations et contrats.'],
    tag: ['Business App', 'Application Métier']
  },
  {
    name: 'Stoki',
    desc: ['Daily inventory management and inter-warehouse stock transfer tracking software.', 'Logiciel de suivi d’inventaire quotidien et de transferts de stock entre dépôts.'],
    tag: ['Inventory ERP', 'Gestion de Stock']
  }
];

// =========================================================================
// TECHNICAL SKILLS (7 Categories — No Arbitrary Percentages, Pro vs Learning)
// =========================================================================
const techIcon = (color, label) =>
  `<span class="ico" style="color:${color}" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.6"/><text x="12" y="15.2" text-anchor="middle" font-size="7.5" font-weight="700" font-family="Inter,sans-serif" fill="currentColor" stroke="none">${label}</text></svg></span>`;

const skillCategories = [
  {
    title: ['Frontend', 'Frontend'],
    icon: '<svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    items: [
      { name: 'HTML5', icon: techIcon('#E34F26', 'H5') },
      { name: 'CSS3', icon: techIcon('#264DE4', 'C3') },
      { name: 'JavaScript', icon: techIcon('#F7DF1E', 'JS') },
      { name: 'React', icon: techIcon('#61DAFB', 'Re') },
      { name: 'Vue.js', icon: techIcon('#42B883', 'Vu'), learning: true }
    ]
  },
  {
    title: ['Backend', 'Backend'],
    icon: '<svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><circle cx="6" cy="6.5" r="1"/><circle cx="6" cy="17.5" r="1"/></svg>',
    items: [
      { name: 'PHP', icon: techIcon('#8892BF', 'PHP') },
      { name: 'Laravel', icon: techIcon('#FF2D20', 'Lv') },
      { name: 'C#', icon: techIcon('#9B4F96', 'C#') },
      { name: 'ASP.NET', icon: techIcon('#512BD4', 'ASP') },
      { name: '.NET', icon: techIcon('#512BD4', '.N') },
      { name: 'Node.js', icon: techIcon('#5FA04E', 'Nd') },
      { name: 'Python', icon: techIcon('#3776AB', 'Py') },
      { name: 'Java', icon: techIcon('#F89820', 'Jv') },
      { name: 'REST APIs', icon: techIcon('#A78BFA', 'API') }
    ]
  },
  {
    title: ['Desktop Development', 'Développement Desktop'],
    icon: '<svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    items: [
      { name: 'Windows Forms', icon: techIcon('#0078D4', 'WF') },
      { name: '.NET', icon: techIcon('#512BD4', '.N') },
      { name: 'Guna UI', icon: techIcon('#A78BFA', 'GU') }
    ]
  },
  {
    title: ['Databases', 'Bases de données'],
    icon: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>',
    items: [
      { name: 'SQL Server', icon: techIcon('#CC2927', 'MS') },
      { name: 'MySQL', icon: techIcon('#4479A1', 'My') },
      { name: 'PostgreSQL', icon: techIcon('#336791', 'PG') },
      { name: 'MariaDB', icon: techIcon('#00A0C6', 'MD') }
    ]
  },
  {
    title: ['ERP & Business Solutions', 'ERP & Solutions Métier'],
    icon: '<svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',
    items: [
      { name: 'Odoo', icon: techIcon('#875A7B', 'Od') },
      { name: ['ERP Implementation', 'Implémentation ERP'], icon: techIcon('#A78BFA', 'ER') },
      { name: ['Data Migration', 'Migration de données'], icon: techIcon('#A78BFA', 'MG') },
      { name: ['Client Coordination', 'Coordination client'], icon: techIcon('#A78BFA', 'CC') },
      { name: ['Production Deployment', 'Déploiement'], icon: techIcon('#A78BFA', 'DP') },
      { name: ['Business Workflows', 'Processus métier'], icon: techIcon('#A78BFA', 'WF') }
    ]
  },
  {
    title: ['DevOps & Hosting', 'DevOps & Hébergement'],
    icon: '<svg viewBox="0 0 24 24"><path d="M4 17l6-6-6-6M12 19h8"/></svg>',
    items: [
      { name: 'Git', icon: techIcon('#F05032', 'Gt') },
      { name: 'GitHub', icon: techIcon('#C4B5FD', 'GH') },
      { name: 'Docker', icon: techIcon('#2496ED', 'Dk') },
      { name: 'Linux', icon: techIcon('#FCC624', 'Lx') },
      { name: 'SSH', icon: techIcon('#34D399', 'SH') },
      { name: 'VPS', icon: techIcon('#A78BFA', 'VP') },
      { name: 'Hostinger', icon: techIcon('#673DE6', 'Hs') }
    ]
  },
  {
    title: ['AI-Assisted Development', 'Développement Assisté par IA'],
    icon: '<svg viewBox="0 0 24 24"><path d="M12 3v3m0 12v3M3 12h3m12 0h3"/><circle cx="12" cy="12" r="4"/></svg>',
    items: [
      { name: ['AI-Assisted Coding', 'Codage assisté par IA'], icon: techIcon('#C4B5FD', 'AI') },
      { name: ['Debugging Assistance', 'Aide au débogage'], icon: techIcon('#C4B5FD', 'DB') },
      { name: ['Development Automation', 'Automatisation dev'], icon: techIcon('#C4B5FD', 'AU') },
      { name: ['Technical Research', 'Veille & recherche'], icon: techIcon('#C4B5FD', 'TR') },
      { name: ['Code Improvement', 'Amélioration du code'], icon: techIcon('#C4B5FD', 'RF') },
      { name: ['Big Data & Intelligent Apps', 'Big Data & Apps IA'], icon: techIcon('#FBBF24', 'BD'), learning: true }
    ]
  }
];

// =========================================================================
// EDUCATION (Strict: Master's + Bachelor's only, NO TGI)
// =========================================================================
const educationList = [
  {
    period: ['2025 – Present', '2025 – En cours'],
    degree: [
      'European Master’s in Intelligent Applications and Big Data',
      'Mastère Européen en Applications Intelligentes et Big Data'
    ],
    school: ['Institut CIEL – Tangier', 'Institut CIEL – Tanger'],
    program: ['FEDE European Master’s Program', 'Programme Mastère Européen FEDE']
  },
  {
    period: ['2024 – 2025', '2024 – 2025'],
    degree: [
      'Bachelor’s Degree in Mobile and Web Development',
      'Bachelor en Développement Mobile et Web'
    ],
    school: ['Institut CIEL – Tangier', 'Institut CIEL – Tanger'],
    program: [
      'Software engineering, web & mobile application architecture',
      'Génie logiciel, architecture d’applications web et mobiles'
    ]
  }
];

// =========================================================================
// RENDERERS
// =========================================================================
function renderAboutPillars() {
  one('#about-pillars').innerHTML = pillars.map(p => `
    <div class="pillar">
      <h3>${p.icon}<span>${tr(...p.title)}</span></h3>
      <p>${tr(...p.desc)}</p>
    </div>
  `).join('');
}

function renderJobs() {
  one('#roles').innerHTML = jobs.map(j => `
    <article class="job-card ${j.current ? 'current' : ''}">
      <div class="job-top">
        <h3 class="job-company">${esc(j.company)}</h3>
        <span class="job-period">${tr(...j.period)}</span>
      </div>
      <div class="job-role">${tr(...j.role)}</div>
      <p class="job-summary">${tr(...j.summary)}</p>
      <ul class="job-points">
        ${j.points.map(pt => `<li>${tr(...pt)}</li>`).join('')}
      </ul>
      <div class="job-tags">
        ${j.tags.map(t => `<span>${esc(t)}</span>`).join('')}
      </div>
    </article>
  `).join('');
}

function renderProjectFilters() {
  const filters = [
    { key: 'all', label: [tr('All (6)', 'Tous (6)')] },
    { key: 'demo', label: [tr('Interactive Demos (4)', 'Démos interactives (4)')] },
    { key: 'erp', label: [tr('ERP & Business', 'ERP & Métier')] },
    { key: 'ecom', label: [tr('E-commerce', 'E-commerce')] }
  ];
  one('#project-filters').innerHTML = filters.map(f => `
    <button type="button" class="filter-btn ${activeFilter === f.key ? 'active' : ''}"
      role="tab" aria-selected="${activeFilter === f.key}" data-filter="${f.key}">
      ${f.label[0]}
    </button>
  `).join('');
  all('.filter-btn').forEach(btn => {
    btn.onclick = () => {
      activeFilter = btn.dataset.filter;
      renderProjectFilters();
      renderProjects();
    };
  });
}

function renderProjects() {
  const list = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.filter.includes(activeFilter));

  one('#cards').innerHTML = list.map(p => {
    const idx = projects.indexOf(p);
    const visual = p.demo
      ? `<img src="${p.thumb()}" alt="${esc(p.title)} — ${esc(tr(...p.category))}" loading="lazy">`
      : p.coverHtml();
    const badge = p.demo
      ? `<span class="demo-badge">${tr('Interactive Demo', 'Démo interactive')}</span>`
      : `<span class="case-badge">${tr('Case Study', 'Étude de cas')}</span>`;
    const demoBtn = p.demo
      ? `<a class="btn-card demo" href="demos/${p.demo}/index.html?lang=${lang}">${tr('Try Demo', 'Lancer la démo')} ↗</a>`
      : '';

    return `
      <article class="project-card">
        <button type="button" class="project-thumb" data-idx="${idx}" aria-label="${esc(tr('View details for', 'Voir les détails de'))} ${esc(p.title)}">
          <div class="thumb-badges">
            <span class="thumb-no">${p.num}</span>
            ${badge}
          </div>
          ${visual}
        </button>
        <div class="project-body">
          <div class="project-cat">${tr(...p.category)}</div>
          <h3 class="project-title">${esc(p.title)}</h3>
          <p class="project-desc">${tr(...p.shortDesc)}</p>
          <div class="project-tags">
            ${p.tags.map(t => `<span class="tag-pill">${esc(t)}</span>`).join('')}
          </div>
          <div class="project-actions">
            <button type="button" class="btn-card open-detail" data-idx="${idx}">
              ${tr('View Details', 'Voir les détails')}
            </button>
            ${demoBtn}
          </div>
        </div>
      </article>
    `;
  }).join('');

  all('.project-thumb, .open-detail').forEach(el => {
    el.onclick = () => openProjectModal(Number(el.dataset.idx));
  });
}

function renderArchive() {
  one('#archive').innerHTML = archiveProjects.map(a => `
    <div class="archive-item">
      <strong>${esc(a.name)}</strong>
      <span>${tr(...a.desc)}</span>
      <small>${tr(...a.tag)}</small>
    </div>
  `).join('');
}

function renderSkills() {
  one('#skills-grid').innerHTML = skillCategories.map(cat => `
    <div class="skill-cat">
      <div class="skill-cat-head">
        <span class="skill-cat-icon" aria-hidden="true">${cat.icon}</span>
        <h3>${tr(...cat.title)}</h3>
      </div>
      <div class="skill-items">
        ${cat.items.map(it => {
          const label = Array.isArray(it.name) ? tr(...it.name) : it.name;
          return `
            <span class="skill-chip ${it.learning ? 'learning' : ''}">
              ${it.icon}
              <span>${esc(label)}</span>
              ${it.learning ? `<span class="badge-learn">${tr('Learning', 'En cours')}</span>` : ''}
            </span>
          `;
        }).join('')}
      </div>
    </div>
  `).join('');
}

function renderEducation() {
  one('#edu-list').innerHTML = educationList.map(e => `
    <article class="edu-card">
      <span class="edu-period">${tr(...e.period)}</span>
      <h3>${tr(...e.degree)}</h3>
      <div class="edu-school">${tr(...e.school)}</div>
      <div class="edu-prog">${tr(...e.program)}</div>
    </article>
  `).join('');
}

// =========================================================================
// PROJECT DETAIL MODAL
// =========================================================================
const modal = one('#project-modal');
function openProjectModal(idx) {
  const p = projects[idx];
  const gallery = p.gallery ? p.gallery() : null;
  let mediaHtml = '';
  if (gallery && gallery.length) {
    mediaHtml = `
      <div class="detail-media">
        <img id="modal-main-img" src="${gallery[0].src}" alt="${esc(p.title)} — ${esc(gallery[0].label)}">
        ${gallery.length > 1 ? `
          <div class="detail-gallery-thumbs">
            ${gallery.map((g, gi) => `
              <button type="button" class="${gi === 0 ? 'active' : ''}" data-src="${g.src}" data-alt="${esc(g.label)}" aria-label="${esc(g.label)}">
                <img src="${g.src}" alt="">
              </button>
            `).join('')}
          </div>` : ''}
      </div>`;
  } else if (p.coverHtml) {
    mediaHtml = `<div class="detail-media" style="aspect-ratio:16/9">${p.coverHtml()}</div>`;
  }

  one('#detail').innerHTML = `
    <div class="detail-kicker">${p.num} / 0${projects.length} · ${tr(...p.category)}</div>
    <h2 id="projectTitle">${esc(p.title)}</h2>
    <p style="color:var(--sub);font-size:15.5px;max-width:68ch">${tr(...p.shortDesc)}</p>
    ${mediaHtml}
    <div class="detail-grid">
      <div class="detail-box">
        <h3>${tr('Business Problem', 'Problématique métier')}</h3>
        <p>${tr(...p.problem)}</p>
      </div>
      <div class="detail-box">
        <h3>${tr('Proposed Solution', 'Solution apportée')}</h3>
        <p>${tr(...p.solution)}</p>
      </div>
      <div class="detail-box">
        <h3>${tr('Main Functionalities', 'Fonctionnalités clés')}</h3>
        <ul>${p.features.map(f => `<li>${tr(...f)}</li>`).join('')}</ul>
      </div>
      <div class="detail-box">
        <h3>${tr('My Responsibilities', 'Mes responsabilités')}</h3>
        <ul>${p.responsibilities.map(r => `<li>${tr(...r)}</li>`).join('')}</ul>
      </div>
    </div>
    <div class="project-tags">
      ${p.tags.map(t => `<span class="tag-pill">${esc(t)}</span>`).join('')}
    </div>
    <div class="detail-footer">
      <div>
        ${p.demo ? `<a class="pill primary" href="demos/${p.demo}/index.html?lang=${lang}">${tr('Launch Interactive Demo', 'Lancer la démo interactive')} ↗</a>` : ''}
      </div>
      <div class="detail-nav">
        <button type="button" class="btn-card" id="prev-proj">← ${tr('Previous', 'Précédent')}</button>
        <button type="button" class="btn-card" id="next-proj">${tr('Next', 'Suivant')} →</button>
      </div>
    </div>
  `;

  all('.detail-gallery-thumbs button').forEach(btn => {
    btn.onclick = () => {
      all('.detail-gallery-thumbs button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const img = one('#modal-main-img');
      if (img) {
        img.src = btn.dataset.src;
        img.alt = `${p.title} — ${btn.dataset.alt}`;
      }
    };
  });

  one('#prev-proj').onclick = () => openProjectModal((idx - 1 + projects.length) % projects.length);
  one('#next-proj').onclick = () => openProjectModal((idx + 1) % projects.length);

  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  modal.querySelector('.close').focus();
}

modal.addEventListener('click', e => {
  if (e.target === modal || e.target.closest('.close')) modal.close();
});

// =========================================================================
// LANGUAGE & THEME SWITCHING
// =========================================================================
function updateThemeButton() {
  const light = document.documentElement.classList.contains('light');
  const btn = one('#theme');
  btn.setAttribute('aria-label', light ? tr('Switch to dark mode', 'Passer en mode sombre') : tr('Switch to light mode', 'Passer en mode clair'));
  btn.innerHTML = light
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4"/></svg>';
}

function updatePlaceholders() {
  one('#f-name').placeholder = tr('Your full name', 'Votre nom complet');
  one('#f-email').placeholder = tr('name@company.com', 'nom@entreprise.com');
  one('#f-msg').placeholder = tr('Tell me about your opportunity or project…', 'Parlez-moi de votre opportunité ou projet…');
}

function renderAll() {
  document.documentElement.lang = lang;
  document.title = tr(
    'Adham Taha — Full-Stack Developer | ERP & Business Applications | Tangier',
    'Adham Taha — Développeur Full-Stack | ERP & Applications Métier | Tanger'
  );
  all('[data-fr]').forEach(el => {
    if (!el.dataset.en) el.dataset.en = el.textContent;
    el.textContent = tr(el.dataset.en, el.dataset.fr);
  });
  one('#language').textContent = tr('FR', 'EN');
  one('#language').setAttribute('aria-label', tr('Passer en français', 'Switch to English'));
  modal.querySelector('.close').setAttribute('aria-label', tr('Close', 'Fermer'));
  one('#back-top').setAttribute('aria-label', tr('Back to top', 'Haut de page'));

  renderAboutPillars();
  renderJobs();
  renderProjectFilters();
  renderProjects();
  renderArchive();
  renderSkills();
  renderEducation();
  updatePlaceholders();
  updateThemeButton();
  document.dispatchEvent(new Event('languageupdate'));
}

// Init theme
document.documentElement.classList.toggle('light', settings.theme === 'light');
one('#theme').addEventListener('click', () => {
  const isLight = document.documentElement.classList.toggle('light');
  saveSettings({ theme: isLight ? 'light' : 'dark' });
  updateThemeButton();
  document.dispatchEvent(new Event('themeupdate'));
});

one('#language').addEventListener('click', () => {
  lang = lang === 'en' ? 'fr' : 'en';
  saveSettings({ lang });
  renderAll();
});

// =========================================================================
// NAVIGATION, MOBILE MENU, ACTIVE INDICATOR, BACK-TO-TOP, REVEAL
// =========================================================================
const nav = one('#navigation');
const menuBtn = one('#menu');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
}
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.matches('a')) setMenu(false); });
document.addEventListener('click', e => {
  if (!e.target.closest('#menu') && !e.target.closest('#navigation')) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menuBtn.focus();
  }
});

const backTop = one('#back-top');
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

function onScroll() {
  let current = 'home';
  all('main > section[id]').forEach(sec => {
    if (sec.getBoundingClientRect().top <= window.innerHeight * 0.36) current = sec.id;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10) {
    current = 'contact';
  }
  all('#navigation a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
  backTop.classList.toggle('show', window.scrollY > 420);
}
window.addEventListener('scroll', onScroll, { passive: true });

// Section reveal
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });
all('.reveal').forEach(el => revealObs.observe(el));

// Copy email helper
one('#copy-email').addEventListener('click', async () => {
  const btn = one('#copy-email');
  try {
    await navigator.clipboard.writeText('adhamth15@gmail.com');
    btn.textContent = tr('Copied!', 'Copié !');
    setTimeout(() => { btn.textContent = tr('Copy email', "Copier l'e-mail"); }, 2200);
  } catch {
    window.location.href = 'mailto:adhamth15@gmail.com';
  }
});

// =========================================================================
// CONTACT FORM (Web3Forms integration preserved + strict validation)
// =========================================================================
const form = one('#message');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const submit = one('#submit-btn');
  const status = one('#status');
  const fName = one('#f-name');
  const fEmail = one('#f-email');
  const fMsg = one('#f-msg');
  const errName = one('#err-name');
  const errEmail = one('#err-email');
  const errMsg = one('#err-msg');

  if (submit.disabled || form.elements.botcheck.checked) return;

  // Reset field errors
  [fName, fEmail, fMsg].forEach(el => el.classList.remove('invalid'));
  [errName, errEmail, errMsg].forEach(el => { el.textContent = ''; });
  status.textContent = '';
  status.className = '';

  const nameVal = fName.value.trim();
  const emailVal = fEmail.value.trim();
  const msgVal = fMsg.value.trim();
  const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  let valid = true;
  if (nameVal.length < 2) {
    fName.classList.add('invalid');
    errName.textContent = tr('Please enter your name (at least 2 characters).', 'Veuillez saisir votre nom (2 caractères minimum).');
    valid = false;
  }
  if (!emailRx.test(emailVal)) {
    fEmail.classList.add('invalid');
    errEmail.textContent = tr('Please enter a valid email address.', 'Veuillez saisir une adresse e-mail valide.');
    valid = false;
  }
  if (msgVal.length < 10) {
    fMsg.classList.add('invalid');
    errMsg.textContent = tr('Please write a short message (at least 10 characters).', 'Veuillez rédiger un message (10 caractères minimum).');
    valid = false;
  }
  if (!valid) return;

  submit.disabled = true;
  const origLabel = submit.innerHTML;
  submit.innerHTML = `<span>${tr('Sending…', 'Envoi en cours…')}</span>`;
  status.textContent = tr('Sending your message…', 'Envoi de votre message…');

  const abort = new AbortController();
  const timeout = setTimeout(() => abort.abort(), 15000);

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      signal: abort.signal,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: nameVal,
        email: emailVal,
        message: msgVal,
        access_key: '2e5c6063-1411-434a-8093-dd60e59158ae',
        subject: 'Portfolio — Adham Taha',
        from_name: 'Adham Taha Portfolio'
      })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.success) throw new Error('Submission failed');
    status.textContent = tr('Message sent successfully. Thank you!', 'Message envoyé avec succès. Merci !');
    status.className = 'ok';
    form.reset();
  } catch {
    status.textContent = tr(
      'Delivery could not be confirmed. You can email me directly at adhamth15@gmail.com.',
      'Envoi non confirmé. Vous pouvez m’écrire directement à adhamth15@gmail.com.'
    );
    status.className = 'err';
  } finally {
    clearTimeout(timeout);
    submit.disabled = false;
    submit.innerHTML = origLabel;
  }
});

// Initial render
renderAll();
onScroll();
