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
// PROFESSIONAL EXPERIENCE (Authoritative from CV)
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
// EDUCATION (Master's & Bachelor's only — no TGI)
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

function renderFeaturedProjects() {
  const featured = (window.PORTFOLIO_PROJECTS?.items || []).filter(p => p.featured);
  one('#cards').innerHTML = featured.map((p, idx) => `
    <a class="p-card" href="projects/${p.slug}/index.html" style="animation-delay:${idx * 45}ms">
      <div class="p-card-media">
        <div class="p-card-badges">
          <span class="p-num">${p.num}</span>
          <span class="p-status">${esc(pick(p.statusBadge))}</span>
        </div>
        <img src="${p.cover(lang)}" alt="${esc(p.title)} — ${esc(pick(p.categoryLabel))}" loading="lazy">
      </div>
      <div class="p-card-body">
        <span class="p-cat">${esc(pick(p.categoryLabel))}</span>
        <h3 class="p-title">${esc(p.title)}</h3>
        <p class="p-desc">${esc(pick(p.shortDesc))}</p>

        <div class="p-meta-list">
          <span><strong>${tr('Role', 'Rôle')}:</strong> ${esc(pick(p.role))}</span>
          ${p.duration ? `<span><strong>${tr('Period', 'Période')}:</strong> ${esc(pick(p.duration))}</span>` : ''}
          ${p.teamSize ? `<span><strong>${tr('Team', 'Équipe')}:</strong> ${esc(pick(p.teamSize))}</span>` : ''}
        </div>

        <div class="p-tags">
          ${p.technologies.slice(0, 5).map(t => `<span>${esc(t)}</span>`).join('')}
        </div>

        <span class="p-card-cta">${tr('View Project', 'Voir le projet')} →</span>
      </div>
    </a>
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
// LANGUAGE & THEME SWITCHING
// =========================================================================
function updateThemeButton() {
  const light = document.documentElement.classList.contains('light');
  const btn = one('#theme');
  btn.setAttribute('aria-label', light ? tr('Switch to dark mode', 'Passer en mode sombre') : tr('Switch to light mode', 'Passer en mode clair'));
  btn.setAttribute('title', light ? tr('Switch to dark mode', 'Passer en mode sombre') : tr('Switch to light mode', 'Passer en mode clair'));
  btn.setAttribute('aria-pressed', String(light));
  btn.innerHTML = light
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4"/></svg>';
  const tc = one('meta[name="theme-color"]');
  if (tc) tc.setAttribute('content', light ? '#FAF9FE' : '#070709');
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
  one('#back-top').setAttribute('aria-label', tr('Back to top', 'Haut de page'));

  renderAboutPillars();
  renderJobs();
  renderFeaturedProjects();
  renderSkills();
  renderEducation();
  updatePlaceholders();
  updateThemeButton();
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

const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });
all('.reveal').forEach(el => revealObs.observe(el));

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

renderAll();
onScroll();
