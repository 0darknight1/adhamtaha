'use strict';

// Single source of truth for all 12 portfolio projects (6 Featured + 6 Additional).
// Zero invented durations, metrics, testimonials, or unconfirmed achievements.
const FR_TAG_MAP = {
  'UI/UX Design': 'Design UI/UX',
  'Responsive Web': 'Web Responsive',
  'Responsive UI': 'Interface Responsive',
  'PDF Export': 'Export PDF',
  'PDF Exports': 'Exports PDF',
  'Excel Export': 'Export Excel',
  'Excel & PDF Exports': 'Exports Excel & PDF',
  'PDF Generation': 'Génération de PDF',
  'AI Assistant': 'Assistant IA',
  'E-commerce UX': 'UX E-commerce',
  'WhatsApp Workflow': 'Commande WhatsApp',
  'WhatsApp Integration': 'Intégration WhatsApp',
  'ERP Implementation': 'Implémentation ERP',
  'Project Management': 'Gestion de projet',
  'Purchasing': 'Achats',
  'Sales': 'Ventes',
  'Inventory': 'Gestion des stocks',
  'HR': 'Ressources humaines',
  'Educational ERP': 'ERP Éducatif',
  'RBAC Architecture': 'Architecture RBAC',
  'PDF & QR Design': 'Cartes PDF & QR',
  'Multilingual (AR RTL / FR / EN)': 'Multilingue (AR RTL / FR / EN)',
  'Multilingual (EN / FR / AR)': 'Multilingue (FR / EN / AR)',
  'Retail & Wholesale': 'Détail & Gros',
  'Order Tracking': 'Suivi de commande',
  'Production Hosting': 'Hébergement Production',
  'Local SEO (Schema.org)': 'SEO Local (Schema.org)',
  'Business Software': 'Logiciel Métier',
  'SQL Database': 'Base de données SQL',
  'Web Application': 'Application Web',
  'Role-Based Access': 'Accès par rôle',
  'Inventory Management': 'Gestion des stocks',
  'Stock Transfers': 'Transferts de stock',
  'MVC Architecture': 'Architecture MVC',
  'Optical Management': 'Gestion Optique',
  'Patient Records': 'Dossiers Patients',
  'Payment Tracking': 'Suivi des paiements'
};

window.PORTFOLIO_PROJECTS = {
  formatTag(tag, lang) {
    if (lang === 'fr' && FR_TAG_MAP[tag]) return FR_TAG_MAP[tag];
    return tag;
  },

  categories: [
    { id: 'all', en: 'All Projects', fr: 'Tous' },
    { id: 'web', en: 'Web Apps', fr: 'Applications Web' },
    { id: 'ecommerce', en: 'E-commerce', fr: 'E-commerce' },
    { id: 'erp', en: 'ERP & Business', fr: 'ERP & Métier' },
    { id: 'corporate', en: 'Corporate', fr: 'Sites Vitrine' },
    { id: 'education', en: 'Education', fr: 'Éducation' },
    { id: 'desktop', en: 'Desktop', fr: 'Desktop' }
  ],

  items: [
    // =========================================================================
    // 01 — VOGTIS
    // =========================================================================
    {
      slug: 'vogtis',
      num: '01',
      featured: true,
      isConcept: false,
      title: 'VOGTIS',
      categories: ['corporate', 'web'],
      categoryLabel: { en: 'Corporate Website', fr: 'Site vitrine d’entreprise' },
      role: { en: 'Full-Stack Developer & UI Designer', fr: 'Développeur Full-Stack & Designer UI' },
      duration: null,
      teamSize: null,
      statusBadge: { en: 'Corporate Showcase', fr: 'Site vitrine d’entreprise' },
      cardDesc: {
        en: 'Corporate IT solutions website showcasing business software, ERP integration, and migrations with a clear inquiry path.',
        fr: 'Site vitrine IT présentant les solutions logicielles, l’intégration ERP et les migrations avec un parcours de contact clair.'
      },
      shortDesc: {
        en: 'Corporate IT solutions website presenting enterprise software, ERP integration, migrations, and a structured path from service discovery to client inquiry.',
        fr: 'Site vitrine d’entreprise IT présentant les solutions logicielles, l’intégration ERP et les migrations, structuré pour guider les visiteurs vers la prise de contact.'
      },
      overview: {
        en: 'VOGTIS was built around a clear commercial question: how can a visiting decision-maker quickly identify which IT service matches their operational needs? The website pairs a clean dark-blue corporate identity with structured service breakdowns, clear navigation, and fast static delivery on Hostinger.',
        fr: 'VOGTIS a été conçu autour d’une question claire : comment permettre à un décideur d’identifier rapidement le service IT adapté à son besoin ? Le site associe une identité corporate bleu nuit, une présentation structurée des offres et un déploiement statique rapide sur Hostinger.'
      },
      requirements: [
        { en: 'Present corporate IT services clearly without overwhelming non-technical visitors', fr: 'Présenter clairement les services IT sans surcharger les visiteurs non techniques' },
        { en: 'Maintain a modern, responsive corporate visual identity across desktop and mobile', fr: 'Assurer une identité visuelle corporate moderne et responsive sur ordinateur et mobile' },
        { en: 'Provide direct navigation between solutions, service capabilities, and project inquiries', fr: 'Offrir une navigation directe entre solutions, services et prise de contact' },
        { en: 'Deliver fast loading times with a lightweight architecture requiring no client account', fr: 'Garantir un chargement rapide grâce à une architecture légère sans création de compte' }
      ],
      functionalities: [
        { en: 'Structured multi-section corporate navigation (Home, About, Solutions, Services, Contact)', fr: 'Navigation corporate structurée (Accueil, À propos, Solutions, Services, Contact)' },
        { en: 'Interactive solution categories and service capability breakdowns', fr: 'Présentation interactive des solutions et fiches détaillées des services' },
        { en: 'Guided project brief / inquiry pathway to capture structured client requirements', fr: 'Parcours guidé de cadrage projet facilitant la formulation du besoin client' },
        { en: 'Bilingual English / French presentation and responsive mobile navigation', fr: 'Présentation bilingue Français / Anglais et menu mobile responsive' }
      ],
      responsibilities: [
        { en: 'Designed the corporate visual system, typography hierarchy, and responsive layouts', fr: 'Conception de l’identité visuelle corporate, de la hiérarchie typographique et du responsive' },
        { en: 'Built the frontend architecture in semantic HTML5, CSS3, and modular JavaScript', fr: 'Développement frontend en HTML5 sémantique, CSS3 et JavaScript modulaire' },
        { en: 'Configured production hosting, optimization, and deployment on Hostinger', fr: 'Configuration de l’hébergement, optimisation et mise en ligne sur Hostinger' }
      ],
      challenges: [
        {
          challenge: { en: 'Structuring broad B2B IT services into an intuitive visitor journey', fr: 'Structurer une offre B2B variée dans un parcours visiteur intuitif' },
          solution: { en: 'Grouped offerings by operational priority (business software, e-commerce, migration & training) so visitors reach relevant details in two clicks.', fr: 'Regroupement des offres par priorité métier (logiciels, e-commerce, migration & formation) permettant d’accéder aux détails en deux clics.' }
        },
        {
          challenge: { en: 'Keeping visual polish high while staying fast on mobile networks', fr: 'Concilier qualité visuelle corporate et rapidité sur mobile' },
          solution: { en: 'Used lightweight CSS systems, inline SVG diagrams, and static asset optimization without heavy frontend frameworks.', fr: 'Utilisation de CSS léger, schémas SVG vectoriels et optimisation statique sans dépendances lourdes.' }
        }
      ],
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX Design', 'Responsive Web', 'Hostinger'],
      cover: lang => `assets/projects/vogtis-${lang}.png`,
      screenshots: lang => [
        { src: `assets/projects/vogtis-${lang}.png`, caption: { en: 'Corporate Homepage & Visual Identity', fr: 'Page d’accueil Corporate & Identité visuelle' }, kind: 'ui' },
        { src: 'assets/projects/vogtis-services.png', caption: { en: 'IT Solutions & Service Offerings Presentation', fr: 'Présentation des solutions et services IT' }, kind: 'ui' },
        { src: 'assets/projects/vogtis-quote.png', caption: { en: 'Structured Project Brief & Scope Summary View', fr: 'Vue de cadrage projet et synthèse de demande' }, kind: 'ui' },
        { src: 'assets/projects/vogtis-mobile.png', caption: { en: 'Responsive Mobile Interface (390px)', fr: 'Interface mobile responsive (390px)' }, kind: 'mobile' }
      ]
    },

    // =========================================================================
    // 02 — VETO-GC
    // =========================================================================
    {
      slug: 'veto-gc',
      num: '02',
      featured: true,
      isConcept: true,
      title: 'VETO-GC',
      categories: ['erp', 'web'],
      categoryLabel: { en: 'ERP & Business Apps', fr: 'ERP & Apps Métier' },
      role: { en: 'Full-Stack Software Developer', fr: 'Développeur Logiciel Full-Stack' },
      duration: null,
      teamSize: null,
      statusBadge: { en: 'Production Case Study', fr: 'Étude de cas en production' },
      cardDesc: {
        en: 'Multi-company ERP and equipment rental PWA with manager quote approvals, credit-note traceability, and PDF/Excel exports.',
        fr: 'PWA ERP de facturation multi-sociétés et location d’équipements avec validation des devis, traçabilité des avoirs et exports PDF/Excel.'
      },
      shortDesc: {
        en: 'Multi-company ERP, invoicing, and equipment rental PWA featuring manager quote approvals, isolated numbering, daily rental pricing, credit-note traceability, and PDF/Excel reporting.',
        fr: 'Application web (PWA) ERP de facturation multi-sociétés et location d’équipements avec validation des devis, traçabilité des avoirs, tarification journalière et exports PDF/Excel.'
      },
      overview: {
        en: 'VETO-GC is a custom business management and invoicing Progressive Web App developed and deployed for two operating companies. It unifies commercial quotations, manager approval workflows, invoices, delivery notes, credit notes, customer records, and equipment rental billing with daily pricing under strict role-based permissions.',
        fr: 'VETO-GC est une Progressive Web App (PWA) de gestion commerciale et de facturation développée et déployée pour deux sociétés. Elle centralise devis, circuits de validation, factures, bons de livraison, avoirs, gestion clients et location d’équipements à tarif journalier avec contrôle strict des droits.'
      },
      requirements: [
        { en: 'Manage two distinct companies inside one platform with completely isolated document numbering', fr: 'Gérer deux sociétés distinctes avec des séquences de numérotation totalement isolées' },
        { en: 'Enforce managerial approval on quotations before staff can convert them into legal invoices', fr: 'Imposer une validation responsable sur les devis avant toute conversion en facture' },
        { en: 'Trace every credit note back to its original invoice for reliable accounting follow-up', fr: 'Relier chaque avoir à sa facture d’origine pour un suivi comptable fiable' },
        { en: 'Support equipment rental contracts calculated on daily rental pricing alongside standard sales', fr: 'Gérer la location d’équipements avec tarification journalière en parallèle des ventes classiques' }
      ],
      functionalities: [
        { en: 'Multi-company management with independent commercial numbering sequences', fr: 'Gestion multi-sociétés avec séquences de numérotation indépendantes' },
        { en: 'Quotation management with manager approval workflow prior to invoice conversion', fr: 'Gestion des devis avec circuit de validation manager avant facturation' },
        { en: 'Invoice management, delivery notes (BL), and traceable credit notes linked to parent invoices', fr: 'Facturation, bons de livraison (BL) et avoirs rattachés à leur facture d’origine' },
        { en: 'Equipment rental management with automated daily rental pricing calculation', fr: 'Gestion de location d’équipements avec calcul automatique de la tarification journalière' },
        { en: 'Customer management, financial reporting, and one-click PDF & Excel exports', fr: 'Gestion clients, rapports financiers et exports PDF et Excel' },
        { en: 'Role-based access permissions and installable Progressive Web App (PWA) capabilities', fr: 'Permissions par rôle utilisateur et fonctionnalités Progressive Web App (PWA)' }
      ],
      responsibilities: [
        { en: 'Designed the relational MySQL schema for multi-entity isolation and document traceability', fr: 'Conception du schéma relationnel MySQL pour l’isolation multi-sociétés et la traçabilité' },
        { en: 'Implemented backend commercial workflows, approval states, and rental calculations in PHP', fr: 'Développement des flux métier, validations et calculs de location en PHP' },
        { en: 'Built PDF/Excel document exports, role permissions, and PWA deployment for daily staff use', fr: 'Création des exports PDF/Excel, gestion des rôles et déploiement PWA en production' }
      ],
      challenges: [
        {
          challenge: { en: 'Preventing cross-company numbering collisions and unauthorized quote conversions', fr: 'Éviter les conflits de numérotation inter-sociétés et les facturations non validées' },
          solution: { en: 'Scoped sequence counters per company entity in MySQL and implemented server-side approval status checks tied to user roles.', fr: 'Isolation des compteurs de séquence par société en base MySQL et verrouillage côté serveur de la conversion devis → facture selon le rôle.' }
        },
        {
          challenge: { en: 'Keeping credit notes auditable when invoice adjustments occur', fr: 'Assurer la traçabilité comptable des avoirs lors des régularisations' },
          solution: { en: 'Established mandatory foreign-key references from every credit note to its parent invoice so staff inspect full correction history immediately.', fr: 'Liaison relationnelle obligatoire entre chaque avoir et sa facture d’origine permettant de consulter immédiatement l’historique complet.' }
        }
      ],
      technologies: ['PHP', 'MySQL', 'PWA', 'JavaScript', 'HTML5', 'CSS3', 'PDF Export', 'Excel Export'],
      cover: () => 'assets/projects/veto-gc-dashboard.png',
      screenshots: () => [
        { src: 'assets/projects/veto-gc-dashboard.png', caption: { en: 'Multi-Company Commercial Dashboard & Document Chain (Illustrative Concept Mockup)', fr: 'Tableau de bord multi-sociétés & chaîne documentaire (Maquette illustrative)' }, kind: 'mockup' },
        { src: 'assets/projects/veto-gc-workflow.png', caption: { en: 'Approval Workflow & Daily Equipment Rental Pricing (Illustrative Concept Mockup)', fr: 'Circuit de validation & tarification journalière de location (Maquette illustrative)' }, kind: 'mockup' }
      ]
    },

    // =========================================================================
    // 03 — AWANI RACHID
    // =========================================================================
    {
      slug: 'awani-rachid',
      num: '03',
      featured: true,
      isConcept: false,
      title: 'Awani Rachid',
      categories: ['ecommerce', 'web'],
      categoryLabel: { en: 'Intelligent E-commerce', fr: 'E-commerce Intelligent' },
      role: { en: 'Full-Stack Developer', fr: 'Développeur Full-Stack' },
      duration: null,
      teamSize: null,
      statusBadge: { en: 'Full-Stack E-commerce', fr: 'E-commerce Full-Stack' },
      cardDesc: {
        en: 'Appliance e-commerce store built with ASP.NET Core, C#, and PostgreSQL featuring an AI shopping assistant and admin dashboard.',
        fr: 'Boutique d’électroménager en ASP.NET Core, C# et PostgreSQL avec recherche intelligente, assistant d’achat IA et panneau admin.'
      },
      shortDesc: {
        en: 'Kitchen and household appliance e-commerce platform built with ASP.NET Core, C#, PostgreSQL, and JavaScript, featuring intelligent search, an AI shopping assistant, and a back-office admin dashboard.',
        fr: 'Plateforme e-commerce d’électroménager développée avec ASP.NET Core, C#, PostgreSQL et JavaScript, dotée d’une recherche intelligente, d’un assistant d’achat IA et d’un tableau de bord admin.'
      },
      overview: {
        en: 'Awani Rachid is an online store dedicated to kitchen and household appliances. Beyond a clean storefront catalog and shopping cart, the platform combines intelligent product search with an AI chat assistant that helps customers narrow down appliances by budget or usage, backed by an administration dashboard integrated with PostgreSQL.',
        fr: 'Awani Rachid est une boutique en ligne spécialisée dans l’électroménager et les équipements de cuisine. En complément du catalogue et du panier, la plateforme associe une recherche intelligente à un assistant conversationnel IA guidant les clients selon leur budget ou usage, le tout piloté par un tableau de bord relié à PostgreSQL.'
      },
      requirements: [
        { en: 'Help shoppers find appliances quickly using natural queries, budget criteria, and categories', fr: 'Aider les visiteurs à trouver un appareil rapidement via des requêtes naturelles, un budget ou une catégorie' },
        { en: 'Provide a responsive product catalog with clear specifications, pricing, and shopping cart', fr: 'Offrir un catalogue responsive avec fiches techniques claires, tarifs et panier fluide' },
        { en: 'Equip store administrators with a dedicated dashboard for managing products and categories', fr: 'Fournir à l’équipe un tableau de bord dédié à la gestion des produits et des catégories' },
        { en: 'Ensure reliable relational data persistence with PostgreSQL and clean ASP.NET Core architecture', fr: 'Garantir une persistance relationnelle fiable avec PostgreSQL et une architecture ASP.NET Core propre' }
      ],
      functionalities: [
        { en: 'Structured online product catalog with category filtering, price filtering, and sorting', fr: 'Catalogue en ligne structuré avec filtres par catégorie, prix et tri' },
        { en: 'Advanced product search with real-time matching and suggestions', fr: 'Recherche produit avancée avec suggestions instantanées' },
        { en: 'AI shopping assistant guiding customers toward relevant appliances', fr: 'Assistant d’achat IA recommandant les appareils adaptés au besoin' },
        { en: 'Full shopping cart workflow with quantity management and order totals', fr: 'Parcours panier complet avec gestion des quantités et calcul des totaux' },
        { en: 'Administration dashboard for product CRUD, category management, and database integration', fr: 'Tableau de bord d’administration pour la gestion des produits, catégories et données' }
      ],
      responsibilities: [
        { en: 'Built the backend application and REST endpoints using ASP.NET Core and C#', fr: 'Développement backend et endpoints avec ASP.NET Core et C#' },
        { en: 'Designed and integrated the PostgreSQL database schema for products, categories, and orders', fr: 'Conception et intégration de la base de données PostgreSQL (produits, catégories, commandes)' },
        { en: 'Implemented the storefront JavaScript interactions, intelligent search, AI assistant UX, and admin dashboard', fr: 'Réalisation des interactions JavaScript, recherche intelligente, UX assistant IA et panneau admin' }
      ],
      challenges: [
        {
          challenge: { en: 'Bridging natural customer questions (“espresso under budget”, “smoothie blender”) with structured catalog records', fr: 'Relier des demandes naturelles (« cafetière selon budget », « blender smoothies ») aux fiches structurées' },
          solution: { en: 'Combined structured category/price queries with attribute-aware filtering and conversational product recommendations linking directly to item details.', fr: 'Combinaison de requêtes structurées (catégories, prix, attributs) avec des recommandations conversationnelles reliées aux fiches produits.' }
        },
        {
          challenge: { en: 'Keeping storefront catalog listings synchronized with frequent admin updates', fr: 'Maintenir le catalogue boutique synchronisé avec les mises à jour de l’équipe' },
          solution: { en: 'Unified product and category management directly against the PostgreSQL data layer so admin changes appear immediately in storefront views.', fr: 'Gestion unifiée des produits et catégories directement sur la couche PostgreSQL pour une mise à jour immédiate.' }
        }
      ],
      technologies: ['ASP.NET Core', 'C#', 'PostgreSQL', 'JavaScript', 'HTML5', 'CSS3', 'AI Assistant'],
      cover: lang => `assets/projects/awani-rachid-${lang}.png`,
      screenshots: lang => [
        { src: `assets/projects/awani-rachid-${lang}.png`, caption: { en: 'Storefront Homepage — Featured Appliance Spotlight & Retail/Wholesale Pricing (MAD)', fr: 'Page d’accueil — Produit vedette & tarification gros et détail (MAD)' }, kind: 'ui' },
        { src: 'assets/projects/awani-rachid-collections.png', caption: { en: 'Appliance Collections — Cooking, Coffee, Refrigeration, Laundry & HVAC', fr: 'Univers produits — Cuisine, Café, Froid, Lavage & Climatisation' }, kind: 'ui' },
        { src: 'assets/projects/awani-rachid-catalog.png', caption: { en: 'Product Catalog Grid — Wholesale Tiers, Compare, Favorites & Cart Controls', fr: 'Grille catalogue — Tarifs gros, Comparer, Favoris & Ajout au panier' }, kind: 'ui' },
        { src: 'assets/projects/awani-rachid-assistant.png', caption: { en: 'Conseiller AWANI RACHID — AI Shopping Assistant (FR / AR / Darija)', fr: 'Conseiller AWANI RACHID — Assistant d’achat IA (FR / AR / Darija)' }, kind: 'ui' },
        { src: 'assets/projects/awani-rachid-mobile.png', caption: { en: 'Responsive Mobile Storefront Interface (390px)', fr: 'Interface mobile de la boutique (390px)' }, kind: 'mobile' }
      ]
    },

    // =========================================================================
    // 04 — AWANI WLAD LHAJ
    // =========================================================================
    {
      slug: 'awani-wlad-lhaj',
      num: '04',
      featured: true,
      isConcept: false,
      title: 'Electro Wlad Lhaj',
      categories: ['ecommerce', 'web'],
      categoryLabel: { en: 'E-commerce Platform', fr: 'Plateforme E-commerce' },
      role: { en: 'Full-Stack Developer & UX Designer', fr: 'Développeur Full-Stack & Designer UX' },
      duration: null,
      teamSize: null,
      statusBadge: { en: 'WhatsApp E-commerce', fr: 'Commande WhatsApp' },
      cardDesc: {
        en: 'Kitchen and household appliances e-commerce store (retail & wholesale) with guest checkout, flash sales, and WhatsApp PDF orders.',
        fr: 'Boutique d’électroménager (gros & détail) avec commande invité sans compte, ventes flash minutées et bons PDF WhatsApp.'
      },
      shortDesc: {
        en: 'Kitchen and household appliances e-commerce platform (retail & wholesale) designed around zero-account guest checkout, product variations, timed flash sales with auto-expiration, and itemized PDF orders for WhatsApp.',
        fr: 'Plateforme e-commerce d’électroménager (vente en gros et au détail) axée sur la commande invité sans compte, les variantes produits, les ventes flash à expiration automatique et les bons PDF pour WhatsApp.'
      },
      overview: {
        en: 'Electro Wlad Lhaj is an online retail and wholesale store for kitchen and household appliances designed for direct, frictionless purchasing. Customers browse appliance categories and brands, order without creating an account, benefit from timed flash sales and traceable warranty follow-up, and generate an itemized PDF order ready to confirm over WhatsApp.',
        fr: 'Electro Wlad Lhaj est une boutique en ligne d’électroménager (gros et détail) pensée pour un parcours d’achat direct et rapide. Les clients parcourent les catégories et grandes marques, commandent sans inscription obligatoire, profitent de ventes flash minutées ainsi que d’un suivi garantie/SAV et génèrent un bon de commande PDF détaillé pour confirmation sur WhatsApp.'
      },
      requirements: [
        { en: 'Allow customers to place structured orders quickly without mandatory account registration', fr: 'Permettre aux clients de commander rapidement sans création de compte obligatoire' },
        { en: 'Generate itemized PDF order sheets containing references, selected variants, quantities, and totals for WhatsApp sharing', fr: 'Générer des bons de commande PDF détaillés (références, variantes, quantités, totaux) prêts pour WhatsApp' },
        { en: 'Automate flash sales and promotional countdowns so discounts expire on schedule without manual intervention', fr: 'Automatiser les ventes flash et comptes à rebours afin que les remises expirent automatiquement à l’heure prévue' },
        { en: 'Provide back-office control over products, variations, flash-sale schedules, and incoming orders', fr: 'Offrir un espace d’administration pour les produits, variantes, promotions flash et commandes' }
      ],
      functionalities: [
        { en: 'Product catalog with size and finish/color variations updating pricing dynamically', fr: 'Catalogue produits avec variantes (tailles, finitions) mettant à jour le tarif en direct' },
        { en: 'Streamlined guest checkout workflow without registration friction', fr: 'Parcours de commande invité fluide sans inscription préalable' },
        { en: 'WhatsApp ordering workflow paired with automatic itemized PDF order generation', fr: 'Flux de commande WhatsApp accompagné de la génération automatique du bon PDF détaillé' },
        { en: 'Flash sales & promotional offers with live countdown timers and automatic expiration rules', fr: 'Ventes flash et offres promotionnelles avec compte à rebours et retour automatique au prix initial' },
        { en: 'Product administration, promotion scheduling, and order management interface', fr: 'Administration des produits, programmation des promotions et suivi des commandes' }
      ],
      responsibilities: [
        { en: 'Designed the guest checkout flow and WhatsApp-friendly itemized PDF order structure', fr: 'Conception du parcours de commande invité et du format de bon de commande PDF WhatsApp' },
        { en: 'Defined flash-sale timing rules and automatic price reversion logic on expiration', fr: 'Définition des règles d’expiration automatique des ventes flash et rétablissement des prix' },
        { en: 'Crafted the commercial storefront UI and product, promotion, and order administration screens', fr: 'Création de l’identité visuelle commerciale et des écrans d’administration produits, promotions et commandes' }
      ],
      challenges: [
        {
          challenge: { en: 'Eliminating ordering errors when customers confirm multi-item orders via WhatsApp', fr: 'Éliminer les erreurs de saisie lors des commandes multi-articles sur WhatsApp' },
          solution: { en: 'Built an itemized PDF order generator embedding product references, chosen sizes/colors, applied discounts, and exact MAD totals alongside a clean message summary.', fr: 'Génération d’un bon PDF structuré incluant références, tailles/couleurs, remises et totaux en MAD accompagné d’un message récapitulatif clair.' }
        },
        {
          challenge: { en: 'Ensuring flash-sale discounts never remain active after the promotion window ends', fr: 'Garantir qu’aucune remise flash ne reste active après l’échéance prévue' },
          solution: { en: 'Bound promotional pricing to explicit expiration timestamps evaluated consistently across catalog views, cart calculations, and checkout.', fr: 'Association des prix promotionnels à un horodatage d’expiration évalué de manière cohérente sur le catalogue, le panier et la commande.' }
        }
      ],
      technologies: ['E-commerce UX', 'JavaScript', 'HTML5', 'CSS3', 'PDF Generation', 'WhatsApp Workflow'],
      cover: lang => `assets/projects/awani-wlad-lhaj-${lang}.png`,
      screenshots: lang => [
        { src: `assets/projects/awani-wlad-lhaj-${lang}.png`, caption: { en: 'Electro Wlad Lhaj Storefront Hero — Retail & Wholesale Appliances (MAD)', fr: 'Page d’accueil Electro Wlad Lhaj — Électroménager gros & détail (MAD)' }, kind: 'ui' },
        { src: 'assets/projects/awani-wlad-lhaj-catalog.png', caption: { en: 'Full Appliance Catalog — Category, Brand, Price Range & Stock Filters', fr: 'Catalogue complet — Filtres par catégorie, marque, budget et stock' }, kind: 'ui' },
        { src: 'assets/projects/awani-wlad-lhaj-categories.png', caption: { en: 'Guest Checkout, Traceable Warranty/SAV, WhatsApp PDF Orders & Categories', fr: 'Commande invité, Garantie & SAV traçables, Confirmation WhatsApp PDF & Catégories' }, kind: 'ui' },
        { src: 'assets/projects/awani-wlad-lhaj-store.png', caption: { en: 'Appliance Brands Catalog & Physical Showroom Showcase (Casablanca)', fr: 'Grandes marques du catalogue & présentation du magasin physique (Casablanca)' }, kind: 'ui' },
        { src: 'assets/projects/awani-wlad-lhaj-mobile.png', caption: { en: 'Responsive Mobile Storefront Interface (390px)', fr: 'Interface mobile de la boutique (390px)' }, kind: 'mobile' }
      ]
    },

    // =========================================================================
    // 05 — ODOO ERP
    // =========================================================================
    {
      slug: 'odoo-erp',
      num: '05',
      featured: true,
      isConcept: true,
      title: 'Odoo ERP',
      categories: ['erp'],
      categoryLabel: { en: 'ERP & Project Management', fr: 'Implémentation ERP & Gestion de projet' },
      role: { en: 'Project Manager', fr: 'Chef de projet' },
      duration: { en: 'Sep 2026 – Nov 2026 (Completed)', fr: 'Sept. 2026 – Nov. 2026 (Terminé)' },
      teamSize: { en: '4 people', fr: '4 personnes' },
      statusBadge: { en: 'Completed · Nov 2026', fr: 'Terminé · Nov. 2026' },
      cardDesc: {
        en: 'Led a 4-person team (Sep–Nov 2026) implementing Odoo ERP across Purchasing, Sales, Inventory, and HR for a timber retailer.',
        fr: 'Pilotage d’une équipe de 4 personnes (Sept.–Nov. 2026) pour déployer Odoo ERP (Achats, Ventes, Stocks et RH) chez un négociant en bois.'
      },
      shortDesc: {
        en: 'Led a four-person implementation team (September – November 2026) configuring Odoo ERP for a timber retailer across Purchasing, Sales, Inventory, and Human Resources.',
        fr: 'Pilotage d’une équipe de 4 personnes (Septembre – Novembre 2026) pour déployer Odoo ERP chez un négociant en bois : Achats, Ventes, Stocks et Ressources Humaines.'
      },
      overview: {
        en: 'Between September 2026 and November 2026, I served as Project Manager leading a four-person team to implement Odoo ERP for a timber retailer. The project concluded in November 2026 after aligning the client’s operational workflows across Purchasing, Sales, Inventory, and Human Resources inside one unified ERP platform.',
        fr: 'De septembre 2026 à novembre 2026, j’ai assuré le rôle de Chef de projet à la tête d’une équipe de quatre personnes pour l’implémentation d’Odoo ERP chez un négociant en bois. Le projet s’est achevé en novembre 2026 avec la mise en place cohérente des modules Achats, Ventes, Stocks et Ressources Humaines.'
      },
      requirements: [
        { en: 'Unify purchasing, commercial sales, wood inventory, and HR records inside a single ERP system', fr: 'Unifier les achats, les ventes, les stocks de bois et les ressources humaines dans un même ERP' },
        { en: 'Translate the timber retailer’s operational processes into clear Odoo workflows', fr: 'Traduire les processus métier du négociant en bois en flux Odoo opérationnels' },
        { en: 'Coordinate a four-person delivery team across modules within the September – November 2026 window', fr: 'Coordonner une équipe de quatre personnes sur l’ensemble des modules entre septembre et novembre 2026' },
        { en: 'Ensure operational teams could adopt the configured workflows smoothly at handover', fr: 'Assurer une adoption fluide des nouveaux processus par les équipes lors de la livraison' }
      ],
      functionalities: [
        { en: 'Purchasing module: supplier management, purchase orders, reception controls, and vendor billing', fr: 'Module Achats : fournisseurs, commandes d’achat, réceptions et contrôle facturation' },
        { en: 'Sales module: customer quotations, order validation, and delivery-linked invoicing', fr: 'Module Ventes : devis clients, validation des commandes et facturation liée aux livraisons' },
        { en: 'Inventory module: structured wood stock locations, incoming/outgoing movements, and replenishment tracking', fr: 'Module Stocks : emplacements de stockage bois, mouvements d’entrée/sortie et suivi des niveaux' },
        { en: 'Human Resources module: employee directory, internal organization, and access roles', fr: 'Module Ressources Humaines : dossiers employés, organisation interne et droits d’accès' },
        { en: 'Cross-department business workflow configuration connecting purchasing directly to inventory and sales', fr: 'Paramétrage des processus transverses reliant achats, stocks et ventes' }
      ],
      responsibilities: [
        { en: 'Project Manager coordinating task allocation and milestones for a 4-person team (Sep – Nov 2026)', fr: 'Chef de projet pilotant la répartition des tâches et les jalons d’une équipe de 4 personnes (Sept. – Nov. 2026)' },
        { en: 'Conducted client requirements analysis across purchasing, sales, inventory, and HR stakeholders', fr: 'Analyse des besoins métier auprès des équipes achats, ventes, stocks et RH' },
        { en: 'Supervised Odoo module configuration, end-to-end workflow testing, and final handover completed in November 2026', fr: 'Supervision du paramétrage Odoo, des tests de bout en bout et de la livraison finale en novembre 2026' }
      ],
      challenges: [
        {
          challenge: { en: 'Aligning four interdependent departments without creating disconnected configurations', fr: 'Aligner quatre départements interdépendants sans créer de configurations isolées' },
          solution: { en: 'Established shared master data rules and cross-module integration checkpoints reviewed jointly by all four team members.', fr: 'Définition de règles communes de données de référence et de points de validation transverses partagés par les quatre membres de l’équipe.' }
        },
        {
          challenge: { en: 'Delivering all four Odoo operational pillars within a focused 3-month schedule', fr: 'Livrer les quatre pôles Odoo dans un calendrier resserré de trois mois' },
          solution: { en: 'Structured delivery into clear phases (scoping, configuration, dry-run validation, user handover) enabling successful completion in November 2026.', fr: 'Découpage en phases claires (cadrage, paramétrage, tests en conditions réelles, passation) permettant la clôture en novembre 2026.' }
        }
      ],
      technologies: ['Odoo', 'ERP Implementation', 'Project Management', 'Purchasing', 'Sales', 'Inventory', 'HR'],
      cover: () => 'assets/projects/odoo-erp-overview.png',
      screenshots: () => [
        { src: 'assets/projects/odoo-erp-overview.png', caption: { en: 'Odoo ERP Four-Department Architecture Overview (Illustrative Architecture View)', fr: 'Vue d’architecture des 4 départements Odoo ERP (Schéma illustratif)' }, kind: 'mockup' },
        { src: 'assets/projects/odoo-erp-inventory.png', caption: { en: 'Implementation Phases & Cross-Module Data Flow (Sep – Nov 2026 · Illustrative View)', fr: 'Phases d’implémentation & flux inter-modules (Sept. – Nov. 2026 · Maquette illustrative)' }, kind: 'mockup' }
      ]
    },

    // =========================================================================
    // 06 — MADRASTI
    // =========================================================================
    {
      slug: 'madrasti',
      num: '06',
      featured: true,
      isConcept: true,
      title: 'MADRASTI',
      categories: ['education', 'erp', 'web'],
      categoryLabel: { en: 'Educational ERP', fr: 'ERP Éducatif' },
      role: { en: 'Product Architect & Full-Stack Developer', fr: 'Architecte Produit & Développeur Full-Stack' },
      duration: null,
      teamSize: null,
      statusBadge: { en: 'Concept · In Progress', fr: 'Concept · En cours' },
      cardDesc: {
        en: 'Moroccan school ERP concept uniting Administration, Teachers, Students, and Parents with /20 grades, timetables, and QR student cards.',
        fr: 'Concept d’ERP scolaire marocain réunissant Administration, Enseignants, Élèves et Parents : notes (/20), emplois du temps et cartes QR.'
      },
      shortDesc: {
        en: 'School management ERP concept adapted to Moroccan educational institutions, uniting Administration, Teachers, Students, and Parents with grading (/20), timetables, attendance, and QR student cards.',
        fr: 'Concept d’ERP de gestion scolaire adapté aux établissements marocains, réunissant Administration, Enseignants, Élèves et Parents : notes (/20), emplois du temps, absences et cartes scolaires QR.'
      },
      overview: {
        en: 'MADRASTI — Gestion Scolaire is an educational ERP concept and prototype in progress tailored to Moroccan schools. Its architecture connects four role-specific interfaces (Administration, Teachers, Students, and Parents) around a unified academic data model covering the /20 grading system, schedules, attendance tracking, homework vs. course materials, and printable/digital student ID cards with QR verification.',
        fr: 'MADRASTI — Gestion Scolaire est un concept et prototype en cours d’ERP éducatif adapté aux établissements marocains. Son architecture relie quatre interfaces dédiées (Administration, Enseignants, Élèves et Parents) autour d’un socle unique : notation sur 20, emplois du temps, présences, devoirs et supports de cours, ainsi que cartes scolaires imprimables et numériques à QR code.'
      },
      requirements: [
        { en: 'Provide four dedicated role-based portals (Administration, Teachers, Students, Parents) with strict data scoping', fr: 'Proposer quatre portails distincts (Administration, Enseignants, Élèves, Parents) avec cloisonnement strict des données' },
        { en: 'Support Moroccan academic standards including /20 grading, subject coefficients, and weighted report cards', fr: 'Intégrer les standards scolaires marocains : notation sur 20, coefficients par matière et bulletins pondérés' },
        { en: 'Prevent classroom, teacher, or class overlaps during weekly timetable planning', fr: 'Prévenir les conflits de salle, d’enseignant ou de classe lors de la création des emplois du temps' },
        { en: 'Combine physical printable student cards (85.6 × 54 mm recto/verso) with a modern digital student pass and QR verification', fr: 'Associer des cartes scolaires imprimables (85,6 × 54 mm recto/verso) à une carte numérique élève vérifiable par QR code' }
      ],
      functionalities: [
        { en: 'Four synchronized interfaces: Administration, Teachers, Students, and Parents (multi-child support)', fr: 'Quatre interfaces synchronisées : Administration, Enseignants, Élèves et Parents (suivi multi-enfants)' },
        { en: 'Student management, teacher management, class/subject organization, and weekly timetables with conflict detection', fr: 'Gestion des élèves, enseignants, classes/matières et emplois du temps avec détection de conflits' },
        { en: 'Grades and evaluations (/20), automatic weighted averages, academic report cards, and attendance tracking', fr: 'Notes et évaluations (/20), moyennes pondérées automatiques, bulletins scolaires et suivi des présences/absences' },
        { en: 'Homework assignments (deadlines, submissions, grading) separated cleanly from read-only course materials', fr: 'Devoirs (échéances, remises, notation) distincts des supports de cours en consultation libre' },
        { en: 'Examination scheduling, targeted class announcements, notifications, and parent–teacher communication', fr: 'Calendrier des examens, annonces ciblées par classe, notifications et communication parents–enseignants' },
        { en: 'Printable recto/verso student ID cards (85.6 × 54 mm), digital student wallet card, and QR code verification', fr: 'Cartes scolaires imprimables recto/verso (85,6 × 54 mm), carte numérique portefeuille et vérification QR code' }
      ],
      responsibilities: [
        { en: 'Defined the multi-role educational ERP architecture, permissions matrix, and Moroccan academic workflows', fr: 'Conception de l’architecture ERP multi-rôles, de la matrice de permissions et des flux scolaires marocains' },
        { en: 'Designed the SaaS UI system (Light/Dark modes, dashboards, timetables, and distinct print vs. digital student cards)', fr: 'Design de l’interface SaaS (modes clair/sombre, tableaux de bord, emplois du temps et cartes imprimées/numériques)' },
        { en: 'Prototyped core modules and visual specifications as an ongoing software architecture showcase', fr: 'Prototypage des modules clés et des spécifications visuelles dans le cadre d’un projet évolutif' }
      ],
      challenges: [
        {
          challenge: { en: 'Designing four distinct user journeys without duplicating academic data or breaking privacy boundaries', fr: 'Concevoir quatre parcours utilisateurs distincts sans dupliquer les données ni compromettre la confidentialité' },
          solution: { en: 'Structured role-scoped views over a single shared relational model so teacher grade/attendance updates propagate immediately to the relevant student, parent, and administration.', fr: 'Vues cloisonnées par rôle sur un modèle relationnel unique afin que chaque saisie enseignant se répercute uniquement vers l’élève, le parent et l’administration concernés.' }
        },
        {
          challenge: { en: 'Balancing print precision for physical student ID cards with mobile usability for digital passes', fr: 'Concilier la précision d’impression des cartes physiques avec la praticité mobile d’une carte numérique' },
          solution: { en: 'Separated the Admin Card Studio (ISO 85.6 × 54 mm recto/verso layout with batch PDF export) from the Student Digital Pass (wallet-style full-screen view with QR verification).', fr: 'Séparation entre le studio d’impression admin (format ISO 85,6 × 54 mm recto/verso en lot PDF) et la carte numérique élève plein écran avec QR code.' }
        }
      ],
      technologies: ['Educational ERP', 'RBAC Architecture', 'JavaScript', 'HTML5', 'CSS3', 'PDF & QR Design', 'UI/UX'],
      cover: lang => `assets/projects/madrasti-${lang}.png`,
      screenshots: lang => [
        { src: `assets/projects/madrasti-${lang}.png`, caption: { en: 'Administration Analytics Dashboard & KPIs (Concept Prototype)', fr: 'Tableau de bord analytique Administration & KPIs (Prototype concept)' }, kind: 'mockup' },
        { src: 'assets/projects/madrasti-login.png', caption: { en: 'Four-Role Educational Portal Entry — Admin, Teacher, Student, Parent (Concept)', fr: 'Accès aux 4 espaces — Administration, Enseignant, Élève, Parent (Concept)' }, kind: 'mockup' },
        { src: 'assets/projects/madrasti-timetable.png', caption: { en: 'Weekly Timetable Grid & Scheduling Conflict Detection (Concept)', fr: 'Emploi du temps hebdomadaire & détection de conflits (Concept)' }, kind: 'mockup' },
        { src: 'assets/projects/madrasti-cards.png', caption: { en: 'Student Card Studio — 85.6 × 54 mm Recto/Verso & QR Code (Concept)', fr: 'Studio Cartes Scolaires — Recto/Verso 85,6 × 54 mm & QR Code (Concept)' }, kind: 'mockup' },
        { src: 'assets/projects/madrasti-student.png', caption: { en: 'Student Portal — Modern Digital Wallet Student Card (Concept)', fr: 'Portail Élève — Carte scolaire numérique type portefeuille (Concept)' }, kind: 'mockup' },
        { src: 'assets/projects/madrasti-mobile.png', caption: { en: 'Mobile Interface Preview (390px · Concept)', fr: 'Aperçu interface mobile (390px · Concept)' }, kind: 'mobile' }
      ]
    },

    // =========================================================================
    // 07 — ALAMI JOUETS (Additional Project)
    // =========================================================================
    {
      slug: 'alami-jouets',
      num: '07',
      featured: false,
      isConcept: false,
      title: 'Alami Jouets',
      categories: ['ecommerce', 'web'],
      categoryLabel: { en: 'Multilingual E-commerce', fr: 'E-commerce Multilingue' },
      role: { en: 'Freelance Full-Stack Developer', fr: 'Développeur Full-Stack Freelance' },
      duration: null,
      teamSize: null,
      statusBadge: { en: 'Retail & Wholesale', fr: 'Détail & Gros' },
      cardDesc: {
        en: 'Trilingual (Arabic RTL, French, English) Moroccan toy store supporting retail, wholesale ordering, and cash-on-delivery.',
        fr: 'Boutique marocaine de jouets trilingue (Arabe RTL, Français, Anglais) avec vente au détail, espace grossistes et paiement à la livraison.'
      },
      shortDesc: {
        en: 'Trilingual (Arabic RTL, French, English) Moroccan toy store offering retail and wholesale ordering, featured toy carousels, category filters, MAD pricing, and cash-on-delivery checkout.',
        fr: 'Boutique marocaine de jouets trilingue (Arabe RTL, Français, Anglais) proposant vente au détail et espace grossistes, carrousel de sélection, filtres par catégorie, prix en MAD et paiement à la livraison.'
      },
      overview: {
        en: 'Alami Jouets is a vibrant trilingual (Arabic with full RTL layout, French, and English) online toy store built for nationwide delivery across Morocco. Designed for both parents and wholesale buyers, it combines a playful visual identity with featured toy highlights, category filtering (Girls, Boys, Unisex), quick add-to-cart actions, a dedicated wholesale space, and cash-on-delivery direct ordering hosted on Hostinger.',
        fr: 'Alami Jouets est une boutique en ligne de jouets trilingue (Arabe avec mise en page RTL complète, Français et Anglais) conçue pour la livraison partout au Maroc. Pensée à la fois pour les familles et les professionnels, elle associe une identité ludique à un carrousel de jouets vedettes, des filtres par catégorie, un ajout rapide au panier, un espace vente en gros et une commande directe avec paiement à la livraison sur Hostinger.'
      },
      requirements: [
        { en: 'Support Arabic (RTL), French, and English seamlessly across menus, product cards, and cart controls', fr: 'Prendre en charge l’arabe (RTL), le français et l’anglais sur l’ensemble des menus, fiches et paniers' },
        { en: 'Serve both retail customers and wholesale buyers through a dedicated Wholesale Space (فضاء الجملة)', fr: 'Répondre aux besoins des particuliers et des revendeurs via un espace dédié à la vente en gros' },
        { en: 'Highlight nationwide Moroccan delivery and Cash on Delivery (COD) with fast mobile product discovery', fr: 'Mettre en avant la livraison partout au Maroc et le paiement à la livraison avec une découverte rapide sur mobile' },
        { en: 'Deploy reliably on Hostinger with clean catalog management and stock availability badges', fr: 'Déployer sur Hostinger avec gestion du catalogue et indicateurs de disponibilité en stock' }
      ],
      functionalities: [
        { en: 'Trilingual interface with instant language switcher (العربية RTL, Français, English)', fr: 'Interface trilingue avec sélecteur de langue instantané (العربية RTL, Français, English)' },
        { en: 'Featured toys slider, category filter pills (All, Girls toys, Boys toys, Both), and stock indicators', fr: 'Carrousel de sélections vedettes, filtres par catégorie et badges de disponibilité en stock' },
        { en: 'One-click Quick Add (+) to shopping cart, product detail views, and MAD / درهم currency formatting', fr: 'Ajout rapide (+) au panier, fiches produits détaillées et affichage des tarifs en dirhams (MAD)' },
        { en: 'Dedicated Wholesale ordering area (فضاء الجملة) alongside direct Cash-on-Delivery retail checkout', fr: 'Espace grossistes dédié (فضاء الجملة) en complément de la commande détail avec paiement à la livraison' }
      ],
      responsibilities: [
        { en: 'Built the trilingual RTL/LTR e-commerce storefront, shopping cart, and wholesale section', fr: 'Développement de la boutique e-commerce trilingue RTL/LTR, du panier et de l’espace vente en gros' },
        { en: 'Designed responsive product grids, category filtering, and mobile navigation drawer', fr: 'Conception des grilles produits responsives, du filtrage par catégorie et du menu mobile' },
        { en: 'Deployed and configured production hosting on Hostinger', fr: 'Déploiement et configuration de la mise en ligne sur Hostinger' }
      ],
      challenges: [
        {
          challenge: { en: 'Maintaining crisp visual alignment across both Arabic RTL and French/English LTR layouts', fr: 'Préserver un alignement visuel irréprochable en mode Arabe RTL comme en Français/Anglais LTR' },
          solution: { en: 'Structured directional CSS rules and balanced card components so navigation, badges, prices, and carousels mirror cleanly on language switch.', fr: 'Règles CSS directionnelles et composants cartes équilibrés afin que navigation, badges, prix et carrousels s’adaptent proprement.' }
        },
        {
          challenge: { en: 'Presenting a large, colorful toy catalog clearly on small mobile screens', fr: 'Présenter un catalogue varié de jouets de façon lisible sur smartphones' },
          solution: { en: 'Used clean category chips, high-contrast stock/featured badges, and thumb-friendly Quick Add buttons.', fr: 'Filtres rapides, badges lisibles et boutons d’ajout au panier adaptés à la navigation tactile.' }
        }
      ],
      technologies: ['E-commerce', 'Multilingual (AR RTL / FR / EN)', 'Responsive UI', 'Retail & Wholesale', 'Hostinger'],
      cover: () => 'assets/projects/alami-jouets.png',
      screenshots: () => [
        { src: 'assets/projects/alami-jouets.png', caption: { en: 'Homepage Hero — Retail & Wholesale Toy Store (Arabic RTL · AR / FR / EN)', fr: 'Page d’accueil — Boutique Détail & Gros (Arabe RTL · AR / FR / EN)' }, kind: 'ui' },
        { src: 'assets/projects/alami-jouets-catalog.png', caption: { en: 'Featured Toys Carousel & Quick Add-to-Cart Controls', fr: 'Carrousel « Sélections Vedettes » & ajout rapide au panier' }, kind: 'ui' },
        { src: 'assets/projects/alami-jouets-sections.png', caption: { en: 'Toy Catalog Grid with Category Badges, Availability & MAD Pricing', fr: 'Grille catalogue avec catégories, disponibilité en stock et prix en dirhams' }, kind: 'ui' },
        { src: 'assets/projects/alami-jouets-mobile.png', caption: { en: 'Responsive Mobile Storefront Interface (390px)', fr: 'Interface boutique mobile responsive (390px)' }, kind: 'mobile' }
      ]
    },

    // =========================================================================
    // 08 — LA FAMILLE STORE (Additional Project)
    // =========================================================================
    {
      slug: 'la-famille-store',
      num: '08',
      featured: false,
      isConcept: false,
      title: 'La Famille Store',
      categories: ['ecommerce', 'web'],
      categoryLabel: { en: 'Multilingual E-commerce', fr: 'E-commerce Multilingue' },
      role: { en: 'Freelance Full-Stack Developer', fr: 'Développeur Full-Stack Freelance' },
      duration: null,
      teamSize: null,
      statusBadge: { en: 'Live Storefront', fr: 'Boutique en ligne' },
      cardDesc: {
        en: 'Trilingual skincare, baby, and wellness storefront with curated category browsing, MAD pricing, and customer order tracking.',
        fr: 'Boutique trilingue de soins, puériculture et bien-être avec navigation par catégories, tarifs en MAD et suivi de commande.'
      },
      shortDesc: {
        en: 'Trilingual (English, French, Arabic) online retail storefront for skincare, hair care, baby & kids, and wellness essentials with MAD pricing, curated category browsing, and order tracking.',
        fr: 'Boutique e-commerce trilingue (Français, Anglais, Arabe) dédiée aux soins de la peau, cheveux, bébé/enfants et bien-être avec prix en MAD, catégories curatées et suivi de commande.'
      },
      overview: {
        en: 'La Famille Store is a modern trilingual (Arabic, French, English) e-commerce platform presenting everyday family, skincare, hair care, baby & kids, and wellness products in Moroccan Dirhams (MAD). It combines a vibrant conversion-focused hero with featured product spotlights, colorful curated category collections, responsive mobile navigation, and built-in customer order tracking.',
        fr: 'La Famille Store est une plateforme e-commerce trilingue (Arabe, Français, Anglais) dédiée aux soins de la peau, cheveux, puériculture et bien-être familial en dirhams marocains (MAD). Elle combine un hero moderne avec produit vedette, une navigation par catégories colorées, une expérience mobile fluide et un suivi de commande intégré.'
      },
      requirements: [
        { en: 'Deliver a seamless trilingual shopping experience (Arabic, French, English) with clean currency display in MAD', fr: 'Offrir une expérience d’achat trilingue fluide (Arabe, Français, Anglais) avec affichage clair en MAD' },
        { en: 'Organize multi-department beauty, skincare, baby & kids, and wellness products into clear curated collections', fr: 'Organiser les gammes soins, beauté, bébé/enfants et bien-être en collections claires' },
        { en: 'Include customer order tracking alongside fast mobile-first shopping and checkout', fr: 'Intégrer un suivi de commande client ainsi qu’un parcours d’achat rapide sur mobile' },
        { en: 'Ensure reliable production hosting and easy back-office catalog updates', fr: 'Garantir un hébergement fiable en production et une gestion simple du catalogue' }
      ],
      functionalities: [
        { en: 'Instant language selector supporting English, Français, and العربية', fr: 'Sélecteur de langue instantané prenant en charge Français, English et العربية' },
        { en: 'Featured Pick hero spotlight and colorful “Shop by Category” product discovery cards', fr: 'Mise en avant produit vedette en accueil et cartes « Parcourir par catégorie »' },
        { en: 'Dedicated catalog browsing (Skin Care, Hair Care, Face Care, Kids, Beauty Devices, Sun Care) in MAD', fr: 'Navigation catalogue structurée (Soins peau, Cheveux, Visage, Enfants, Beauté, Solaire) en MAD' },
        { en: 'Customer order tracking page, shopping cart, and mobile-responsive drawer navigation', fr: 'Page de suivi de commande, panier d’achat et menu mobile responsive' }
      ],
      responsibilities: [
        { en: 'Implemented the trilingual e-commerce storefront, category architecture, and responsive UI', fr: 'Développement de la boutique e-commerce trilingue, de l’architecture catégories et du design responsive' },
        { en: 'Integrated order tracking workflows, MAD pricing presentation, and production deployment', fr: 'Intégration du suivi de commande, de la gestion catalogue en MAD et de la mise en production' }
      ],
      challenges: [
        {
          challenge: { en: 'Supporting English, French, and Arabic smoothly across navigation, categories, and product cards', fr: 'Assurer une navigation fluide en français, anglais et arabe sur les menus, catégories et fiches produits' },
          solution: { en: 'Built a structured multilingual interface with an always-accessible language switcher and clean mobile layout adaptation.', fr: 'Interface multilingue structurée avec sélecteur de langue accessible en permanence et mise en page mobile adaptée.' }
        },
        {
          challenge: { en: 'Helping shoppers navigate 10+ skincare and family product categories without friction', fr: 'Permettre aux visiteurs de parcourir plus de 10 catégories sans friction' },
          solution: { en: 'Paired a Featured Pick hero card with high-contrast visual category tiles displaying live product counts.', fr: 'Association d’une carte produit vedette en accueil et de tuiles catégories visuelles affichant le nombre d’articles.' }
        }
      ],
      technologies: ['E-commerce', 'Multilingual (EN / FR / AR)', 'Responsive UI', 'Order Tracking', 'Production Hosting'],
      cover: () => 'assets/projects/la-famille-store.png',
      screenshots: () => [
        { src: 'assets/projects/la-famille-store.png', caption: { en: 'Homepage Hero & Featured Product Spotlight (MAD Pricing & Language Switcher)', fr: 'Page d’accueil & produit vedette (Tarifs MAD & sélecteur de langue)' }, kind: 'ui' },
        { src: 'assets/projects/la-famille-store-catalog.png', caption: { en: 'Curated “Shop by Category” Collections with Product Counts', fr: 'Collections « Shop by Category » avec compteur d’articles' }, kind: 'ui' },
        { src: 'assets/projects/la-famille-store-sections.png', caption: { en: 'Featured Products Grid & Storefront Browsing View', fr: 'Grille des produits mis en avant & navigation boutique' }, kind: 'ui' },
        { src: 'assets/projects/la-famille-store-mobile.png', caption: { en: 'Responsive Mobile Storefront Interface (390px)', fr: 'Interface boutique mobile responsive (390px)' }, kind: 'mobile' }
      ]
    },

    // =========================================================================
    // 09 — TRAITEUR AL AKHAWIN ZIADI (Additional Project)
    // =========================================================================
    {
      slug: 'traiteur-al-akhawin',
      num: '09',
      featured: false,
      isConcept: false,
      title: 'Traiteur Al Akhawin Ziadi',
      categories: ['corporate', 'web'],
      categoryLabel: { en: 'Corporate Website', fr: 'Site vitrine d’entreprise' },
      role: { en: 'Freelance Web Developer', fr: 'Développeur Web Freelance' },
      duration: null,
      teamSize: null,
      statusBadge: { en: 'Event Catering Site', fr: 'Site vitrine traiteur' },
      cardDesc: {
        en: 'Luxury Moroccan event catering website in Tangier with LocalBusiness SEO, event quote forms, and direct WhatsApp booking.',
        fr: 'Site vitrine haut de gamme pour un traiteur marocain à Tanger avec SEO local, devis événementiel et réservation WhatsApp.'
      },
      shortDesc: {
        en: 'Luxury Moroccan event catering showcase website in Tangier featuring weddings, engagements, receptions, gourmet buffets, LocalBusiness SEO, and direct WhatsApp & quote booking.',
        fr: 'Site vitrine haut de gamme pour un traiteur marocain à Tanger (mariages, fiançailles, réceptions, buffets de luxe) avec SEO LocalBusiness et demande de devis / WhatsApp direct.'
      },
      overview: {
        en: 'Traiteur Al Akhawin Ziadi is a refined hospitality showcase website built for a Tangier-based Moroccan catering house. Pairing editorial serif typography (Cormorant Garamond & Jost) with dark palace-inspired gold accents, it presents the team’s heritage, high-end catering services, client reviews, and an event quote inquiry form with instant WhatsApp and phone reservation shortcuts.',
        fr: 'Traiteur Al Akhawin Ziadi est un site vitrine raffiné réalisé pour un traiteur marocain à Tanger. Associant une typographie éditoriale (Cormorant Garamond & Jost) à une identité sombre et dorée, il met en scène l’histoire de la maison, les prestations haut de gamme, les avis clients et un formulaire de demande de devis événementiel avec accès direct WhatsApp et réservation.'
      },
      requirements: [
        { en: 'Reflect luxury Moroccan hospitality and gastronomy through a distinctive dark & gold editorial aesthetic', fr: 'Refléter l’art de recevoir à la marocaine grâce à une identité visuelle haut de gamme sombre et dorée' },
        { en: 'Showcase weddings, engagements, private receptions, and luxury buffets clearly across desktop and mobile', fr: 'Présenter clairement les mariages, fiançailles, réceptions privées et buffets de luxe sur desktop et mobile' },
        { en: 'Capture event quote inquiries (date, guest count, message) and provide one-tap WhatsApp & phone booking', fr: 'Recueillir les demandes de devis (date, nombre d’invités, message) avec réservation directe par téléphone ou WhatsApp' },
        { en: 'Optimize local search visibility in Tangier with French & Arabic SEO keywords and Schema.org LocalBusiness data', fr: 'Optimiser le référencement local à Tanger avec mots-clés FR/AR et données structurées Schema.org LocalBusiness' }
      ],
      functionalities: [
        { en: 'Brand preloader, floating glass sticky header with active section indicator, and smooth section scrolling', fr: 'Préchargeur de marque, barre de navigation flottante sticky avec section active et défilement fluide' },
        { en: 'Structured sections: Hero, About (Notre Histoire), Services showcase, Testimonials (Avis), and Event Contact form', fr: 'Sections structurées : Accueil, Notre Histoire, Prestations Haut de Gamme, Avis clients et Formulaire de devis' },
        { en: 'Floating WhatsApp quick-contact action, direct reservation button, and responsive mobile drawer navigation', fr: 'Bouton WhatsApp flottant, bouton Réserver direct et menu mobile responsive' },
        { en: 'Schema.org LocalBusiness JSON-LD, Open Graph metadata, and bilingual French/Arabic regional SEO targeting', fr: 'Données structurées LocalBusiness JSON-LD, balises Open Graph et SEO local Tanger en français et arabe' }
      ],
      responsibilities: [
        { en: 'Designed and developed the full responsive showcase website in HTML5, CSS3, and vanilla JavaScript', fr: 'Conception et développement complet du site vitrine responsive en HTML5, CSS3 et JavaScript' },
        { en: 'Implemented smooth animations, mobile navigation drawer, active scroll tracking, and event inquiry UI', fr: 'Implémentation des animations fluides, menu mobile, suivi de section active et formulaire de devis' },
        { en: 'Configured local SEO structured data (LocalBusiness schema) and Open Graph social sharing metadata', fr: 'Configuration du SEO local (schéma LocalBusiness) et des métadonnées Open Graph' }
      ],
      challenges: [
        {
          challenge: { en: 'Balancing rich palace photography and visual elegance with smooth performance on mobile devices', fr: 'Concilier visuels événementiels riches et fluidité sur smartphones' },
          solution: { en: 'Built lightweight vanilla CSS/JS interactions without heavy frameworks and structured a clean mobile header and responsive card grid.', fr: 'Interactions légères en CSS/JS natif sans framework lourd avec en-tête mobile dédié et grille responsive.' }
        },
        {
          challenge: { en: 'Making event booking frictionless for Tangier clients browsing on mobile', fr: 'Rendre la prise de contact immédiate pour les clients naviguant sur mobile à Tanger' },
          solution: { en: 'Combined an itemized event quote form (event date & guest count) with persistent floating WhatsApp and direct call reservation actions.', fr: 'Combinaison d’un formulaire devis dédié (date et nombre d’invités) avec un accès permanent WhatsApp et appel direct.' }
        }
      ],
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Local SEO (Schema.org)', 'Responsive UI', 'WhatsApp Integration'],
      cover: () => 'assets/projects/traiteur-al-akhawin.jpg',
      screenshots: () => [
        { src: 'assets/projects/traiteur-al-akhawin.jpg', caption: { en: 'Hero Section — “L’Art de Recevoir à la Marocaine” & Floating Pill Navigation', fr: 'Section Accueil — « L’Art de Recevoir à la Marocaine » & navigation flottante' }, kind: 'ui' },
        { src: 'assets/projects/traiteur-al-akhawin-about.png', caption: { en: 'Brand Story — “Notre Histoire · Une Tradition Marocaine”', fr: 'Section À propos — « Notre Histoire · Une Tradition Marocaine »' }, kind: 'ui' },
        { src: 'assets/projects/traiteur-al-akhawin-services.png', caption: { en: 'Services Showcase — Weddings, Private Receptions & Luxury Buffets', fr: 'Prestations Haut de Gamme — Mariages, Réceptions & Buffets' }, kind: 'ui' },
        { src: 'assets/projects/traiteur-al-akhawin-contact.png', caption: { en: 'Event Quote & Contact Section (Event Date, Guest Count & WhatsApp CTA)', fr: 'Section Contact & Demande de devis (Date, invités & accès WhatsApp)' }, kind: 'ui' },
        { src: 'assets/projects/traiteur-al-akhawin-mobile.png', caption: { en: 'Responsive Mobile Interface (390px)', fr: 'Interface mobile responsive (390px)' }, kind: 'mobile' }
      ]
    },

    // =========================================================================
    // 10 — CARIVO (Additional Project)
    // =========================================================================
    {
      slug: 'carivo',
      num: '10',
      featured: false,
      isConcept: true,
      title: 'CARIVO',
      categories: ['erp', 'web'],
      categoryLabel: { en: 'Business Management App', fr: 'Application de gestion métier' },
      role: { en: 'Full-Stack Developer', fr: 'Développeur Full-Stack' },
      duration: null,
      teamSize: null,
      statusBadge: { en: 'Fleet & Rental App', fr: 'Location de véhicules' },
      cardDesc: {
        en: 'Car rental management application centralizing fleet availability, client bookings, rental contracts, and status tracking.',
        fr: 'Application de location de véhicules centralisant la disponibilité de la flotte, les réservations et les contrats clients.'
      },
      shortDesc: {
        en: 'Car rental management application centralizing fleet availability, client bookings, rental contracts, and operational follow-up.',
        fr: 'Application de gestion de location de véhicules centralisant la disponibilité de la flotte, les réservations clients, les contrats et le suivi opérationnel.'
      },
      overview: {
        en: 'CARIVO is a business management application built for car rental agencies to replace manual contract sheets and scattered calendars. It helps staff monitor vehicle status, track active bookings, store customer records, and generate structured rental contract documents.',
        fr: 'CARIVO est une application de gestion conçue pour les agences de location de voitures afin de remplacer les suivis manuels. Elle permet de contrôler l’état de la flotte, suivre les réservations en cours, gérer les dossiers clients et éditer les contrats de location.'
      },
      requirements: [
        { en: 'Provide immediate visibility into available, rented, and maintenance vehicles', fr: 'Offrir une visibilité immédiate sur les véhicules disponibles, loués ou en entretien' },
        { en: 'Track customer bookings, rental dates, and contract documentation centrally', fr: 'Centraliser les réservations clients, périodes de location et documents contractuels' },
        { en: 'Protect agency records with role-based access and structured database storage', fr: 'Sécuriser les données d’agence via une gestion des accès et une base structurée' }
      ],
      functionalities: [
        { en: 'Vehicle fleet directory with live status indicators (Available, Rented, Maintenance)', fr: 'Répertoire de la flotte avec statuts en temps réel (Disponible, Loué, Entretien)' },
        { en: 'Booking schedule, customer dossiers, and rental contract tracking', fr: 'Planning des réservations, dossiers clients et suivi des contrats de location' },
        { en: 'Printable contract summaries and operational overview dashboard', fr: 'Synthèses de contrats imprimables et tableau de suivi opérationnel' }
      ],
      responsibilities: [
        { en: 'Designed the relational database schema for vehicles, clients, bookings, and contracts', fr: 'Conception de la base relationnelle (véhicules, clients, réservations, contrats)' },
        { en: 'Built the business logic, booking workflow, and operational management UI', fr: 'Développement de la logique métier, du suivi des réservations et de l’interface de gestion' }
      ],
      challenges: [
        {
          challenge: { en: 'Preventing double-booking of vehicles across overlapping rental periods', fr: 'Éviter les doubles réservations de véhicules sur des périodes qui se chevauchent' },
          solution: { en: 'Implemented date-range availability checks linked directly to vehicle status records before confirming new contracts.', fr: 'Mise en place de contrôles de disponibilité par plage de dates liés à l’état des véhicules avant validation.' }
        }
      ],
      technologies: ['Business Software', 'SQL Database', 'Web Application', 'Role-Based Access', 'PDF Exports'],
      cover: () => 'assets/projects/carivo.png',
      screenshots: () => [
        { src: 'assets/projects/carivo.png', caption: { en: 'CARIVO Fleet Availability & Rental Contracts View (Illustrative Concept Mockup)', fr: 'Interface flotte et contrats de location CARIVO (Maquette illustrative)' }, kind: 'mockup' }
      ]
    },

    // =========================================================================
    // 11 — STOKI (Additional Project — Inventory & Desktop/Business ERP)
    // =========================================================================
    {
      slug: 'stoki',
      num: '11',
      featured: false,
      isConcept: true,
      title: 'Stoki',
      categories: ['erp', 'desktop'],
      categoryLabel: { en: 'Desktop Inventory Software', fr: 'Logiciel Desktop de Stock' },
      role: { en: 'Software Developer', fr: 'Développeur Logiciel' },
      duration: null,
      teamSize: null,
      statusBadge: { en: 'Inventory & Transfers', fr: 'Inventaire & Transferts' },
      cardDesc: {
        en: 'Daily inventory counting and inter-warehouse stock transfer software with movement traceability and PDF/Excel ledgers.',
        fr: 'Logiciel d’inventaire quotidien et de transferts de stock entre dépôts avec traçabilité complète et exports PDF/Excel.'
      },
      shortDesc: {
        en: 'Daily inventory control and inter-warehouse stock transfer software built for fast counting, stock movement traceability, and structured reporting.',
        fr: 'Logiciel d’inventaire quotidien et de transferts de stock entre dépôts conçu pour des comptages rapides, la traçabilité des mouvements et le reporting structuré.'
      },
      overview: {
        en: 'Stoki streamlines daily inventory verification and inter-depot stock transfers. Built for operational speed and accuracy, it helps teams reconcile daily counts, track items moving between central warehouses and branches, flag low-stock thresholds, and export clean inventory ledgers.',
        fr: 'Stoki simplifie l’inventaire quotidien et les transferts de marchandises entre dépôts. Pensé pour la rapidité opérationnelle, il aide les équipes à rapprocher les comptages journaliers, suivre les transferts entre entrepôt central et points de vente, alerter sur les seuils bas et exporter des états de stock propres.'
      },
      requirements: [
        { en: 'Record daily inventory counts quickly with clear variance visibility', fr: 'Enregistrer rapidement les inventaires quotidiens avec visibilité sur les écarts' },
        { en: 'Trace every stock transfer between source warehouse and destination branch', fr: 'Tracer chaque transfert de stock entre dépôt d’origine et destination' },
        { en: 'Support structured database storage and exportable PDF/Excel stock reports', fr: 'Assurer un stockage relationnel fiable et des exports PDF/Excel exploitables' }
      ],
      functionalities: [
        { en: 'Daily inventory counting workflow and discrepancy tracking', fr: 'Saisie d’inventaire quotidien et suivi des écarts de stock' },
        { en: 'Inter-warehouse transfer slips with source, destination, and validation status', fr: 'Bons de transfert inter-dépôts avec origine, destination et statut de validation' },
        { en: 'Low-stock alerts, role-based access control, and PDF/Excel stock exports', fr: 'Alertes de stock faible, gestion des accès et exports PDF/Excel' }
      ],
      responsibilities: [
        { en: 'Designed relational stock and transfer tables for accurate movement history', fr: 'Conception des tables relationnelles de stock et d’historique des transferts' },
        { en: 'Implemented business rules, inventory reconciliation views, and export utilities', fr: 'Développement des règles métier, écrans d’inventaire et outils d’export' }
      ],
      challenges: [
        {
          challenge: { en: 'Maintaining exact stock balances during frequent inter-depot transfers', fr: 'Maintenir l’exactitude des soldes lors de transferts inter-dépôts fréquents' },
          solution: { en: 'Modeled stock adjustments as explicit transactional ledger entries linking outbound and inbound depot records.', fr: 'Modélisation des mouvements sous forme d’écritures transactionnelles reliant sorties et entrées entre dépôts.' }
        }
      ],
      technologies: ['C# / .NET', 'SQL Database', 'Inventory Management', 'Stock Transfers', 'Excel & PDF Exports'],
      cover: () => 'assets/projects/stoki.png',
      screenshots: () => [
        { src: 'assets/projects/stoki.png', caption: { en: 'Stoki Daily Inventory & Inter-Depot Transfers Console (Illustrative Concept Mockup)', fr: 'Console d’inventaire quotidien & transferts Stoki (Maquette illustrative)' }, kind: 'mockup' }
      ]
    },

    // =========================================================================
    // 12 — GESTION DES OPTIQUES (Verified Local PHP MVC Project: OptiqueWebApp)
    // =========================================================================
    {
      slug: 'gestion-des-optiques',
      num: '12',
      featured: false,
      isConcept: true,
      title: 'Gestion des Optiques',
      categories: ['erp', 'web'],
      categoryLabel: { en: 'Optical Clinic Web App', fr: 'Application Web Optique' },
      role: { en: 'Full-Stack PHP Developer', fr: 'Développeur Full-Stack PHP' },
      duration: null,
      teamSize: null,
      statusBadge: { en: 'PHP MVC Web App', fr: 'Application PHP MVC' },
      cardDesc: {
        en: 'PHP MVC & MySQL management system for optical practices covering patient dossiers, consultations, payments, and frame/lens stock.',
        fr: 'Application PHP MVC & MySQL pour cabinets d’optique : dossiers patients, consultations, suivi des paiements et gestion du stock.'
      },
      shortDesc: {
        en: 'Structured PHP MVC and MySQL web application built for optical practices, uniting patient records, optical consultations, payment balances, and frame/lens inventory with role-based authentication.',
        fr: 'Application web structurée en PHP MVC et MySQL conçue pour les cabinets d’optique, réunissant dossiers patients, consultations optiques, suivi des paiements et gestion du stock de montures et verres.'
      },
      overview: {
        en: 'Gestion des Optiques is a custom PHP MVC web application backed by MySQL designed to streamline daily operations in an optical practice. Organized into clear Controllers, Models, and role-dedicated Views (Assistant & Administrator), it centralizes patient files, client records, optical consultation measurements, deposits/balances, and frame & lens stock tracking.',
        fr: 'Gestion des Optiques est une application web sur mesure en architecture PHP MVC avec base MySQL conçue pour structurer le quotidien d’un cabinet d’optique. Organisée en contrôleurs, modèles et vues par rôle (Assistante & Administrateur), elle centralise les dossiers patients, les clients, les consultations optiques, les encaissements/reliquats et le suivi du stock de montures et verres.'
      },
      requirements: [
        { en: 'Centralize patient dossiers, client information, and historical optical prescriptions cleanly', fr: 'Centraliser les dossiers patients, fiches clients et historiques de prescriptions optiques' },
        { en: 'Track partial deposits, settled payments, and remaining balances for every optical order', fr: 'Suivre les acomptes, paiements soldés et reliquats pour chaque commande optique' },
        { en: 'Maintain real-time visibility over optical frames, lenses, and accessories inventory', fr: 'Assurer un suivi clair du stock de montures, verres correcteurs et accessoires' },
        { en: 'Separate staff access cleanly through session-based authentication and role-specific workspaces', fr: 'Cloisonner les accès grâce à une authentification par session et des espaces dédiés par rôle' }
      ],
      functionalities: [
        { en: 'Session-based authentication portal routing staff into dedicated Assistant and Admin workspaces', fr: 'Portail de connexion par session orientant l’équipe vers les espaces Assistante et Administrateur' },
        { en: 'Patient and client directory (PatientController & Model) with full consultation history', fr: 'Gestion des dossiers patients et clients (PatientController & Model) avec historique complet' },
        { en: 'Optical consultations module (ConsultationController) recording OD/OG visual measurements', fr: 'Module de consultations optiques (ConsultationController) enregistrant les mesures OD/OG' },
        { en: 'Payment management (PaiementController) tracking deposits, payments, and pending balances', fr: 'Suivi des paiements (PaiementController) gérant acomptes, règlements et soldes restants' },
        { en: 'Dedicated optical stock view monitoring available frames, lenses, and stock quantities', fr: 'Vue stock dédiée au suivi des montures, verres et disponibilités en magasin' }
      ],
      responsibilities: [
        { en: 'Structured the custom PHP MVC architecture (Controllers, Models, Views, and Database connection layer)', fr: 'Structuration de l’architecture PHP MVC (Contrôleurs, Modèles, Vues et couche d’accès MySQL)' },
        { en: 'Designed the relational MySQL tables linking patients, consultations, payments, and optical inventory', fr: 'Conception du schéma relationnel MySQL reliant patients, consultations, paiements et stock' },
        { en: 'Developed the authentication screen, assistant sidebar navigation, and operational CRUD interfaces', fr: 'Développement de l’écran de connexion, de la navigation assistante et des écrans CRUD métier' }
      ],
      challenges: [
        {
          challenge: { en: 'Keeping patient consultations, payment installments, and frame stock consistent in a custom PHP codebase', fr: 'Maintenir la cohérence entre consultations, acomptes et stock dans une base PHP sur mesure' },
          solution: { en: 'Separated business logic into dedicated MVC Controllers and Models (Patient, Consultation, Paiement) sharing a centralized database connection.', fr: 'Découpage propre en contrôleurs et modèles MVC dédiés (Patient, Consultation, Paiement) reposant sur une connexion MySQL centralisée.' }
        },
        {
          challenge: { en: 'Protecting sensitive medical and payment information from unauthorized views', fr: 'Protéger la confidentialité des dossiers patients et données financières' },
          solution: { en: 'Enforced server-side PHP session checks on every view and isolated administrative functions from daily assistant screens.', fr: 'Vérification systématique des sessions PHP côté serveur et séparation entre écrans d’administration et espace assistante.' }
        }
      ],
      technologies: ['PHP', 'MySQL', 'MVC Architecture', 'HTML5', 'CSS3', 'Patient Records', 'Payment Tracking'],
      cover: () => 'assets/projects/gestion-optiques-dashboard.png',
      screenshots: () => [
        { src: 'assets/projects/gestion-optiques-dashboard.png', caption: { en: 'Assistant Operational Workspace — Patients, Consultations, Payments & Stock (Illustrative Concept Mockup)', fr: 'Espace Assistante — Dossiers patients, consultations, paiements & stock (Maquette illustrative)' }, kind: 'mockup' },
        { src: 'assets/projects/gestion-optiques-login.png', caption: { en: 'Staff Authentication Portal — OptiqueWebApp Login Screen', fr: 'Portail d’authentification — Écran de connexion OptiqueWebApp' }, kind: 'ui' }
      ]
    }
  ]
};
