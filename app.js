'use strict';

const one = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];

const STORAGE_KEY = 'portfolio_settings';
function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
    return {
      lang: localStorage.getItem('lang') === 'fr' ? 'fr' : 'en',
      theme: localStorage.getItem('theme') === 'light' ? 'light' : 'dark'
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
const tr = (en, fr) => (lang === 'fr' ? fr : en);
const pick = obj => (obj ? (lang === 'fr' ? (obj.fr || obj.en) : (obj.en || obj.fr)) : '');

function esc(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function imgWithWebp(src) {
  const webp = src.replace(/\.(png|jpe?g)$/i, '.webp');
  return { webp, fallback: src };
}

// =========================================================================
// ABOUT PILLARS (Row 2 full-width 4-column grid)
// =========================================================================
const pillars = [
  {
    icon: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    title: ['Web & Desktop Engineering', 'Applications Web & Desktop'],
    desc: [
      'Full-stack business apps in C#/.NET, WinForms, PHP, Laravel, ASP.NET Core, React, and relational SQL.',
      'Applications métier en C#/.NET, WinForms, PHP, Laravel, ASP.NET Core, React et SQL relationnel.'
    ]
  },
  {
    icon: '<svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',
    title: ['ERP & Odoo Implementation', 'Systèmes ERP & Odoo'],
    desc: [
      'Workflow customization, data migration, purchasing/sales/inventory/HR setups, demos, and user training.',
      'Paramétrage métier, migration de données, modules achats/ventes/stocks/RH, démonstrations et formation.'
    ]
  },
  {
    icon: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>',
    title: ['Databases & Deployment', 'Bases de données & Déploiement'],
    desc: [
      'Schema design and SQL optimization (SQL Server, PostgreSQL, MySQL) with launches on Hostinger & Linux VPS.',
      'Schémas et optimisation SQL (SQL Server, PostgreSQL, MySQL) et déploiements sur Hostinger et VPS Linux.'
    ]
  },
  {
    icon: '<svg viewBox="0 0 24 24"><path d="M12 3v3m0 12v3M3 12h3m12 0h3m-2.6-6.4-2.1 2.1M7.7 16.3l-2.1 2.1m0-12.8 2.1 2.1m8.6 8.6 2.1 2.1"/><circle cx="12" cy="12" r="3"/></svg>',
    title: ['AI-Assisted Workflow', 'Workflow assisté par IA'],
    desc: [
      'Using AI coding tools responsibly to accelerate boilerplate, isolate defects faster, and evaluate architectures.',
      'Utilisation raisonnée des outils IA pour accélérer les tâches répétitives, diagnostiquer les bugs et valider les choix techniques.'
    ]
  }
];

// =========================================================================
// PROFESSIONAL EXPERIENCE (Verified from CV — Highers Computing grouped)
// =========================================================================
const jobs = [
  {
    company: 'SDBO',
    current: true,
    period: ['Aug 2026 – Present', 'Août 2026 – Aujourd’hui'],
    role: ['Full-Stack Developer Intern', 'Stagiaire Développeur Full-Stack'],
    points: [
      ['Client project coordination, demonstrations, and end-user training', 'Coordination de projets clients, démonstrations et formation utilisateurs'],
      ['Software and data migration, production configuration, and deployment', 'Migration logicielle et de données, configuration et déploiement en production'],
      ['Custom websites, web applications, and desktop applications', 'Développement de sites web, applications web et applications desktop'],
      ['Odoo customization, ERP implementation, and technical assistance', 'Personnalisation Odoo, implémentation ERP et assistance technique']
    ],
    tags: [
      'Odoo',
      'ERP',
      'Full-Stack',
      ['Migrations', 'Migrations'],
      ['Deployment', 'Déploiement'],
      ['Client Support', 'Support client']
    ]
  },
  {
    company: 'Highers Computing',
    current: false,
    period: ['Oct 2024 – Jan 2026', 'Oct. 2024 – Janv. 2026'],
    positions: [
      {
        role: ['Software Developer', 'Développeur Logiciel'],
        period: ['May 2025 – Jan 2026', 'Mai 2025 – Janv. 2026'],
        points: [
          ['Developed web and desktop business applications in C#/.NET and PHP', 'Développement d’applications métier web et desktop en C#/.NET et PHP'],
          ['Implemented ERP modules and maintained production client systems', 'Implémentation de fonctionnalités ERP et maintenance applicative'],
          ['Managed SQL Server databases and optimized slow business queries', 'Gestion SQL Server et optimisation des performances de requêtes'],
          ['Resolved production defects across active software modules', 'Correction de bugs et suivi qualité sur les modules en production']
        ]
      },
      {
        role: ['Software Developer Intern', 'Stagiaire Développeur Logiciel'],
        period: ['Oct 2024 – May 2025', 'Oct. 2024 – Mai 2025'],
        points: [
          ['Designed relational SQL Server schemas and business data models', 'Conception de schémas relationnels SQL Server et modélisation'],
          ['Implemented application features and debugged C# / PHP modules', 'Implémentation de fonctionnalités et débogage de modules C# / PHP']
        ]
      }
    ],
    tags: ['C#', '.NET', 'WinForms', 'PHP', 'SQL Server', 'ERP']
  },
  {
    company: 'Freelance',
    current: false,
    period: ['Independent Projects', 'Projets Indépendants'],
    role: ['Full-Stack Developer', 'Développeur Full-Stack'],
    points: [
      ['Built custom corporate websites and multilingual e-commerce platforms', 'Création de sites vitrines et plateformes e-commerce multilingues'],
      ['Developed business management apps with role-based permissions & PDF/Excel exports', 'Applications de gestion avec droits d’accès par rôle et exports PDF/Excel'],
      ['Configured relational databases, Linux VPS, and Hostinger production deployments', 'Architecture bases de données et mises en ligne sur Hostinger et VPS Linux'],
      ['Provided ongoing post-launch maintenance and direct client support', 'Maintenance évolutive et accompagnement technique client']
    ],
    tags: ['PHP', 'ASP.NET Core', 'JavaScript', 'MySQL', 'PostgreSQL', 'Hostinger', 'Linux VPS']
  }
];

// =========================================================================
// RECOGNIZABLE SVG TECHNOLOGY & CONCEPT ICONS (19x19 crisp vector paths)
// =========================================================================
const brandSvg = (color, inner, fillMode = true) =>
  `<span class="ico" style="color:${color}" aria-hidden="true"><svg viewBox="0 0 24 24" class="${fillMode ? 'is-filled' : ''}" ${fillMode ? 'fill="currentColor" stroke="none"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'}>${inner}</svg></span>`;

const ICONS = {
  html5: brandSvg('#E34F26', '<path d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3zm14.3 6H8.9l.2 2.4h8l-.6 6.7-4.5 1.3-4.5-1.3-.3-3.4h2.3l.2 1.7 2.3.6 2.3-.6.2-2.7H6.8L6.2 5.6h11.3l-.2 2.4z"/>'),
  css3: brandSvg('#2965F1', '<path d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3zm14.3 6l-.8 9.1-4.5 1.3-4.5-1.3-.3-3.4h2.3l.2 1.7 2.3.6 2.3-.6.2-2.6H7.2l-.2-2.3h7.7l.2-2.3H6.7l-.2-2.2h11l-.2 2z"/>'),
  js: brandSvg('#F7DF1E', '<rect x="2.5" y="2.5" width="19" height="19" rx="3.2" fill="#F7DF1E"/><path fill="#11101A" d="M10.8 16.9c0 1.4-.8 2.1-2.1 2.1-1.1 0-1.8-.6-2.2-1.3l1.3-.8c.2.4.5.7.9.7.4 0 .7-.2.7-.9V11h1.4v5.9zm4.7 2.1c-1.5 0-2.5-.7-3-1.6l1.3-.8c.4.6.8 1 1.6 1 .7 0 1.1-.3 1.1-.8 0-.5-.4-.8-1.3-1.1l-.5-.2c-1.3-.5-2-1.2-2-2.4 0-1.3 1-2.2 2.5-2.2 1.1 0 1.9.4 2.4 1.3l-1.3.8c-.3-.5-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1.1 1l.5.2c1.5.6 2.2 1.2 2.2 2.5 0 1.5-1.2 2.3-2.7 2.3z"/>'),
  react: brandSvg('#61DAFB', '<circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)"/>', false),
  vue: brandSvg('#42B883', '<path d="M2 4h4.1L12 14.2 17.9 4H22L12 21 2 4z"/><path fill="#35495E" d="M6.1 4h3.5L12 8.2 14.4 4h3.5L12 14.2 6.1 4z"/>'),
  php: brandSvg('#777BB4', '<ellipse cx="12" cy="12" rx="10.2" ry="6.2" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="1.5"/><path fill="currentColor" stroke="none" d="M6.2 14.5l.8-4.8h2.2c1.1 0 1.7.6 1.5 1.6-.2 1.1-1 1.7-2.1 1.7H7.6l-.3 1.5H6.2zm1.6-2.5h.7c.5 0 .9-.2 1-.7.1-.4-.1-.6-.6-.6h-.8l-.3 1.3zm3.4 2.5l.9-5.8h1.1l-.3 1.6h.9c.9 0 1.4.4 1.2 1.4l-.5 2.8h-1.1l.4-2.5c.1-.4 0-.6-.5-.6h-.7l-.5 3.1h-1zm4.6 0l.8-4.8h2.2c1.1 0 1.7.6 1.5 1.6-.2 1.1-1 1.7-2.1 1.7h-1l-.3 1.5h-1.1zm1.6-2.5h.7c.5 0 .9-.2 1-.7.1-.4-.1-.6-.6-.6h-.8l-.3 1.3z"/>', false),
  laravel: brandSvg('#FF2D20', '<path d="M3 7.5L7.5 5 12 7.5v5L7.5 15 3 12.5v-5zm9 5L16.5 10 21 12.5v5L16.5 20 12 17.5v-5zM7.5 15l4.5 2.5V12.5m0 0L16.5 10"/>', false),
  csharp: brandSvg('#9B4F96', '<path d="M12 2l8.6 5v10L12 22l-8.6-5V7L12 2z" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="1.5"/><path fill="none" stroke="currentColor" stroke-width="1.7" d="M11.6 9.5a3 3 0 1 0 0 5M14.5 9.8v4.4M17 9.8v4.4M13.6 11.2h4.2M13.6 12.8h4.2"/>', false),
  dotnet: brandSvg('#6C47FF', '<rect x="2.5" y="4.5" width="19" height="15" rx="3.5" fill="currentColor" fill-opacity=".16" stroke="currentColor" stroke-width="1.5"/><circle cx="6.8" cy="14.5" r="1.2" fill="currentColor" stroke="none"/><path fill="none" stroke="currentColor" stroke-width="1.7" d="M9.6 15V9l4.2 6V9M16 12h3m-3-3h3.2M16 15h3.2M16 9v6"/>', false),
  aspnet: brandSvg('#512BD4', '<circle cx="12" cy="12" r="9.2" fill="currentColor" fill-opacity=".14" stroke="currentColor" stroke-width="1.5"/><path fill="none" stroke="currentColor" stroke-width="1.6" d="M3.4 12h17.2M12 2.8c2.6 2.5 4 5.8 4 9.2s-1.4 6.7-4 9.2c-2.6-2.5-4-5.8-4-9.2s1.4-6.7 4-9.2z"/>', false),
  node: brandSvg('#5FA04E', '<path d="M12 2.2l8.5 4.9v9.8L12 21.8l-8.5-4.9V7.1L12 2.2z" fill="currentColor" fill-opacity=".16" stroke="currentColor" stroke-width="1.6"/><path fill="none" stroke="currentColor" stroke-width="1.8" d="M9 14.8V9.2l6 5.6V9.2"/>', false),
  python: brandSvg('#3776AB', '<path fill="#3776AB" d="M11.9 2.5c-4.5 0-4.2 2-4.2 2v2h4.3v.7H6s-3-.3-3 4.3 2.6 4.4 2.6 4.4h1.6v-2.1s-.1-2.6 2.5-2.6h4.4s2.4 0 2.4-2.4V5c0-.1.4-2.5-4.6-2.5zm-2.3 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"/><path fill="#FFD43B" d="M12.1 21.5c4.5 0 4.2-2 4.2-2v-2H12v-.7h6s3 .3 3-4.3-2.6-4.4-2.6-4.4h-1.6v2.1s.1 2.6-2.5 2.6H9.9s-2.4 0-2.4 2.4V19c0 .1-.4 2.5 4.6 2.5zm2.3-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"/>'),
  java: brandSvg('#F89820', '<path d="M5 11h11v4a5 5 0 0 1-5 5H9a4 4 0 0 1-4-4v-5zM16 12h2a2 2 0 0 1 0 4h-2M8 7.5c0-1.5 1.8-2 1.8-3.5M12 7.5c0-1.5 1.8-2 1.8-3.5M4 21h14"/>', false),
  api: brandSvg('#A78BFA', '<path d="M4 12h4m8 0h4M9 8l-3 4 3 4m6-8 3 4-3 4M13 7l-2 10"/>', false),
  winforms: brandSvg('#0078D4', '<rect x="3" y="3" width="8" height="8" rx="1.2"/><rect x="13" y="3" width="8" height="8" rx="1.2"/><rect x="3" y="13" width="8" height="8" rx="1.2"/><rect x="13" y="13" width="8" height="8" rx="1.2"/>'),
  guna: brandSvg('#A78BFA', '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M8 14h8"/>', false),
  sqlserver: brandSvg('#E53935', '<ellipse cx="12" cy="5.5" rx="8" ry="2.8"/><path d="M4 5.5v13c0 1.55 3.58 2.8 8 2.8s8-1.25 8-2.8v-13M4 12c0 1.55 3.58 2.8 8 2.8s8-1.25 8-2.8"/>', false),
  mysql: brandSvg('#00758F', '<path d="M4 17c1.5-5.5 5.2-10 10.5-11 2.2-.4 4.2.5 5.5 2.2-1.8-.3-3.2.5-4.1 1.8 1.5.2 2.7 1.2 3.1 2.7-1.6-.6-3.2-.2-4.6 1-1.8 1.5-3.4 3.3-6.4 3.3H4z"/><circle cx="14.5" cy="9" r="1" fill="currentColor" stroke="none"/>', false),
  postgres: brandSvg('#336791', '<path d="M12 4C8 4 5 6.8 5 10.5c0 2.7 1.4 4.8 3.2 5.7.2 1.8.8 3.8 2.3 3.8 1.2 0 1.5-1.2 1.5-2.4V15h1.5c3 0 5.5-2 5.5-5.2C19 6.5 16 4 12 4z"/><circle cx="14" cy="9.2" r="1" fill="currentColor" stroke="none"/>', false),
  mariadb: brandSvg('#00A0C6', '<ellipse cx="12" cy="6" rx="7.5" ry="2.6"/><path d="M4.5 6v6c0 1.4 3.4 2.6 7.5 2.6s7.5-1.2 7.5-2.6V6M4.5 12v6c0 1.4 3.4 2.6 7.5 2.6s7.5-1.2 7.5-2.6v-6"/>', false),
  odoo: brandSvg('#A06B93', '<circle cx="6.2" cy="12" r="3.4"/><circle cx="12" cy="12" r="3.4"/><circle cx="17.8" cy="12" r="3.4"/>', false),
  git: brandSvg('#F05032', '<circle cx="7" cy="6" r="2.2"/><circle cx="7" cy="18" r="2.2"/><circle cx="17" cy="12" r="2.2"/><path d="M7 8.2v7.6M9.1 7.2L15 10.8"/>', false),
  github: brandSvg('currentColor', '<path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"/>'),
  docker: brandSvg('#2496ED', '<path d="M3 13.5h15.5c1.5 0 2.5-.8 2.9-1.9-.6-.4-1.5-.5-2.3-.2-.1-1-.6-1.9-1.5-2.4-.5.7-.7 1.7-.5 2.6H3v1.9zm1.2 1.6c.4 3.3 3 5.4 7.3 5.4 4.4 0 7.6-2.3 8.8-6.4H4.2v1zM6 9.2h2.3v2.1H6V9.2zm3.1 0h2.3v2.1H9.1V9.2zm3.1 0h2.3v2.1h-2.3V9.2zm-3.1-2.9h2.3v2.1H9.1V6.3zm3.1 0h2.3v2.1h-2.3V6.3z"/>'),
  linux: brandSvg('#EAB308', '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 9l3 3-3 3M12.5 15H17"/>', false),
  ssh: brandSvg('#34D399', '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>', false),
  vps: brandSvg('#A78BFA', '<rect x="3" y="4" width="18" height="6" rx="1.8"/><rect x="3" y="14" width="18" height="6" rx="1.8"/><circle cx="7" cy="7" r=".8" fill="currentColor"/><circle cx="7" cy="17" r=".8" fill="currentColor"/>', false),
  hostinger: brandSvg('#673DE6', '<path d="M5 3v18l4-2.5v-5.2h6v5.2l4 2.5V3l-4 2.5v5.2H9V5.5L5 3z"/>'),
  erp: brandSvg('#A78BFA', '<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>', false),
  migrate: brandSvg('#A78BFA', '<path d="M4 8h13m-3-3 3 3-3 3M20 16H7m3-3-3 3 3 3"/>', false),
  coord: brandSvg('#A78BFA', '<circle cx="9" cy="8" r="3"/><path d="M3 19a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.2"/><path d="M16 14a4.5 4.5 0 0 1 5 4.5"/>', false),
  deploy: brandSvg('#A78BFA', '<path d="M12 3v12m-4-8 4-4 4 4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>', false),
  workflow: brandSvg('#A78BFA', '<rect x="3" y="4" width="6" height="5" rx="1"/><rect x="15" y="4" width="6" height="5" rx="1"/><rect x="9" y="15" width="6" height="5" rx="1"/><path d="M6 9v3h12V9M12 12v3"/>', false),
  spark: brandSvg('#C4B5FD', '<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z"/>', false),
  bug: brandSvg('#C4B5FD', '<circle cx="12" cy="12" r="4"/><path d="M12 4v2m0 12v2M4 12h2m12 0h2M6.3 6.3l1.4 1.4m8.6 8.6 1.4 1.4m0-11.4-1.4 1.4m-8.6 8.6-1.4 1.4"/>', false),
  auto: brandSvg('#C4B5FD', '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>', false),
  search: brandSvg('#C4B5FD', '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>', false),
  refactor: brandSvg('#C4B5FD', '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>', false),
  bigdata: brandSvg('#C4B5FD', '<path d="M4 19h16M7 16V9m5 7V5m5 11v-4"/>', false)
};

// =========================================================================
// TECHNICAL SKILLS (Row 1: 3 cols | Row 2: 3 cols | Row 3: Full-width AI)
// =========================================================================
const skillCategories = [
  {
    title: ['Frontend', 'Frontend'],
    icon: '<svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    items: [
      { name: 'HTML5', icon: ICONS.html5 },
      { name: 'CSS3', icon: ICONS.css3 },
      { name: 'JavaScript', icon: ICONS.js },
      { name: 'React', icon: ICONS.react },
      { name: 'Vue.js', icon: ICONS.vue }
    ]
  },
  {
    title: ['Backend', 'Backend'],
    icon: '<svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><circle cx="6" cy="6.5" r="1"/><circle cx="6" cy="17.5" r="1"/></svg>',
    items: [
      { name: 'PHP', icon: ICONS.php },
      { name: 'Laravel', icon: ICONS.laravel },
      { name: 'C#', icon: ICONS.csharp },
      { name: 'ASP.NET', icon: ICONS.aspnet },
      { name: '.NET', icon: ICONS.dotnet },
      { name: 'Node.js', icon: ICONS.node },
      { name: 'Python', icon: ICONS.python },
      { name: 'Java', icon: ICONS.java },
      { name: 'REST APIs', icon: ICONS.api }
    ]
  },
  {
    title: ['Desktop Development', 'Développement Desktop'],
    icon: '<svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    items: [
      { name: 'Windows Forms', icon: ICONS.winforms },
      { name: '.NET', icon: ICONS.dotnet },
      { name: 'Guna UI', icon: ICONS.guna }
    ]
  },
  {
    title: ['Databases', 'Bases de données'],
    icon: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>',
    items: [
      { name: 'SQL Server', icon: ICONS.sqlserver },
      { name: 'MySQL', icon: ICONS.mysql },
      { name: 'PostgreSQL', icon: ICONS.postgres },
      { name: 'MariaDB', icon: ICONS.mariadb }
    ]
  },
  {
    title: ['ERP & Business Solutions', 'ERP & Solutions Métier'],
    icon: '<svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',
    items: [
      { name: 'Odoo', icon: ICONS.odoo },
      { name: ['ERP Implementation', 'Implémentation ERP'], icon: ICONS.erp },
      { name: ['Data Migration', 'Migration de données'], icon: ICONS.migrate },
      { name: ['Client Coordination', 'Coordination client'], icon: ICONS.coord },
      { name: ['Production Deployment', 'Déploiement'], icon: ICONS.deploy },
      { name: ['Business Workflows', 'Processus métier'], icon: ICONS.workflow }
    ]
  },
  {
    title: ['DevOps & Hosting', 'DevOps & Hébergement'],
    icon: '<svg viewBox="0 0 24 24"><path d="M4 17l6-6-6-6M12 19h8"/></svg>',
    items: [
      { name: 'Git', icon: ICONS.git },
      { name: 'GitHub', icon: ICONS.github },
      { name: 'Docker', icon: ICONS.docker },
      { name: 'Linux', icon: ICONS.linux },
      { name: 'SSH', icon: ICONS.ssh },
      { name: 'VPS', icon: ICONS.vps },
      { name: 'Hostinger', icon: ICONS.hostinger }
    ]
  },
  {
    wide: true,
    title: ['AI-Assisted Development', 'Développement Assisté par IA'],
    icon: '<svg viewBox="0 0 24 24"><path d="M12 3v3m0 12v3M3 12h3m12 0h3"/><circle cx="12" cy="12" r="4"/></svg>',
    items: [
      { name: ['AI-Assisted Coding', 'Codage assisté par IA'], icon: ICONS.spark },
      { name: ['Debugging Assistance', 'Aide au débogage'], icon: ICONS.bug },
      { name: ['Development Automation', 'Automatisation dev'], icon: ICONS.auto },
      { name: ['Technical Research', 'Veille & recherche'], icon: ICONS.search },
      { name: ['Code Improvement', 'Amélioration du code'], icon: ICONS.refactor },
      { name: ['Big Data & Intelligent Apps', 'Big Data & Apps IA'], icon: ICONS.bigdata }
    ]
  }
];

// =========================================================================
// EDUCATION (Verified against Adham-Taha-CV.pdf: Master's + Bachelor's)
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
    <article class="pillar anim-item">
      <div class="pillar-head">
        <span class="pillar-ico" aria-hidden="true">${p.icon}</span>
        <h3>${tr(...p.title)}</h3>
      </div>
      <p>${tr(...p.desc)}</p>
    </article>
  `).join('');
}

function renderJobs() {
  one('#roles').innerHTML = jobs.map(j => {
    const tagsHtml = `<div class="job-tags">${j.tags.map(t => `<span>${esc(Array.isArray(t) ? tr(...t) : t)}</span>`).join('')}</div>`;
    if (j.positions) {
      return `
        <article class="job-card anim-item">
          <div class="job-top">
            <h3 class="job-company">${esc(j.company)}</h3>
            <span class="job-period">${tr(...j.period)}</span>
          </div>
          <div class="job-positions">
            ${j.positions.map(pos => `
              <div class="job-subrole">
                <div class="job-subrole-head">
                  <div class="job-role">${tr(...pos.role)}</div>
                  <span class="job-period">${tr(...pos.period)}</span>
                </div>
                <ul class="job-points">
                  ${pos.points.map(pt => `<li>${tr(...pt)}</li>`).join('')}
                </ul>
              </div>
            `).join('')}
          </div>
          ${tagsHtml}
        </article>
      `;
    }
    return `
      <article class="job-card ${j.current ? 'current' : ''} anim-item">
        <div class="job-top">
          <h3 class="job-company">${esc(j.company)}</h3>
          <span class="job-period">${tr(...j.period)}</span>
        </div>
        <div class="job-role">${tr(...j.role)}</div>
        <ul class="job-points">
          ${j.points.map(pt => `<li>${tr(...pt)}</li>`).join('')}
        </ul>
        ${tagsHtml}
      </article>
    `;
  }).join('');
}

function renderFeaturedProjects() {
  const DATA = window.PORTFOLIO_PROJECTS;
  const items = DATA?.items || [];
  const featured = items.filter(p => p.featured);
  const formatTag = DATA?.formatTag || (t => t);

  one('#cards').innerHTML = featured.map(p => {
    const img = imgWithWebp(p.cover(lang));
    const desc = p.cardDesc ? pick(p.cardDesc) : pick(p.shortDesc);
    const isConcept = Boolean(p.isConcept);
    return `
      <a class="p-card anim-item" href="projects/${p.slug}/index.html">
        <div class="p-card-media is-loading">
          <img
            src="${img.webp}"
            data-fallback="${img.fallback}"
            width="640"
            height="400"
            alt="${esc(p.title)} — ${esc(pick(p.categoryLabel))}"
            loading="lazy"
            decoding="async"
          >
        </div>
        <div class="p-card-body">
          <div class="p-card-top">
            <span class="p-num-cat"><span class="p-num-tag">${p.num}</span><span>${esc(pick(p.categoryLabel))}</span></span>
            <span class="p-status-tag ${isConcept ? 'is-concept' : ''}">${esc(pick(p.statusBadge))}</span>
          </div>
          <h3 class="p-title">${esc(p.title)}</h3>
          <p class="p-desc">${esc(desc)}</p>

          <div class="p-meta-line">
            <span><strong>${tr('Role', 'Rôle')}:</strong> ${esc(pick(p.role))}</span>
          </div>

          <div class="p-tags">
            ${p.technologies.slice(0, 4).map(t => `<span>${esc(formatTag(t, lang))}</span>`).join('')}
          </div>

          <span class="p-card-cta">${tr('View Project', 'Voir le projet')} →</span>
        </div>
      </a>
    `;
  }).join('');

  // Bind image load / fallback handlers so shimmer clears reliably
  all('#cards .p-card-media img').forEach(img => {
    const wrap = img.closest('.p-card-media');
    const clear = () => wrap && wrap.classList.remove('is-loading');
    if (img.complete && img.naturalWidth > 0) clear();
    img.addEventListener('load', clear, { once: true });
    img.addEventListener('error', () => {
      if (img.dataset.fallback && img.getAttribute('src') !== img.dataset.fallback) {
        img.src = img.dataset.fallback;
      } else {
        clear();
      }
    });
  });

  // Dynamic project count in "View All Projects (N)"
  const viewAllLbl = one('#view-all-label');
  if (viewAllLbl) {
    viewAllLbl.textContent = tr(`View All Projects (${items.length})`, `Voir tous les projets (${items.length})`);
  }
}

function renderSkills() {
  one('#skills-grid').innerHTML = skillCategories.map(cat => `
    <div class="skill-cat ${cat.wide ? 'skill-cat-wide' : ''} anim-item">
      <div class="skill-cat-head">
        <span class="skill-cat-icon" aria-hidden="true">${cat.icon}</span>
        <h3>${tr(...cat.title)}</h3>
      </div>
      <div class="skill-items">
        ${cat.items.map(it => {
          const label = Array.isArray(it.name) ? tr(...it.name) : it.name;
          return `
            <span class="skill-chip">
              ${it.icon}
              <span>${esc(label)}</span>
            </span>
          `;
        }).join('')}
      </div>
    </div>
  `).join('');
}

function renderEducation() {
  one('#edu-list').innerHTML = educationList.map(e => `
    <article class="edu-card anim-item">
      <div class="edu-top">
        <span class="edu-period">${tr(...e.period)}</span>
        <span class="edu-school">${tr(...e.school)}</span>
      </div>
      <h3>${tr(...e.degree)}</h3>
      <div class="edu-prog">${tr(...e.program)}</div>
    </article>
  `).join('');
}

// =========================================================================
// SUBTLE ELEMENT-ONLY ENTRANCE OBSERVER (Never blacks out whole sections)
// =========================================================================
let animObs = null;
function initElementAnimations() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = all('.anim-item');
  if (reduced) {
    document.documentElement.classList.remove('js-anim');
    items.forEach(el => el.classList.add('is-in'));
    return;
  }

  document.documentElement.classList.add('js-anim');
  if (animObs) animObs.disconnect();

  const revealVisible = () => {
    const thresholdY = window.innerHeight + 160;
    all('.anim-item:not(.is-in)').forEach(el => {
      if (el.getBoundingClientRect().top <= thresholdY) {
        el.classList.add('is-in');
      }
    });
  };

  animObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        animObs.unobserve(e.target);
      }
    });
  }, { rootMargin: '160px 0px 160px 0px', threshold: 0 });

  items.forEach(el => {
    if (el.getBoundingClientRect().top <= window.innerHeight + 160) {
      el.classList.add('is-in');
    } else {
      animObs.observe(el);
    }
  });

  // Fast-scroll safety net
  if (!window.__fastScrollRevealBound) {
    window.__fastScrollRevealBound = true;
    window.addEventListener('scroll', revealVisible, { passive: true });
  }
}

// =========================================================================
// LANGUAGE & THEME SWITCHING
// =========================================================================
function updateThemeButton() {
  const light = document.documentElement.classList.contains('light');
  const btn = one('#theme');
  const label = light
    ? tr('Switch to dark mode', 'Passer en mode sombre')
    : tr('Switch to light mode', 'Passer en mode clair');
  btn.setAttribute('aria-label', label);
  btn.setAttribute('title', label);
  btn.setAttribute('aria-pressed', String(light));
  btn.innerHTML = light
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4"/></svg>';
  const tc = one('meta[name="theme-color"]');
  if (tc) tc.setAttribute('content', light ? '#FAF9FE' : '#070709');
}

function updateAccessibleLabels() {
  one('#navigation')?.setAttribute('aria-label', tr('Primary navigation', 'Navigation principale'));
  one('#brand-home')?.setAttribute('aria-label', tr('Adham Taha — Home', 'Adham Taha — Accueil'));
  one('#nav-cv')?.setAttribute('aria-label', tr('Download CV', 'Télécharger le CV'));
  one('#language')?.setAttribute('aria-label', tr('Passer en français', 'Switch to English'));
  one('#menu')?.setAttribute('aria-label', tr('Toggle menu', 'Ouvrir le menu'));
  one('#back-top')?.setAttribute('aria-label', tr('Back to top', 'Haut de page'));
  one('#back-top')?.setAttribute('title', tr('Back to top', 'Haut de page'));
  one('#home')?.setAttribute('aria-label', tr('Introduction', 'Présentation'));
  one('.about-card')?.setAttribute('aria-label', tr('Quick profile details', 'Informations clés du profil'));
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

  renderAboutPillars();
  renderJobs();
  renderFeaturedProjects();
  renderSkills();
  renderEducation();
  updatePlaceholders();
  updateAccessibleLabels();
  updateThemeButton();
  initElementAnimations();
  document.dispatchEvent(new Event('languageupdate'));
}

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
// NAVIGATION, MOBILE MENU, ACTIVE INDICATOR, CLEAN BACK-TO-TOP URL
// =========================================================================
const nav = one('#navigation');
const menuBtn = one('#menu');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
}
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => {
  const link = e.target.closest('a');
  if (!link) return;
  setMenu(false);
  if (link.getAttribute('href') === '#home') {
    e.preventDefault();
    scrollHomeClean();
  }
});
document.addEventListener('click', e => {
  if (!e.target.closest('#menu') && !e.target.closest('#navigation')) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menuBtn.focus();
  }
});

function scrollHomeClean() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (window.location.hash) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}

const backTop = one('#back-top');
backTop.addEventListener('click', scrollHomeClean);
one('#brand-home')?.addEventListener('click', e => {
  e.preventDefault();
  scrollHomeClean();
});
one('#footer-top')?.addEventListener('click', e => {
  e.preventDefault();
  scrollHomeClean();
});

function onScroll() {
  let current = 'home';
  all('main > section[id]').forEach(sec => {
    if (sec.getBoundingClientRect().top <= window.innerHeight * 0.36) current = sec.id;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10) {
    current = 'contact';
  }
  all('#navigation a').forEach(a => {
    const isActive = a.getAttribute('href') === '#' + current;
    a.classList.toggle('active', isActive);
    if (isActive) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
  backTop.classList.toggle('show', window.scrollY > 420);
}
window.addEventListener('scroll', onScroll, { passive: true });

one('#copy-email').addEventListener('click', async () => {
  const lbl = one('#copy-email-lbl');
  try {
    await navigator.clipboard.writeText('adhamtaha@adhamtaha.com');
    lbl.textContent = tr('Copied!', 'Copié !');
    setTimeout(() => { lbl.textContent = tr('Copy email', 'Copier l’e-mail'); }, 2200);
  } catch {
    window.location.href = 'mailto:adhamtaha@adhamtaha.com';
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

  [fName, fEmail, fMsg].forEach(el => {
    el.classList.remove('invalid');
    el.removeAttribute('aria-invalid');
  });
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
    fName.setAttribute('aria-invalid', 'true');
    errName.textContent = tr('Please enter your name (at least 2 characters).', 'Veuillez saisir votre nom (2 caractères minimum).');
    valid = false;
  }
  if (!emailRx.test(emailVal)) {
    fEmail.classList.add('invalid');
    fEmail.setAttribute('aria-invalid', 'true');
    errEmail.textContent = tr('Please enter a valid email address.', 'Veuillez saisir une adresse e-mail valide.');
    valid = false;
  }
  if (msgVal.length < 10) {
    fMsg.classList.add('invalid');
    fMsg.setAttribute('aria-invalid', 'true');
    errMsg.textContent = tr('Please write a short message (at least 10 characters).', 'Veuillez rédiger un message (10 caractères minimum).');
    valid = false;
  }
  if (!valid) {
    one('#message .invalid')?.focus();
    return;
  }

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
      'Delivery could not be confirmed. You can email me directly at adhamtaha@adhamtaha.com.',
      'Envoi non confirmé. Vous pouvez m’écrire directement à adhamtaha@adhamtaha.com.'
    );
    status.className = 'err';
  } finally {
    clearTimeout(timeout);
    submit.disabled = false;
    submit.innerHTML = origLabel;
  }
});

renderAll();
onScroll();
