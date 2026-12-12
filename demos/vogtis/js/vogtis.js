'use strict';

(() => {
  const { esc, getInitialLang, toast, mountDemoBanner } = window.DemoUtils;
  const STORAGE_KEY = 'vogtis_demo';

  let lang = getInitialLang('en');
  const t = (en, fr) => (lang === 'fr' ? fr : en);

  // =========================================================================
  // DATA CATALOG (9 Services, Solutions, Sample Architectures, FAQs)
  // No invented certifications, partnerships, testimonials or fake metrics.
  // =========================================================================
  const SERVICES = [
    {
      id: 'custom-software',
      cat: 'software',
      icon: '<svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
      title: ['Custom Software Development', 'Développement Logiciel Sur Mesure'],
      short: ['Tailored web and desktop applications built around your exact operational workflows.', 'Applications web et desktop conçues exactement autour de vos processus métier.'],
      deliverables: [
        ['Requirements analysis & functional specification', 'Analyse des besoins et cahier des charges fonctionnel'],
        ['Role-based access, reporting & audit trails', 'Gestion des rôles, tableaux de bord et traçabilité'],
        ['Relational database design & API integration', 'Architecture base de données et intégrations API']
      ]
    },
    {
      id: 'website',
      cat: 'web',
      icon: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
      title: ['Website Development', 'Création de Sites Web'],
      short: ['Fast, accessible corporate websites designed to clarify your offering and generate inquiries.', 'Sites corporate rapides et accessibles pour clarifier votre offre et faciliter la prise de contact.'],
      deliverables: [
        ['Responsive UI/UX across mobile, tablet, and desktop', 'Design responsive sur mobile, tablette et ordinateur'],
        ['Multilingual EN / FR architecture & technical SEO', 'Architecture multilingue EN / FR et SEO technique'],
        ['Clean static or CMS-backed deployment', 'Déploiement rapide statique ou administrable']
      ]
    },
    {
      id: 'ecommerce',
      cat: 'web',
      icon: '<svg viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
      title: ['E-commerce Platforms', 'Plateformes E-commerce'],
      short: ['Online stores with product variations, promotional timers, smart search, and order workflows.', 'Boutiques en ligne avec variantes produits, promotions, recherche intelligente et suivi des commandes.'],
      deliverables: [
        ['Catalog, stock rules & multi-variant management', 'Gestion du catalogue, des stocks et des variantes'],
        ['Guest checkout, PDF order sheets & WhatsApp flows', 'Commande invité, bons PDF et flux WhatsApp'],
        ['Integrated administration & sales dashboard', 'Tableau de bord d’administration intégré']
      ]
    },
    {
      id: 'erp',
      cat: 'erp',
      icon: '<svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',
      title: ['ERP Integration', 'Intégration ERP'],
      short: ['Configure and connect purchasing, sales, inventory, invoicing, and HR in one unified platform.', 'Configurez et reliez achats, ventes, stocks, facturation et RH dans un système unifié.'],
      deliverables: [
        ['Odoo & modular ERP configuration tailored to teams', 'Paramétrage Odoo et ERP modulaire adapté aux équipes'],
        ['Approval chains for quotes, orders & credit notes', 'Circuits de validation devis, factures et avoirs'],
        ['Cross-department data synchronization', 'Synchronisation des flux inter-services']
      ]
    },
    {
      id: 'business-mgmt',
      cat: 'erp',
      icon: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
      title: ['Business Management Solutions', 'Solutions de Gestion Métier'],
      short: ['Dedicated systems for invoicing, inventory transfers, fleet operations, or school administration.', 'Systèmes dédiés à la facturation, gestion de stock, location ou gestion scolaire.'],
      deliverables: [
        ['Centralized records with exportable PDF/Excel reports', 'Données centralisées et exports PDF/Excel'],
        ['Multi-entity or multi-branch access separation', 'Séparation multi-sociétés ou multi-agences'],
        ['Operational KPIs and management dashboards', 'Indicateurs opérationnels et tableaux de pilotage']
      ]
    },
    {
      id: 'migration',
      cat: 'infra',
      icon: '<svg viewBox="0 0 24 24"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
      title: ['Software Migration', 'Migration Logicielle & Données'],
      short: ['Transition safely from spreadsheets or legacy tools to modern databases with zero data loss.', 'Passez en sécurité de tableurs ou logiciels anciens vers une base moderne sans perte de données.'],
      deliverables: [
        ['Legacy data auditing, cleansing & field mapping', 'Audit, nettoyage et correspondance des données existantes'],
        ['Sandbox trial migration & team verification', 'Migration de test et validation avec vos équipes'],
        ['Controlled cutover plan to minimize downtime', 'Plan de bascule maîtrisé pour limiter les interruptions']
      ]
    },
    {
      id: 'deployment',
      cat: 'infra',
      icon: '<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>',
      title: ['Production Deployment', 'Déploiement en Production'],
      short: ['Structured server setup, SSL, database configuration, and reliable hosting on VPS or shared servers.', 'Configuration serveur, SSL, base de données et mise en ligne fiable sur VPS Linux ou hébergement mutualisé.'],
      deliverables: [
        ['Linux VPS, Docker or shared hosting setup', 'Installation VPS Linux, Docker ou hébergement mutualisé'],
        ['Backup routines, SSL certificates & environment hardening', 'Sauvegardes, certificats SSL et sécurisation'],
        ['Post-launch monitoring and performance checks', 'Vérifications post-lancement et suivi de performance']
      ]
    },
    {
      id: 'support',
      cat: 'support',
      icon: '<svg viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
      title: ['Technical Support', 'Support Technique & Maintenance'],
      short: ['Responsive troubleshooting, bug resolution, SQL optimization, and ongoing software maintenance.', 'Assistance réactive, résolution d’anomalies, optimisation SQL et maintenance évolutive.'],
      deliverables: [
        ['Structured defect investigation & resolution', 'Diagnostic et correction structurée des anomalies'],
        ['Database query tuning & reliability improvements', 'Optimisation des requêtes SQL et fiabilisation'],
        ['Feature enhancements as business needs evolve', 'Évolutions fonctionnelles selon la croissance métier']
      ]
    },
    {
      id: 'training',
      cat: 'support',
      icon: '<svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
      title: ['User Training', 'Formation des Utilisateurs'],
      short: ['Hands-on demonstrations and onboarding sessions so every team member adopts new software smoothly.', 'Démonstrations pratiques et sessions d’accompagnement pour assurer l’adoption par vos équipes.'],
      deliverables: [
        ['Role-specific workshops (admin, sales, stock, staff)', 'Ateliers pratiques par rôle (admin, ventes, stock, équipes)'],
        ['Clear operational guides & quick reference sheets', 'Guides opérationnels clairs et fiches pratiques'],
        ['Assisted launch period for real-world questions', 'Accompagnement au démarrage sur les cas réels']
      ]
    }
  ];

  const SOLUTIONS = [
    {
      cat: 'erp',
      badge: ['ERP & Operations', 'ERP & Opérations'],
      title: ['Unified Commercial & Stock ERP', 'ERP Commercial & Gestion de Stock'],
      desc: ['Connect purchasing, sales quotations, invoicing, and multi-warehouse stock in a single source of truth.', 'Reliez achats, devis, facturation et stocks multi-dépôts dans une seule plateforme centralisée.'],
      points: [
        ['Quote approval workflow before invoicing', 'Validation des devis avant facturation'],
        ['Real-time inventory tracking by depot', 'Suivi temps réel des stocks par dépôt'],
        ['Credit note traceability & PDF exports', 'Traçabilité des avoirs et exports PDF']
      ],
      preselect: ['erp', 'business-mgmt', 'training']
    },
    {
      cat: 'web',
      badge: ['Digital Commerce', 'Commerce Digital'],
      title: ['High-Conversion E-commerce Storefront', 'Boutique E-commerce Moderne'],
      desc: ['Launch an online store designed for fast mobile browsing, variant selection, promotions, and clean order management.', 'Lancez une boutique pensée pour le mobile, la sélection de variantes, les promotions et le suivi des commandes.'],
      points: [
        ['Smart product search & multi-filter catalog', 'Recherche intelligente et catalogue filtrable'],
        ['Timed flash promotions & discount rules', 'Ventes flash minutées et règles de remise'],
        ['Admin portal for stock, orders & pricing', 'Espace admin produits, stocks et commandes']
      ],
      preselect: ['ecommerce', 'website', 'deployment']
    },
    {
      cat: 'software',
      badge: ['Custom Engineering', 'Ingénierie Sur Mesure'],
      title: ['Tailored Business Web & Desktop Apps', 'Applications Métier Web & Desktop'],
      desc: ['Replace repetitive spreadsheets with a reliable application modeled around your exact business rules.', 'Remplacez les fichiers dispersés par une application fiable conçue autour de vos règles métier.'],
      points: [
        ['Custom role-based portals (Admin, Staff, Client)', 'Portails multi-rôles (Admin, Équipe, Client)'],
        ['Automated PDF documents & analytics charts', 'Documents PDF automatisés et tableaux analytiques'],
        ['Clean relational database architecture', 'Architecture relationnelle robuste']
      ],
      preselect: ['custom-software', 'business-mgmt', 'support']
    },
    {
      cat: 'infra',
      badge: ['Transition & Cloud', 'Transition & Déploiement'],
      title: ['Zero-Stress System Migration & Launch', 'Migration & Mise en Production Maîtrisée'],
      desc: ['Move existing records from legacy software or Excel files into a structured production system without disrupting daily work.', 'Transférez vos données existantes vers un système structuré sans bloquer votre activité quotidienne.'],
      points: [
        ['Data mapping, cleaning & trial import', 'Correspondance, nettoyage et import de test'],
        ['Production server & backup configuration', 'Configuration serveur de production et sauvegardes'],
        ['Guided launch & hands-on user onboarding', 'Lancement accompagné et formation des équipes']
      ],
      preselect: ['migration', 'deployment', 'training']
    },
    {
      cat: 'erp',
      badge: ['Education & Institutions', 'Éducation & Établissements'],
      title: ['Institutional Management Portal', 'Portail de Gestion d’Établissement'],
      desc: ['Centralize student/member directories, schedules, attendance, evaluations, and printable ID documents.', 'Centralisez dossiers, emplois du temps, présences, évaluations et documents officiels imprimables.'],
      points: [
        ['Synchronized multi-role access spaces', 'Espaces multi-rôles synchronisés en direct'],
        ['Timetable conflict detection', 'Détection des conflits d’emploi du temps'],
        ['Printable PDF reports & QR verification cards', 'Rapports PDF et cartes à vérification QR']
      ],
      preselect: ['custom-software', 'erp', 'training']
    },
    {
      cat: 'support',
      badge: ['Continuity', 'Continuité'],
      title: ['Ongoing Support & Optimization', 'Support Continu & Optimisation'],
      desc: ['Keep production applications fast, secure, and aligned with new business requirements over time.', 'Maintenez vos applications rapides, fiables et évolutives face à vos nouveaux besoins métier.'],
      points: [
        ['SQL query profiling & bottleneck fixes', 'Optimisation des requêtes SQL et performances'],
        ['Preventive updates & bug resolution', 'Mises à jour préventives et corrections'],
        ['New team member refresher training', 'Sessions de formation pour nouveaux utilisateurs']
      ],
      preselect: ['support', 'deployment', 'training']
    }
  ];

  const SAMPLE_CASES = [
    {
      sector: ['Distribution & Retail (Sample Architecture)', 'Distribution & Négoce (Architecture type)'],
      title: ['Multi-Depot ERP & Invoicing Platform', 'Plateforme ERP & Facturation Multi-Dépôts'],
      desc: ['Example blueprint showing how purchasing, warehouse inventory, quote approval, and invoicing connect under role-based permissions.', 'Exemple d’architecture illustrant la connexion entre achats, stocks multi-dépôts, validation des devis et facturation.'],
      tags: ['ERP', 'SQL', 'Approval Workflow', 'PDF']
    },
    {
      sector: ['Retail Commerce (Sample Architecture)', 'Commerce en Ligne (Architecture type)'],
      title: ['Direct-to-Customer Catalog & WhatsApp Checkout', 'Catalogue E-commerce & Commande Rapide'],
      desc: ['Example commerce architecture combining variant catalogs, automated flash sales, itemized PDF order sheets, and an integrated admin console.', 'Exemple combinant catalogue à variantes, ventes flash automatisées, bons de commande PDF illustrés et console d’administration.'],
      tags: ['E-commerce', 'Catalog', 'PDF Orders', 'Admin']
    },
    {
      sector: ['Education Sector (Sample Architecture)', 'Secteur Éducatif (Architecture type)'],
      title: ['Multi-Portal School Management Suite', 'Suite de Gestion Scolaire Multi-Portails'],
      desc: ['Example institutional platform synchronizing Administration, Teachers, Students, and Parents with timetables, grading, and QR student cards.', 'Exemple de plateforme synchronisant Administration, Enseignants, Élèves et Parents avec emplois du temps, notes et cartes QR.'],
      tags: ['RBAC', 'Timetables', 'QR Cards', 'Analytics']
    }
  ];

  const FAQS = [
    {
      q: ['How does the VOGTIS project scoping process work?', 'Comment se déroule le cadrage d’un projet ?'],
      a: ['We begin by mapping your current workflows and pain points, defining a clear scope and deliverables, validating prototypes early, and planning deployment and user training before go-live.', 'Nous commençons par cartographier vos processus actuels, définir un périmètre et des livrables clairs, valider les écrans clés tôt, puis planifier le déploiement et la formation avant la mise en production.']
    },
    {
      q: ['Can you migrate data from Excel files or legacy software?', 'Pouvez-vous migrer des données depuis Excel ou un ancien logiciel ?'],
      a: ['Yes. Every migration follows a structured cycle: audit of source files, field mapping, data cleansing, test import into a staging environment for team validation, and final cutover.', 'Oui. Chaque migration suit un cycle structuré : audit des fichiers sources, correspondance des champs, nettoyage, import de test validé avec votre équipe, puis bascule finale.']
    },
    {
      q: ['Do you provide training after deploying an ERP or web application?', 'Assurez-vous la formation après le déploiement d’un ERP ou d’une application ?'],
      a: ['Yes. Role-based training sessions and practical user guides are built into delivery so administrators, sales staff, and operators are comfortable from day one.', 'Oui. Des sessions de formation par rôle et des guides pratiques sont intégrés au projet afin que chaque utilisateur soit autonome dès le lancement.']
    },
    {
      q: ['Is this quotation generator connected to a real company?', 'Ce générateur de devis est-il connecté à une entreprise réelle ?'],
      a: ['No. This is an interactive portfolio demonstration created by Adham Taha using fictional sample data. All briefs and PDFs are generated locally in your browser.', 'Non. Il s’agit d’une démonstration interactive réalisée par Adham Taha avec des données fictives. Les briefs et PDF sont générés localement dans votre navigateur.']
    }
  ];

  const PROJECT_TYPES = [
    { id: 'new-build', label: ['New Application / Website', 'Nouvelle Application / Site'], desc: ['Build a solution from scratch', 'Créer une solution à partir de zéro'] },
    { id: 'erp-rollout', label: ['ERP Implementation', 'Implémentation ERP'], desc: ['Configure modules & company workflows', 'Paramétrer modules et processus'] },
    { id: 'redesign', label: ['Modernization / Redesign', 'Refonte / Modernisation'], desc: ['Upgrade an existing system or site', 'Moderniser un outil ou site existant'] },
    { id: 'migration-opt', label: ['Migration & Optimization', 'Migration & Optimisation'], desc: ['Move data and improve reliability', 'Migrer les données et fiabiliser'] }
  ];

  // =========================================================================
  // PERSISTENT STATE (vogtis_demo)
  // =========================================================================
  function defaultState() {
    return {
      solutionFilter: 'all',
      wizardStep: 1,
      draft: {
        services: ['custom-software', 'erp'],
        projectType: 'erp-rollout',
        companyName: '',
        contactName: '',
        email: '',
        teamSize: '10-25',
        timeline: '1-3m',
        budgetBand: 'medium',
        notes: ''
      },
      savedBriefs: [],
      inquiries: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return { ...defaultState(), ...parsed, draft: { ...defaultState().draft, ...(parsed.draft || {}) } };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  // =========================================================================
  // PDF GENERATION (jsPDF)
  // =========================================================================
  function downloadBriefPdf(brief) {
    const jsPDF = window.jspdf?.jsPDF;
    if (!jsPDF) {
      toast(t('PDF library unavailable.', 'Bibliothèque PDF indisponible.'), 'error');
      return;
    }
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const pageW = 210;

    // Header band
    doc.setFillColor(7, 19, 43);
    doc.rect(0, 0, pageW, 38, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.text('VOGTIS', 18, 18);
    doc.setFontSize(10);
    doc.setTextColor(125, 211, 252);
    doc.text(t('PROJECT BRIEF & QUOTATION SUMMARY (DEMO)', 'CAHIER DES CHARGES & SYNTHÈSE DE DEVIS (DÉMO)'), 18, 27);
    doc.setTextColor(203, 213, 225);
    doc.setFont('helvetica', 'normal');
    doc.text(`Ref: ${brief.ref}`, pageW - 18, 18, { align: 'right' });
    doc.text(`${t('Date', 'Date')}: ${brief.date}`, pageW - 18, 26, { align: 'right' });

    // Demo notice box
    doc.setFillColor(239, 246, 255);
    doc.setDrawColor(191, 219, 254);
    doc.roundedRect(18, 45, pageW - 36, 12, 2, 2, 'FD');
    doc.setTextColor(30, 64, 175);
    doc.setFontSize(9);
    doc.text(
      t('Interactive Portfolio Demo by Adham Taha — Sample brief generated locally. No real inquiry was transmitted.',
        'Démo Interactive Portfolio Adham Taha — Brief généré localement. Aucune demande réelle envoyée.'),
      22, 52.5
    );

    let y = 68;
    const sectionHeading = label => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(37, 99, 235);
      doc.text(label.toUpperCase(), 18, y);
      doc.setDrawColor(219, 228, 245);
      doc.line(18, y + 2, pageW - 18, y + 2);
      y += 9;
    };

    sectionHeading(t('1. Organization & Scope Overview', '1. Organisation & Cadrage'));
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    const ptObj = PROJECT_TYPES.find(p => p.id === brief.projectType) || PROJECT_TYPES[0];
    const rows = [
      [t('Organization', 'Organisation'), brief.companyName || t('Sample Company', 'Entreprise exemple')],
      [t('Contact Person', 'Interlocuteur'), brief.contactName || t('Project Sponsor', 'Responsable projet')],
      [t('Email', 'E-mail'), brief.email || 'contact@example-demo.local'],
      [t('Project Type', 'Type de projet'), t(...ptObj.label)],
      [t('Team / Users', 'Équipe / Utilisateurs'), brief.teamSize],
      [t('Target Timeline', 'Horizon souhaité'), timelineLabel(brief.timeline)],
      [t('Indicative Scope Tier', 'Envergure indicative'), budgetLabel(brief.budgetBand)]
    ];
    rows.forEach(([k, v]) => {
      doc.setFont('helvetica', 'bold');
      doc.text(`${k}:`, 18, y);
      doc.setFont('helvetica', 'normal');
      doc.text(String(v), 70, y);
      y += 6.5;
    });

    y += 5;
    sectionHeading(t('2. Selected Services & Deliverables', '2. Services Sélectionnés & Livrables'));
    const chosenSvcs = SERVICES.filter(s => brief.services.includes(s.id));
    chosenSvcs.forEach(s => {
      if (y > 250) { doc.addPage(); y = 22; }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(7, 19, 43);
      doc.text(`• ${t(...s.title)}`, 18, y);
      y += 5.5;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(71, 85, 105);
      s.deliverables.forEach(d => {
        doc.text(`   - ${t(...d)}`, 22, y);
        y += 5;
      });
      y += 2;
    });

    if (brief.notes && brief.notes.trim()) {
      y += 3;
      if (y > 245) { doc.addPage(); y = 22; }
      sectionHeading(t('3. Functional Notes & Objectives', '3. Besoins & Objectifs Spécifiques'));
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      const wrapped = doc.splitTextToSize(brief.notes.trim(), pageW - 36);
      doc.text(wrapped, 18, y);
      y += wrapped.length * 5.2 + 6;
    }

    // Footer
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text('VOGTIS Interactive Demo · Built by Adham Taha (Full-Stack Developer, Tangier)', 18, 286);
    doc.save(`${brief.ref}.pdf`);
    toast(t(`Downloaded ${brief.ref}.pdf`, `${brief.ref}.pdf téléchargé`), 'success');
  }

  function timelineLabel(code) {
    const map = {
      'asap': t('Under 1 month', 'Moins d’1 mois'),
      '1-3m': t('1 to 3 months', '1 à 3 mois'),
      '3-6m': t('3 to 6 months', '3 à 6 mois'),
      'flexible': t('Flexible / Phased', 'Flexible / Par phases')
    };
    return map[code] || code;
  }

  function budgetLabel(code) {
    const map = {
      'starter': t('Focused Scope (Website / Single Module)', 'Périmètre ciblé (Site / Module unique)'),
      'medium': t('Standard Business Project (Web App / E-commerce)', 'Projet métier standard (App Web / E-commerce)'),
      'enterprise': t('Comprehensive Suite (ERP + Migration + Training)', 'Suite complète (ERP + Migration + Formation)')
    };
    return map[code] || code;
  }

  // =========================================================================
  // RENDERING
  // =========================================================================
  function renderBanner() {
    mountDemoBanner({
      container: document.getElementById('demo-banner'),
      lang,
      onLangToggle: next => {
        lang = next;
        document.documentElement.lang = lang;
        renderAll();
      },
      onReset: () => {
        state = defaultState();
        saveState();
        renderAll();
        toast(t('VOGTIS demo data restored.', 'Données de la démo VOGTIS réinitialisées.'), 'success');
      }
    });
  }

  function renderHeaderFooter() {
    const navItems = [
      ['#home', t('Home', 'Accueil')],
      ['#about', t('About', 'À propos')],
      ['#solutions', t('Solutions', 'Solutions')],
      ['#services', t('Services', 'Services')],
      ['#examples', t('Projects', 'Exemples')],
      ['#faq', 'FAQ'],
      ['#contact', t('Contact', 'Contact')]
    ];
    document.getElementById('v-nav').innerHTML = navItems.map(([href, label]) =>
      `<a href="${href}">${label}</a>`
    ).join('');
    const topBtn = document.getElementById('open-quote-top');
    topBtn.textContent = t('Request a Quote', 'Demander un Devis');
    topBtn.onclick = () => document.getElementById('quote').scrollIntoView({ behavior: 'smooth' });

    document.getElementById('v-footer').innerHTML = `
      <div class="v-container v-footer-row">
        <div><strong style="color:#fff">VOGTIS</strong> · ${t('IT Solutions & Business Software (Interactive Demo)', 'Solutions IT & Logiciels Métier (Démo Interactive)')}</div>
        <div style="display:flex;gap:18px;flex-wrap:wrap">
          <a href="#services">${t('Services', 'Services')}</a>
          <a href="#quote">${t('Project Brief', 'Cahier des charges')}</a>
          <a href="../../index.html#projects">← ${t('Return to Portfolio', 'Retour au Portfolio')}</a>
        </div>
      </div>
    `;
  }

  function renderHeroArt() {
    return `
      <div class="v-arch-card">
        <svg viewBox="0 0 460 320" role="img" aria-label="IT Architecture Diagram">
          <defs>
            <linearGradient id="vg1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#38BDF8"/>
              <stop offset="100%" stop-color="#2563EB"/>
            </linearGradient>
          </defs>
          <!-- Grid connections -->
          <path d="M120 82 L230 142 L340 82 M120 232 L230 172 L340 232 M230 142 L230 172" stroke="#38BDF8" stroke-opacity=".45" stroke-width="2" fill="none" stroke-dasharray="5 5"/>
          <!-- Central ERP Hub -->
          <rect x="155" y="122" width="150" height="72" rx="14" fill="url(#vg1)"/>
          <text x="230" y="153" text-anchor="middle" fill="#fff" font-family="Space Grotesk,sans-serif" font-size="14" font-weight="700">CORE ERP &amp; API</text>
          <text x="230" y="173" text-anchor="middle" fill="#E0F2FE" font-family="Inter,sans-serif" font-size="10.5">${t('Unified Business Data', 'Données Métier Unifiées')}</text>
          <!-- Top Left -->
          <rect x="26" y="34" width="144" height="58" rx="12" fill="#132952" stroke="#38BDF8" stroke-opacity=".4"/>
          <text x="98" y="60" text-anchor="middle" fill="#fff" font-family="Space Grotesk,sans-serif" font-size="12" font-weight="700">${t('Web & E-commerce', 'Web & E-commerce')}</text>
          <text x="98" y="77" text-anchor="middle" fill="#93C5FD" font-family="Inter,sans-serif" font-size="10">${t('Catalogs & Portals', 'Catalogues & Portails')}</text>
          <!-- Top Right -->
          <rect x="290" y="34" width="144" height="58" rx="12" fill="#132952" stroke="#38BDF8" stroke-opacity=".4"/>
          <text x="362" y="60" text-anchor="middle" fill="#fff" font-family="Space Grotesk,sans-serif" font-size="12" font-weight="700">${t('Business Apps', 'Apps Métier')}</text>
          <text x="362" y="77" text-anchor="middle" fill="#93C5FD" font-family="Inter,sans-serif" font-size="10">${t('Sales · Stock · Billing', 'Ventes · Stock · Factures')}</text>
          <!-- Bottom Left -->
          <rect x="26" y="226" width="144" height="58" rx="12" fill="#132952" stroke="#38BDF8" stroke-opacity=".4"/>
          <text x="98" y="252" text-anchor="middle" fill="#fff" font-family="Space Grotesk,sans-serif" font-size="12" font-weight="700">${t('Data Migration', 'Migration Données')}</text>
          <text x="98" y="269" text-anchor="middle" fill="#93C5FD" font-family="Inter,sans-serif" font-size="10">${t('Clean Cutover', 'Bascule Maîtrisée')}</text>
          <!-- Bottom Right -->
          <rect x="290" y="226" width="144" height="58" rx="12" fill="#132952" stroke="#38BDF8" stroke-opacity=".4"/>
          <text x="362" y="252" text-anchor="middle" fill="#fff" font-family="Space Grotesk,sans-serif" font-size="12" font-weight="700">${t('Deploy & Training', 'Déploiement & Formation')}</text>
          <text x="362" y="269" text-anchor="middle" fill="#93C5FD" font-family="Inter,sans-serif" font-size="10">${t('VPS · Support · Docs', 'VPS · Support · Guides')}</text>
        </svg>
      </div>
    `;
  }

  function renderMain() {
    const app = document.getElementById('v-app');
    app.innerHTML = `
      <!-- HOME / HERO -->
      <section class="v-hero" id="home">
        <div class="v-container v-hero-grid">
          <div>
            <span class="v-eyebrow">${t('Enterprise Software & IT Engineering', 'Ingénierie Logicielle & Solutions IT')}</span>
            <h1>${t('Structured software built for everyday operations.', 'Des logiciels structurés pour piloter votre activité.')}</h1>
            <p>${t(
              'VOGTIS helps growing businesses design custom applications, deploy ERP systems, migrate legacy data, and train teams for confident production launches.',
              'VOGTIS accompagne les entreprises dans le développement d’applications sur mesure, l’intégration ERP, la migration de données et la formation des équipes.'
            )}</p>
            <div class="v-hero-cta">
              <a href="#quote" class="v-btn electric">${t('Build Your Project Brief', 'Créer mon Brief Projet')} →</a>
              <a href="#solutions" class="v-btn ghost-dark">${t('Explore Solutions', 'Explorer les Solutions')}</a>
            </div>
            <div class="v-hero-pillars">
              <div><strong>${t('Custom Engineering', 'Sur Mesure')}</strong><span>${t('Web, Desktop & APIs', 'Web, Desktop & APIs')}</span></div>
              <div><strong>${t('ERP & Migration', 'ERP & Migration')}</strong><span>${t('Odoo & Business Flows', 'Odoo & Flux Métier')}</span></div>
              <div><strong>${t('End-to-End Delivery', 'Clé en Main')}</strong><span>${t('Deploy, Support & Train', 'Déploiement & Formation')}</span></div>
            </div>
          </div>
          ${renderHeroArt()}
        </div>
      </section>

      <!-- ABOUT -->
      <section class="v-section alt" id="about">
        <div class="v-container v-about-grid">
          <div>
            <span class="v-sec-kicker">${t('About VOGTIS', 'À propos de VOGTIS')}</span>
            <h2 class="v-sec-title">${t('Practical engineering focused on clarity and reliability.', 'Une approche pragmatique axée sur la clarté et la fiabilité.')}</h2>
            <p class="v-sec-sub">${t(
              'Instead of forcing companies into rigid templates, we align software architecture with how sales, operations, finance, and management teams actually work each day.',
              'Plutôt que d’imposer des modèles rigides, nous alignons l’architecture logicielle sur la réalité quotidienne de vos équipes commerciales, logistiques et administratives.'
            )}</p>
            <a href="#services" class="v-btn outline">${t('View All 9 Services', 'Voir nos 9 Services')} ↓</a>
          </div>
          <div class="v-value-grid">
            <div class="v-value-card">
              <h3>${t('01 · Requirements First', '01 · Analyse Métier')}</h3>
              <p>${t('Every engagement starts by mapping concrete workflows, approvals, and reporting needs.', 'Chaque projet débute par la cartographie précise des flux, validations et indicateurs.')}</p>
            </div>
            <div class="v-value-card">
              <h3>${t('02 · Clean Architecture', '02 · Architecture Propre')}</h3>
              <p>${t('Maintainable databases, structured roles, and responsive interfaces built to last.', 'Bases de données propres, gestion fine des droits et interfaces rapides et durables.')}</p>
            </div>
            <div class="v-value-card">
              <h3>${t('03 · Controlled Migration', '03 · Migration Sécurisée')}</h3>
              <p>${t('Trial imports and validation checklists protect your historical business data.', 'Imports de test et contrôles de cohérence pour protéger votre historique de données.')}</p>
            </div>
            <div class="v-value-card">
              <h3>${t('04 · Guided Adoption', '04 · Adoption Équipe')}</h3>
              <p>${t('Hands-on user training and launch support ensure teams feel confident from day one.', 'Formation pratique et accompagnement au démarrage pour une adoption fluide.')}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- SOLUTIONS (FILTERABLE) -->
      <section class="v-section" id="solutions">
        <div class="v-container">
          <span class="v-sec-kicker">${t('Business Solutions', 'Solutions Métier')}</span>
          <h2 class="v-sec-title">${t('Find the right solution for your priority', 'Choisissez la solution adaptée à votre priorité')}</h2>
          <p class="v-sec-sub">${t('Filter by operational domain and pre-load a tailored project brief in one click.', 'Filtrez par domaine et pré-remplissez votre cahier des charges en un clic.')}</p>
          <div class="v-filter-tabs" id="v-sol-tabs"></div>
          <div class="v-solutions-grid" id="v-sol-grid"></div>
        </div>
      </section>

      <!-- SERVICES (9 INTERACTIVE CARDS) -->
      <section class="v-section alt" id="services">
        <div class="v-container">
          <span class="v-sec-kicker">${t('Our 9 Core Services', 'Nos 9 Services')}</span>
          <h2 class="v-sec-title">${t('Full-lifecycle software capabilities', 'Un accompagnement sur tout le cycle logiciel')}</h2>
          <p class="v-sec-sub">${t('Click any service card to inspect deliverables or add it directly to your quotation brief.', 'Cliquez sur une carte pour consulter les livrables ou l’ajouter directement à votre devis.')}</p>
          <div class="v-services-grid" id="v-services-grid"></div>
        </div>
      </section>

      <!-- PROJECT EXAMPLES -->
      <section class="v-section" id="examples">
        <div class="v-container">
          <span class="v-sec-kicker">${t('Reference Architectures', 'Exemples de Projets')}</span>
          <h2 class="v-sec-title">${t('Illustrative project blueprints', 'Exemples d’architectures livrables')}</h2>
          <p class="v-sec-sub">${t('Sample solution architectures demonstrating how VOGTIS combines web, ERP, and operational modules.', 'Architectures de démonstration illustrant la combinaison des modules web, ERP et gestion métier.')}</p>
          <div class="v-cases-grid">
            ${SAMPLE_CASES.map(c => `
              <article class="v-case-card">
                <div class="v-case-top">
                  <small>${t(...c.sector)}</small>
                  <h3>${t(...c.title)}</h3>
                </div>
                <div class="v-case-body">
                  <p>${t(...c.desc)}</p>
                  <div class="v-case-tags">${c.tags.map(tg => `<span>${esc(tg)}</span>`).join('')}</div>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- MULTI-STEP QUOTATION & PROJECT BRIEF GENERATOR -->
      <section class="v-section alt" id="quote">
        <div class="v-container">
          <span class="v-sec-kicker">${t('Interactive Quotation & Brief Builder', 'Générateur Interactif de Devis & Brief')}</span>
          <h2 class="v-sec-title">${t('Request a Quote & Download Your Project Brief', 'Préparez votre Devis & Téléchargez votre Brief PDF')}</h2>
          <p class="v-sec-sub">${t('Configure your services, project type, and requirements to generate a structured PDF brief locally in your browser.', 'Sélectionnez vos services, type de projet et contraintes pour générer instantanément un cahier des charges PDF.')}</p>
          <div class="v-wizard-shell" id="v-wizard"></div>
          <div id="v-saved-briefs"></div>
        </div>
      </section>

      <!-- FAQ -->
      <section class="v-section" id="faq">
        <div class="v-container">
          <span class="v-sec-kicker">FAQ</span>
          <h2 class="v-sec-title">${t('Frequently Asked Questions', 'Questions Fréquentes')}</h2>
          <div class="v-faq-list">
            ${FAQS.map((f, i) => `
              <details class="v-faq-item" ${i === 0 ? 'open' : ''}>
                <summary>${t(...f.q)}</summary>
                <p>${t(...f.a)}</p>
              </details>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- CONTACT -->
      <section class="v-section alt" id="contact">
        <div class="v-container v-contact-grid">
          <div class="v-contact-info">
            <span class="v-eyebrow" style="margin:0;align-self:start">${t('Contact VOGTIS (Demo)', 'Contacter VOGTIS (Démo)')}</span>
            <h2 style="font-family:var(--font-display);font-size:30px;line-height:1.15">${t('Discuss your software roadmap', 'Discutons de votre projet logiciel')}</h2>
            <p>${t('Use this simulated contact form to test client inquiry validation, or use the multi-step quote builder above to export a structured PDF brief.', 'Testez ce formulaire de contact simulé ou utilisez le générateur de devis ci-dessus pour exporter un brief PDF.')}</p>
            <div style="display:grid;gap:8px;font-size:14px;color:#E2E8F0;padding-top:12px;border-top:1px solid rgba(255,255,255,.14)">
              <div><strong>${t('Office (Sample)', 'Bureau (Exemple)')}:</strong> Tangier Business District, Morocco</div>
              <div><strong>Email (${t('Sample', 'Exemple')}):</strong> hello@vogtis-demo.local</div>
              <div><strong>${t('Hours', 'Horaires')}:</strong> Mon – Fri · 09:00 – 18:00</div>
            </div>
          </div>

          <form class="v-contact-form" id="v-contact-form" novalidate>
            <div class="v-notice">${t('Simulation mode: submissions are stored only in your browser localStorage and are never sent to a real company.', 'Mode simulation : les messages restent dans votre navigateur (localStorage) et ne sont envoyés à aucune société réelle.')}</div>
            <div class="v-form-grid" style="margin:4px 0">
              <div class="v-field">
                <label for="vc-name">${t('Full Name *', 'Nom complet *')}</label>
                <input id="vc-name" required placeholder="${t('Karim Benali', 'Karim Benali')}">
              </div>
              <div class="v-field">
                <label for="vc-email">${t('Work Email *', 'E-mail professionnel *')}</label>
                <input id="vc-email" type="email" required placeholder="karim@company.ma">
              </div>
              <div class="v-field full">
                <label for="vc-subject">${t('Topic', 'Sujet')}</label>
                <select id="vc-subject">
                  ${SERVICES.map(s => `<option value="${s.id}">${t(...s.title)}</option>`).join('')}
                </select>
              </div>
              <div class="v-field full">
                <label for="vc-msg">${t('Message *', 'Message *')}</label>
                <textarea id="vc-msg" rows="4" required placeholder="${t('Briefly describe your goals or current tools…', 'Décrivez brièvement vos objectifs ou vos outils actuels…')}"></textarea>
              </div>
            </div>
            <button type="submit" class="v-btn primary" style="justify-self:start">${t('Submit Simulated Inquiry', 'Envoyer la demande (Simulation)')} →</button>
          </form>
        </div>
      </section>
    `;

    renderSolutions();
    renderServices();
    renderWizard();
    renderSavedBriefs();
    bindContactForm();
  }

  function renderSolutions() {
    const cats = [
      ['all', t('All Solutions', 'Toutes')],
      ['erp', t('ERP & Business', 'ERP & Gestion')],
      ['web', t('Web & E-commerce', 'Web & E-commerce')],
      ['software', t('Custom Apps', 'Sur Mesure')],
      ['infra', t('Migration & Deploy', 'Migration & Déploiement')],
      ['support', t('Support & Training', 'Support & Formation')]
    ];
    document.getElementById('v-sol-tabs').innerHTML = cats.map(([k, lbl]) => `
      <button type="button" class="v-tab ${state.solutionFilter === k ? 'active' : ''}" data-cat="${k}">${lbl}</button>
    `).join('');
    document.querySelectorAll('#v-sol-tabs .v-tab').forEach(btn => {
      btn.onclick = () => {
        state.solutionFilter = btn.dataset.cat;
        saveState();
        renderSolutions();
      };
    });

    const filtered = state.solutionFilter === 'all'
      ? SOLUTIONS
      : SOLUTIONS.filter(s => s.cat === state.solutionFilter);

    document.getElementById('v-sol-grid').innerHTML = filtered.map((s, idx) => `
      <article class="v-sol-card">
        <span class="v-sol-badge">${t(...s.badge)}</span>
        <h3>${t(...s.title)}</h3>
        <p>${t(...s.desc)}</p>
        <ul class="v-sol-list">
          ${s.points.map(pt => `<li>${t(...pt)}</li>`).join('')}
        </ul>
        <button type="button" class="v-btn outline sol-preselect" data-idx="${SOLUTIONS.indexOf(s)}">
          ${t('Start Brief With This Solution', 'Démarrer un Brief avec cette Solution')} →
        </button>
      </article>
    `).join('');

    document.querySelectorAll('.sol-preselect').forEach(btn => {
      btn.onclick = () => {
        const sol = SOLUTIONS[Number(btn.dataset.idx)];
        state.draft.services = [...sol.preselect];
        state.wizardStep = 1;
        saveState();
        renderWizard();
        document.getElementById('quote').scrollIntoView({ behavior: 'smooth' });
        toast(t('Solution services pre-selected in the brief builder.', 'Services pré-sélectionnés dans le générateur de brief.'), 'success');
      };
    });
  }

  function renderServices() {
    document.getElementById('v-services-grid').innerHTML = SERVICES.map(s => `
      <button type="button" class="v-service-card" data-svc="${s.id}">
        <span class="v-svc-ico" aria-hidden="true">${s.icon}</span>
        <h3>${t(...s.title)}</h3>
        <p>${t(...s.short)}</p>
        <span class="v-svc-link">${t('View deliverables →', 'Voir les livrables →')}</span>
      </button>
    `).join('');

    document.querySelectorAll('.v-service-card').forEach(card => {
      card.onclick = () => openServiceModal(card.dataset.svc);
    });
  }

  function openServiceModal(svcId) {
    const s = SERVICES.find(x => x.id === svcId);
    if (!s) return;
    const modal = document.getElementById('v-modal');
    const inBrief = state.draft.services.includes(s.id);
    document.getElementById('v-modal-body').innerHTML = `
      <span class="v-sec-kicker">${t('Service Details', 'Détails du Service')}</span>
      <h2 id="v-modal-title">${t(...s.title)}</h2>
      <p style="color:var(--sub);margin-bottom:18px">${t(...s.short)}</p>
      <h3 style="font-size:13px;text-transform:uppercase;letter-spacing:.08em;color:var(--blue);margin-bottom:10px">${t('Typical Deliverables', 'Livrables Clés')}</h3>
      <ul class="v-sol-list" style="margin-bottom:22px">
        ${s.deliverables.map(d => `<li>${t(...d)}</li>`).join('')}
      </ul>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button type="button" class="v-btn primary" id="modal-toggle-svc">
          ${inBrief ? t('Selected in Brief ✓ (Go to Quote)', 'Sélectionné ✓ (Voir le Devis)') : t('Add to Quotation Brief +', 'Ajouter au Brief Devis +')}
        </button>
      </div>
    `;
    document.getElementById('modal-toggle-svc').onclick = () => {
      if (!state.draft.services.includes(s.id)) {
        state.draft.services.push(s.id);
        saveState();
        renderWizard();
      }
      modal.close();
      document.getElementById('quote').scrollIntoView({ behavior: 'smooth' });
      toast(t(`Added "${t(...s.title)}" to your brief.`, `« ${t(...s.title)} » ajouté à votre brief.`), 'success');
    };
    modal.showModal();
  }

  function renderWizard() {
    const el = document.getElementById('v-wizard');
    const step = state.wizardStep;
    const d = state.draft;
    const stepsMeta = [
      [1, t('Services', 'Services')],
      [2, t('Project Type', 'Type de Projet')],
      [3, t('Requirements', 'Besoins')],
      [4, t('Summary & PDF', 'Synthèse & PDF')]
    ];

    let bodyHtml = '';
    if (step === 1) {
      bodyHtml = `
        <h3 style="font-family:var(--font-display);font-size:22px;color:var(--navy)">${t('Step 1 · Select the services you need', 'Étape 1 · Sélectionnez les services souhaités')}</h3>
        <p style="color:var(--sub);font-size:14px;margin-top:4px">${t('Choose one or more services to include in your quotation brief.', 'Choisissez un ou plusieurs services à inclure dans votre brief.')}</p>
        <div class="v-check-grid">
          ${SERVICES.map(s => {
            const checked = d.services.includes(s.id);
            return `
              <label class="v-check-card ${checked ? 'selected' : ''}">
                <input type="checkbox" value="${s.id}" ${checked ? 'checked' : ''}>
                <span><strong>${t(...s.title)}</strong><small>${t(...s.short)}</small></span>
              </label>
            `;
          }).join('')}
        </div>
        <div class="v-wizard-nav">
          <span style="font-size:13px;color:var(--sub)">${d.services.length} ${t('service(s) selected', 'service(s) sélectionné(s)')}</span>
          <button type="button" class="v-btn primary" id="wiz-next" ${d.services.length ? '' : 'disabled'}>${t('Continue to Project Type', 'Continuer : Type de Projet')} →</button>
        </div>
      `;
    } else if (step === 2) {
      bodyHtml = `
        <h3 style="font-family:var(--font-display);font-size:22px;color:var(--navy)">${t('Step 2 · Choose your project type', 'Étape 2 · Choisissez le type de projet')}</h3>
        <div class="v-check-grid" style="grid-template-columns:repeat(2,minmax(0,1fr))">
          ${PROJECT_TYPES.map(pt => {
            const sel = d.projectType === pt.id;
            return `
              <label class="v-check-card ${sel ? 'selected' : ''}">
                <input type="radio" name="ptype" value="${pt.id}" ${sel ? 'checked' : ''}>
                <span><strong>${t(...pt.label)}</strong><small>${t(...pt.desc)}</small></span>
              </label>
            `;
          }).join('')}
        </div>
        <div class="v-wizard-nav">
          <button type="button" class="v-btn outline" id="wiz-prev">← ${t('Back', 'Retour')}</button>
          <button type="button" class="v-btn primary" id="wiz-next">${t('Continue to Requirements', 'Continuer : Besoins')} →</button>
        </div>
      `;
    } else if (step === 3) {
      bodyHtml = `
        <h3 style="font-family:var(--font-display);font-size:22px;color:var(--navy)">${t('Step 3 · Project requirements & context', 'Étape 3 · Besoins et contexte du projet')}</h3>
        <div class="v-form-grid">
          <div class="v-field">
            <label for="w-company">${t('Company / Organization Name *', 'Nom de l’entreprise / organisation *')}</label>
            <input id="w-company" value="${esc(d.companyName)}" placeholder="${t('e.g., Atlas Distribution SARL', 'ex. Atlas Distribution SARL')}">
          </div>
          <div class="v-field">
            <label for="w-contact">${t('Contact Name *', 'Nom du responsable *')}</label>
            <input id="w-contact" value="${esc(d.contactName)}" placeholder="${t('e.g., Nadia El Mansouri', 'ex. Nadia El Mansouri')}">
          </div>
          <div class="v-field">
            <label for="w-email">${t('Contact Email (Demo)', 'E-mail (Démo)')}</label>
            <input id="w-email" type="email" value="${esc(d.email)}" placeholder="contact@company-demo.ma">
          </div>
          <div class="v-field">
            <label for="w-team">${t('Expected Users / Team Size', 'Nombre d’utilisateurs estimé')}</label>
            <select id="w-team">
              ${['1-5', '5-10', '10-25', '25-100', '100+'].map(v => `<option value="${v}" ${d.teamSize === v ? 'selected' : ''}>${v} ${t('users', 'utilisateurs')}</option>`).join('')}
            </select>
          </div>
          <div class="v-field">
            <label for="w-time">${t('Target Timeline', 'Horizon souhaité')}</label>
            <select id="w-time">
              ${['asap', '1-3m', '3-6m', 'flexible'].map(v => `<option value="${v}" ${d.timeline === v ? 'selected' : ''}>${timelineLabel(v)}</option>`).join('')}
            </select>
          </div>
          <div class="v-field">
            <label for="w-budget">${t('Scope Complexity', 'Envergure du projet')}</label>
            <select id="w-budget">
              ${['starter', 'medium', 'enterprise'].map(v => `<option value="${v}" ${d.budgetBand === v ? 'selected' : ''}>${budgetLabel(v)}</option>`).join('')}
            </select>
          </div>
          <div class="v-field full">
            <label for="w-notes">${t('Key Objectives, Existing Tools or Special Requirements', 'Objectifs clés, outils actuels ou contraintes particulières')}</label>
            <textarea id="w-notes" rows="3" placeholder="${t('Describe your current workflow, data to migrate, or key features…', 'Décrivez vos processus actuels, données à migrer ou besoins prioritaires…')}">${esc(d.notes)}</textarea>
          </div>
        </div>
        <div class="v-wizard-nav">
          <button type="button" class="v-btn outline" id="wiz-prev">← ${t('Back', 'Retour')}</button>
          <button type="button" class="v-btn primary" id="wiz-generate">${t('Generate Project Brief Summary', 'Générer la Synthèse du Brief')} →</button>
        </div>
      `;
    } else {
      const latest = state.savedBriefs[0] || buildBriefObject();
      const chosenSvcs = SERVICES.filter(s => latest.services.includes(s.id));
      const ptObj = PROJECT_TYPES.find(p => p.id === latest.projectType) || PROJECT_TYPES[0];
      bodyHtml = `
        <div class="v-notice">${t('Simulated quotation brief generated locally — no external submission was made.', 'Brief généré localement en mode démonstration — aucune donnée envoyée à une entreprise réelle.')}</div>
        <div class="v-summary-box">
          <div class="v-summary-head">
            <div>
              <small style="color:var(--blue);font-weight:700;letter-spacing:.08em">${esc(latest.ref)}</small>
              <h3 style="font-family:var(--font-display);font-size:22px;color:var(--navy)">${esc(latest.companyName || t('Sample Company', 'Entreprise Exemple'))}</h3>
            </div>
            <span class="v-sol-badge" style="margin:0">${esc(latest.date)}</span>
          </div>
          <div class="v-summary-grid">
            <div class="v-summary-kv"><small>${t('Contact', 'Contact')}</small><strong>${esc(latest.contactName || '—')} (${esc(latest.email || 'demo@vogtis.local')})</strong></div>
            <div class="v-summary-kv"><small>${t('Project Type', 'Type de projet')}</small><strong>${t(...ptObj.label)}</strong></div>
            <div class="v-summary-kv"><small>${t('Users & Timeline', 'Utilisateurs & Délai')}</small><strong>${esc(latest.teamSize)} · ${timelineLabel(latest.timeline)}</strong></div>
            <div class="v-summary-kv"><small>${t('Scope Tier', 'Envergure')}</small><strong>${budgetLabel(latest.budgetBand)}</strong></div>
          </div>
          <div>
            <small style="display:block;font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--sub);font-weight:700;margin-bottom:8px">${t('Selected Services', 'Services Sélectionnés')}</small>
            <div class="v-case-tags">${chosenSvcs.map(s => `<span>${t(...s.title)}</span>`).join('')}</div>
          </div>
          ${latest.notes ? `<div><small style="display:block;font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--sub);font-weight:700;margin-bottom:4px">${t('Requirements Notes', 'Notes & Besoins')}</small><p style="font-size:14px;color:var(--ink)">${esc(latest.notes)}</p></div>` : ''}
        </div>
        <div class="v-wizard-nav">
          <button type="button" class="v-btn outline" id="wiz-edit">← ${t('Edit Requirements', 'Modifier le Brief')}</button>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button type="button" class="v-btn outline" id="wiz-new">${t('Create Another Brief', 'Nouveau Brief')}</button>
            <button type="button" class="v-btn primary" id="wiz-pdf">${t('Download PDF Project Brief', 'Télécharger le Brief PDF')} ↓</button>
          </div>
        </div>
      `;
    }

    el.innerHTML = `
      <div class="v-wizard-steps">
        ${stepsMeta.map(([num, lbl]) => `
          <div class="v-step-pill ${step === num ? 'active' : step > num ? 'done' : ''}">
            <b>${step > num ? '✓' : num}</b><span>${lbl}</span>
          </div>
        `).join('')}
      </div>
      <div class="v-wizard-body">${bodyHtml}</div>
    `;

    // Bind wizard interactions
    if (step === 1) {
      el.querySelectorAll('input[type="checkbox"]').forEach(cb => {
        cb.onchange = () => {
          const val = cb.value;
          if (cb.checked && !state.draft.services.includes(val)) state.draft.services.push(val);
          if (!cb.checked) state.draft.services = state.draft.services.filter(x => x !== val);
          saveState();
          renderWizard();
        };
      });
      const nxt = el.querySelector('#wiz-next');
      if (nxt) nxt.onclick = () => { state.wizardStep = 2; saveState(); renderWizard(); };
    } else if (step === 2) {
      el.querySelectorAll('input[name="ptype"]').forEach(rd => {
        rd.onchange = () => { state.draft.projectType = rd.value; saveState(); renderWizard(); };
      });
      el.querySelector('#wiz-prev').onclick = () => { state.wizardStep = 1; saveState(); renderWizard(); };
      el.querySelector('#wiz-next').onclick = () => { state.wizardStep = 3; saveState(); renderWizard(); };
    } else if (step === 3) {
      const syncFields = () => {
        state.draft.companyName = el.querySelector('#w-company').value;
        state.draft.contactName = el.querySelector('#w-contact').value;
        state.draft.email = el.querySelector('#w-email').value;
        state.draft.teamSize = el.querySelector('#w-team').value;
        state.draft.timeline = el.querySelector('#w-time').value;
        state.draft.budgetBand = el.querySelector('#w-budget').value;
        state.draft.notes = el.querySelector('#w-notes').value;
        saveState();
      };
      el.querySelectorAll('input,select,textarea').forEach(inp => inp.addEventListener('input', syncFields));
      el.querySelector('#wiz-prev').onclick = () => { syncFields(); state.wizardStep = 2; saveState(); renderWizard(); };
      el.querySelector('#wiz-generate').onclick = () => {
        syncFields();
        if (!state.draft.companyName.trim() || !state.draft.contactName.trim()) {
          toast(t('Please enter an organization name and contact name.', 'Veuillez renseigner l’organisation et le nom du responsable.'), 'warn');
          return;
        }
        const brief = buildBriefObject();
        state.savedBriefs.unshift(brief);
        state.wizardStep = 4;
        saveState();
        renderWizard();
        renderSavedBriefs();
        toast(t(`Project brief ${brief.ref} generated!`, `Brief projet ${brief.ref} généré !`), 'success');
      };
    } else if (step === 4) {
      const latest = state.savedBriefs[0] || buildBriefObject();
      el.querySelector('#wiz-edit').onclick = () => { state.wizardStep = 3; saveState(); renderWizard(); };
      el.querySelector('#wiz-new').onclick = () => {
        state.draft = defaultState().draft;
        state.wizardStep = 1;
        saveState();
        renderWizard();
      };
      el.querySelector('#wiz-pdf').onclick = () => downloadBriefPdf(latest);
    }
  }

  function buildBriefObject() {
    const seq = String(state.savedBriefs.length + 1).padStart(3, '0');
    return {
      ref: `VOGTIS-BRIEF-${seq}`,
      date: new Date().toLocaleDateString(lang === 'fr' ? 'fr-MA' : 'en-GB'),
      ...JSON.parse(JSON.stringify(state.draft))
    };
  }

  function renderSavedBriefs() {
    const box = document.getElementById('v-saved-briefs');
    if (!state.savedBriefs.length) { box.innerHTML = ''; return; }
    box.innerHTML = `
      <div class="v-saved-briefs">
        <h3 style="font-family:var(--font-display);font-size:17px;color:var(--navy)">${t('Generated Demonstration Briefs', 'Briefs de Démonstration Générés')} (${state.savedBriefs.length})</h3>
        ${state.savedBriefs.map((b, i) => `
          <div class="v-brief-row">
            <div>
              <strong>${esc(b.ref)} · ${esc(b.companyName || t('Sample Company', 'Entreprise'))}</strong>
              <div style="font-size:12.5px;color:var(--sub)">${esc(b.date)} · ${b.services.length} ${t('service(s)', 'service(s)')}</div>
            </div>
            <button type="button" class="v-btn outline dl-saved-brief" data-idx="${i}">${t('Download PDF', 'Télécharger PDF')} ↓</button>
          </div>
        `).join('')}
      </div>
    `;
    box.querySelectorAll('.dl-saved-brief').forEach(btn => {
      btn.onclick = () => downloadBriefPdf(state.savedBriefs[Number(btn.dataset.idx)]);
    });
  }

  function bindContactForm() {
    const form = document.getElementById('v-contact-form');
    form.onsubmit = e => {
      e.preventDefault();
      const name = document.getElementById('vc-name').value.trim();
      const email = document.getElementById('vc-email').value.trim();
      const subject = document.getElementById('vc-subject').value;
      const msg = document.getElementById('vc-msg').value.trim();
      if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || msg.length < 8) {
        toast(t('Please fill in a valid name, email, and message (8+ characters).', 'Veuillez saisir un nom, un e-mail valide et un message (8+ caractères).'), 'error');
        return;
      }
      state.inquiries.unshift({ id: Date.now(), name, email, subject, msg, date: new Date().toISOString() });
      saveState();
      form.reset();
      toast(t('Simulated inquiry saved locally! No real email was sent.', 'Demande simulée enregistrée localement ! Aucun e-mail réel envoyé.'), 'success');
    };
  }

  function renderAll() {
    document.documentElement.lang = lang;
    renderBanner();
    renderHeaderFooter();
    renderMain();
  }

  // Mobile nav & modal close
  const burger = document.getElementById('v-burger');
  const nav = document.getElementById('v-nav');
  burger.onclick = () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  };
  nav.addEventListener('click', e => { if (e.target.matches('a')) { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); } });
  const modal = document.getElementById('v-modal');
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('.v-modal-close')) modal.close(); });

  renderAll();
})();
