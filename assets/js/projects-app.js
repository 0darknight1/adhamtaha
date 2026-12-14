'use strict';

// Shared controller for /projects/ listing page and all /projects/<slug>/ case-study pages.
(() => {
  const DATA = window.PORTFOLIO_PROJECTS;
  if (!DATA) return;

  const rootAttr = document.body.dataset.root || '../'; // '../' on /projects/, '../../' on /projects/<slug>/
  const pageType = document.body.dataset.page || 'listing';
  const currentSlug = document.body.dataset.slug || '';

  const STORAGE_KEY = 'portfolio_settings';
  const LISTING_STATE_KEY = 'projects_listing_state';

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

  function applyTheme() {
    document.documentElement.classList.toggle('light', settings.theme === 'light');
  }

  // =========================================================================
  // HEADER & FOOTER (Consistent with Homepage)
  // =========================================================================
  function renderHeaderFooter() {
    const hdr = document.getElementById('site-header');
    if (hdr) {
      hdr.innerHTML = `
        <a href="${rootAttr}index.html#home" class="brand" aria-label="Adham Taha — Home">
          <img src="${rootAttr}assets/at.svg" alt="" width="28" height="28" class="brand-mark">
          <span>ADHAM<b>.</b></span>
        </a>
        <nav id="navigation" aria-label="Primary navigation">
          <a href="${rootAttr}index.html#home">${tr('Home', 'Accueil')}</a>
          <a href="${rootAttr}index.html#about">${tr('About', 'Profil')}</a>
          <a href="${rootAttr}index.html#experience">${tr('Experience', 'Parcours')}</a>
          <a href="${rootAttr}projects/index.html" class="active">${tr('Projects', 'Projets')}</a>
          <a href="${rootAttr}index.html#skills">${tr('Skills', 'Compétences')}</a>
          <a href="${rootAttr}index.html#education">${tr('Education', 'Formation')}</a>
          <a href="${rootAttr}index.html#contact">${tr('Contact', 'Contact')}</a>
        </nav>
        <div class="tools">
          <a href="${rootAttr}Adham-Taha-CV.pdf" download class="nav-cv" aria-label="${tr('Download CV', 'Télécharger CV')}">
            <span>CV</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v13m-5-5 5 5 5-5M4 18v3h16v-3"/></svg>
          </a>
          <button id="language" type="button" aria-label="${tr('Passer en français', 'Switch to English')}">${tr('FR', 'EN')}</button>
          <button id="theme" type="button" aria-pressed="${settings.theme === 'light'}" title="${settings.theme === 'light' ? tr('Switch to dark mode', 'Passer en mode sombre') : tr('Switch to light mode', 'Passer en mode clair')}" aria-label="${settings.theme === 'light' ? tr('Switch to dark mode', 'Passer en mode sombre') : tr('Switch to light mode', 'Passer en mode clair')}">
            ${settings.theme === 'light'
              ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
              : '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4"/></svg>'}
          </button>
          <button id="menu" type="button" aria-controls="navigation" aria-expanded="false" aria-label="Menu"><i></i><i></i></button>
        </div>
      `;

      hdr.querySelector('#language').onclick = () => {
        lang = lang === 'en' ? 'fr' : 'en';
        settings.lang = lang;
        saveSettings({ lang });
        renderPage();
      };
      hdr.querySelector('#theme').onclick = () => {
        settings.theme = settings.theme === 'light' ? 'dark' : 'light';
        saveSettings({ theme: settings.theme });
        applyTheme();
        renderHeaderFooter();
      };
      const nav = hdr.querySelector('#navigation');
      const menuBtn = hdr.querySelector('#menu');
      menuBtn.onclick = () => {
        const open = nav.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(open));
      };
      nav.addEventListener('click', e => {
        if (e.target.matches('a')) {
          nav.classList.remove('open');
          menuBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    const ftr = document.getElementById('site-footer');
    if (ftr) {
      ftr.innerHTML = `
        <div class="footer-left">
          <img src="${rootAttr}assets/at.svg" alt="" width="20" height="20">
          <span>© 2026 Adham Taha · ${tr('Tangier, Morocco', 'Tanger, Maroc')}</span>
        </div>
        <div class="footer-links">
          <a href="${rootAttr}index.html">${tr('Portfolio Home', 'Accueil')}</a>
          <a href="${rootAttr}projects/index.html">${tr('All Projects', 'Tous les Projets')}</a>
          <a href="https://github.com/0darknight1" target="_blank" rel="noopener">GitHub</a>
          <a href="https://www.linkedin.com/in/adham-taha-694370285/" target="_blank" rel="noopener">LinkedIn</a>
          <a href="${rootAttr}Adham-Taha-CV.pdf" download>${tr('Download CV', 'Télécharger CV')}</a>
        </div>
      `;
    }
  }

  // =========================================================================
  // LISTING PAGE (/projects/index.html)
  // =========================================================================
  let activeCategory = 'all';

  function loadListingState() {
    try {
      const urlCat = new URLSearchParams(window.location.search).get('category');
      if (urlCat && DATA.categories.some(c => c.id === urlCat)) {
        activeCategory = urlCat;
        return null;
      }
      const saved = JSON.parse(sessionStorage.getItem(LISTING_STATE_KEY) || 'null');
      if (saved && saved.category && DATA.categories.some(c => c.id === saved.category)) {
        activeCategory = saved.category;
        return saved;
      }
    } catch {}
    return null;
  }

  function saveListingState(scrollY = window.scrollY) {
    try {
      sessionStorage.setItem(LISTING_STATE_KEY, JSON.stringify({
        category: activeCategory,
        scrollY,
        restorePending: true
      }));
    } catch {}
  }

  function renderListingPage(restoredState = null) {
    document.title = tr('Projects — Adham Taha | Full-Stack Developer & ERP', 'Projets — Adham Taha | Développeur Full-Stack & ERP');
    const main = document.getElementById('projects-root');
    const filtered = activeCategory === 'all'
      ? DATA.items
      : DATA.items.filter(p => p.categories.includes(activeCategory));

    main.innerHTML = `
      <div class="proj-wrap">
        <a href="${rootAttr}index.html#projects" class="back-link">← ${tr('Back to Home', 'Retour à l’accueil')}</a>

        <div class="proj-listing-head">
          <div class="index">03 <i></i> <span>${tr('Complete Portfolio Archive', 'Catalogue Complet')}</span></div>
          <h1>${tr('Projects', 'Projets')}</h1>
          <p>${tr(
            'A complete overview of my software engineering work across ERP platforms, e-commerce systems, corporate websites, educational architecture, and business management applications. Select any project to inspect its full technical case study and screenshots.',
            'Aperçu complet de mes réalisations en développement logiciel : systèmes ERP, plateformes e-commerce, sites corporate, architecture éducative et applications de gestion métier. Cliquez sur un projet pour consulter son étude de cas détaillée et ses captures.'
          )}</p>
        </div>

        <div class="proj-filters-wrap">
          <div class="proj-filter-pills" role="tablist" aria-label="${tr('Filter projects by category', 'Filtrer les projets par catégorie')}">
            ${DATA.categories.map(c => {
              const cnt = c.id === 'all' ? DATA.items.length : DATA.items.filter(p => p.categories.includes(c.id)).length;
              return `<button type="button" class="proj-filter-pill ${activeCategory === c.id ? 'active' : ''}"
                role="tab" aria-selected="${activeCategory === c.id}" data-cat="${c.id}">
                ${esc(pick(c))} (${cnt})
              </button>`;
            }).join('')}
          </div>
          <span class="proj-count-meta">${filtered.length} ${tr('project(s) displayed', 'projet(s) affiché(s)')}</span>
        </div>

        <div class="p-grid" id="p-grid">
          ${filtered.map((p, idx) => `
            <a class="p-card" href="./${p.slug}/index.html" data-slug="${p.slug}" style="animation-delay:${Math.min(idx * 40, 240)}ms">
              <div class="p-card-media">
                <div class="p-card-badges">
                  <span class="p-num">${p.num}</span>
                  <span class="p-status">${esc(pick(p.statusBadge))}</span>
                </div>
                <img src="${rootAttr}${p.cover(lang)}" alt="${esc(p.title)} — ${esc(pick(p.categoryLabel))}" loading="lazy">
              </div>
              <div class="p-card-body">
                <span class="p-cat">${esc(pick(p.categoryLabel))}</span>
                <h2 class="p-title">${esc(p.title)}</h2>
                <p class="p-desc">${esc(pick(p.shortDesc))}</p>

                <div class="p-meta-list">
                  <span><strong>${tr('Role', 'Rôle')}:</strong> ${esc(pick(p.role))}</span>
                  ${p.duration ? `<span><strong>${tr('Period', 'Période')}:</strong> ${esc(pick(p.duration))}</span>` : ''}
                  ${p.teamSize ? `<span><strong>${tr('Team', 'Équipe')}:</strong> ${esc(pick(p.teamSize))}</span>` : ''}
                </div>

                <div class="p-tags">
                  ${p.technologies.slice(0, 5).map(tg => `<span>${esc(tg)}</span>`).join('')}
                </div>

                <span class="p-card-cta">${tr('View Project', 'Voir le projet')} →</span>
              </div>
            </a>
          `).join('')}
        </div>
      </div>
    `;

    main.querySelectorAll('.proj-filter-pill').forEach(btn => {
      btn.onclick = () => {
        activeCategory = btn.dataset.cat;
        const url = new URL(window.location.href);
        if (activeCategory === 'all') url.searchParams.delete('category');
        else url.searchParams.set('category', activeCategory);
        window.history.replaceState({}, '', url.toString());
        saveListingState(0);
        renderListingPage(null);
      };
    });

    main.querySelectorAll('.p-card').forEach(card => {
      card.addEventListener('click', () => {
        saveListingState(window.scrollY);
      });
    });

    if (restoredState && restoredState.restorePending && Number.isFinite(restoredState.scrollY)) {
      try {
        sessionStorage.setItem(LISTING_STATE_KEY, JSON.stringify({ ...restoredState, restorePending: false }));
      } catch {}
      requestAnimationFrame(() => window.scrollTo({ top: restoredState.scrollY, behavior: 'instant' }));
    }
  }

  // =========================================================================
  // INDIVIDUAL CASE STUDY PAGE (/projects/<slug>/index.html)
  // =========================================================================
  let currentShots = [];
  let lbIndex = 0;

  function renderDetailPage() {
    const idx = DATA.items.findIndex(p => p.slug === currentSlug);
    const p = DATA.items[idx >= 0 ? idx : 0];
    const prev = DATA.items[(idx - 1 + DATA.items.length) % DATA.items.length];
    const next = DATA.items[(idx + 1) % DATA.items.length];
    currentShots = p.screenshots(lang);

    document.title = `${p.title} — ${pick(p.categoryLabel)} | Adham Taha`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', pick(p.shortDesc));

    const kindLabel = kind => {
      if (kind === 'mobile') return tr('Mobile View', 'Vue Mobile');
      if (kind === 'mockup') return tr('Concept Mockup', 'Maquette Concept');
      return tr('Interface Capture', 'Capture Interface');
    };

    const main = document.getElementById('projects-root');
    main.innerHTML = `
      <div class="proj-wrap">
        <a href="../index.html" class="back-link" id="cs-back-top">← ${tr('Back to Projects', 'Retour aux projets')}</a>

        <header class="cs-hero">
          <div class="cs-kicker-row">
            <span class="cs-cat-badge">${p.num} · ${esc(pick(p.categoryLabel))}</span>
            <span class="cs-status-pill">${esc(pick(p.statusBadge))}</span>
          </div>
          <h1>${esc(p.title)}</h1>
          <p class="cs-lead">${esc(pick(p.shortDesc))}</p>

          <div class="cs-meta-strip">
            <div class="cs-meta-box">
              <small>${tr('My Role', 'Mon Rôle')}</small>
              <strong>${esc(pick(p.role))}</strong>
            </div>
            <div class="cs-meta-box">
              <small>${tr('Category', 'Catégorie')}</small>
              <strong>${esc(pick(p.categoryLabel))}</strong>
            </div>
            ${p.duration ? `
              <div class="cs-meta-box">
                <small>${tr('Project Duration', 'Période')}</small>
                <strong>${esc(pick(p.duration))}</strong>
              </div>` : ''}
            ${p.teamSize ? `
              <div class="cs-meta-box">
                <small>${tr('Team Size', 'Taille d’équipe')}</small>
                <strong>${esc(pick(p.teamSize))}</strong>
              </div>` : ''}
          </div>
        </header>

        <button type="button" class="cs-cover-btn" data-open-lb="0" aria-label="${tr('Enlarge cover screenshot', 'Agrandir la capture principale')}">
          <img src="${rootAttr}${p.cover(lang)}" alt="${esc(p.title)} — ${esc(pick(p.categoryLabel))}">
          <span class="cs-zoom-hint">⤢ ${tr('Click to enlarge gallery', 'Cliquer pour agrandir')} (${currentShots.length})</span>
        </button>

        <div class="cs-body-grid">
          <div class="cs-main-col">
            <section class="cs-card">
              <h2>${tr('Project Overview', 'Présentation du projet')}</h2>
              <p>${esc(pick(p.overview))}</p>
            </section>

            <section class="cs-card">
              <h2>${tr('Business Requirements', 'Besoins métier')}</h2>
              <ul class="cs-list">
                ${p.requirements.map(r => `<li>${esc(pick(r))}</li>`).join('')}
              </ul>
            </section>

            <section class="cs-card">
              <h2>${tr('Main Functionalities', 'Fonctionnalités principales')}</h2>
              <ul class="cs-list">
                ${p.functionalities.map(f => `<li>${esc(pick(f))}</li>`).join('')}
              </ul>
            </section>

            <section class="cs-card">
              <h2>${tr('Technical Challenges & Solutions', 'Défis techniques & solutions')}</h2>
              <div class="cs-challenges">
                ${p.challenges.map(ch => `
                  <div class="cs-challenge-item">
                    <strong>${tr('Challenge', 'Défi')} : ${esc(pick(ch.challenge))}</strong>
                    <p><strong style="display:inline;color:var(--purple-light)">${tr('Solution', 'Solution')} :</strong> ${esc(pick(ch.solution))}</p>
                  </div>
                `).join('')}
              </div>
            </section>
          </div>

          <aside class="cs-side-col">
            <section class="cs-card">
              <h2>${tr('Technologies Used', 'Technologies utilisées')}</h2>
              <div class="cs-tech-wrap">
                ${p.technologies.map(tg => `<span class="cs-tech-pill">${esc(tg)}</span>`).join('')}
              </div>
            </section>

            <section class="cs-card">
              <h2>${tr('My Role & Responsibilities', 'Mon rôle & responsabilités')}</h2>
              <ul class="cs-list">
                ${p.responsibilities.map(r => `<li>${esc(pick(r))}</li>`).join('')}
              </ul>
            </section>

            <section class="cs-card">
              <h2>${tr('Interested in this work?', 'Intéressé par ce projet ?')}</h2>
              <p style="margin-bottom:16px">${tr(
                'Available for full-stack software engineering, ERP implementation, and custom business applications.',
                'Disponible pour un poste développeur full-stack, une mission ERP ou une application sur mesure.'
              )}</p>
              <div style="display:flex;flex-wrap:wrap;gap:10px">
                <a href="${rootAttr}index.html#contact" class="pill primary" style="min-height:42px;padding:0 18px">${tr('Contact Me', 'Me contacter')} ↗</a>
                <a href="${rootAttr}Adham-Taha-CV.pdf" download class="btn-outline" style="min-height:42px;padding:0 16px">${tr('Download CV', 'Mon CV')} ↓</a>
              </div>
            </section>
          </aside>
        </div>

        <!-- SCREENSHOT GALLERY -->
        <section class="cs-gallery-section" id="gallery">
          <div class="cs-gallery-head">
            <div>
              <div class="index" style="margin-bottom:10px"><span>${tr('Visual Walkthrough', 'Galerie Visuelle')}</span></div>
              <h2>${tr('Project Screenshots', 'Captures du projet')}</h2>
            </div>
            <span class="proj-count-meta">${tr('Click any image to view fullscreen · Swipe or use arrow keys', 'Cliquez pour agrandir · Glissez ou utilisez les flèches')}</span>
          </div>
          <div class="cs-gallery-grid">
            ${currentShots.map((s, si) => `
              <button type="button" class="cs-shot-card" data-open-lb="${si}">
                <div class="cs-shot-frame ${s.kind === 'mobile' ? 'is-mobile' : ''}">
                  <span class="cs-shot-type">${esc(kindLabel(s.kind))}</span>
                  <img src="${rootAttr}${s.src}" alt="${esc(p.title)} — ${esc(pick(s.caption))}" loading="lazy">
                </div>
                <div class="cs-shot-cap">${esc(pick(s.caption))}</div>
              </button>
            `).join('')}
          </div>
        </section>

        <!-- PREV / NEXT NAVIGATION -->
        <nav class="cs-pager" aria-label="${tr('Project pagination', 'Navigation entre projets')}">
          <a href="../${prev.slug}/index.html" class="cs-pager-btn">
            <small>← ${tr('Previous Project', 'Projet précédent')}</small>
            <strong>${prev.num} · ${esc(prev.title)}</strong>
          </a>
          <a href="../index.html" class="back-link" style="margin:0">← ${tr('Back to Projects', 'Retour aux projets')}</a>
          <a href="../${next.slug}/index.html" class="cs-pager-btn" style="text-align:right">
            <small>${tr('Next Project', 'Projet suivant')} →</small>
            <strong>${next.num} · ${esc(next.title)}</strong>
          </a>
        </nav>
      </div>
    `;

    main.querySelectorAll('[data-open-lb]').forEach(btn => {
      btn.onclick = () => openLightbox(Number(btn.dataset.openLb));
    });
  }

  // =========================================================================
  // FULLSCREEN & TOUCH-SWIPE LIGHTBOX
  // =========================================================================
  function ensureLightbox() {
    let lb = document.getElementById('proj-lightbox');
    if (lb) return lb;
    lb = document.createElement('div');
    lb.id = 'proj-lightbox';
    lb.className = 'lb-overlay';
    lb.hidden = true;
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Screenshot gallery');
    lb.innerHTML = `
      <div class="lb-top">
        <span class="lb-counter" id="lb-counter"></span>
        <div class="lb-controls">
          <button type="button" class="lb-btn" id="lb-fs" title="Fullscreen">⛶ <span id="lb-fs-lbl">Fullscreen</span></button>
          <button type="button" class="lb-btn" id="lb-close" aria-label="Close">×</button>
        </div>
      </div>
      <div class="lb-stage" id="lb-stage">
        <button type="button" class="lb-arrow prev" id="lb-prev" aria-label="Previous">‹</button>
        <img id="lb-img" src="" alt="">
        <button type="button" class="lb-arrow next" id="lb-next" aria-label="Next">›</button>
      </div>
      <div class="lb-caption" id="lb-caption"></div>
    `;
    document.body.appendChild(lb);

    lb.querySelector('#lb-close').onclick = closeLightbox;
    lb.querySelector('#lb-prev').onclick = () => stepLightbox(-1);
    lb.querySelector('#lb-next').onclick = () => stepLightbox(1);
    lb.querySelector('#lb-fs').onclick = toggleFullscreen;
    lb.addEventListener('click', e => {
      if (e.target === lb || e.target.id === 'lb-stage') closeLightbox();
    });

    // Keyboard navigation (Escape, ArrowLeft, ArrowRight)
    document.addEventListener('keydown', e => {
      if (lb.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
      else if (e.key === 'ArrowRight') stepLightbox(1);
    });

    // Mobile Touch Swipe
    let touchStartX = 0;
    const stage = lb.querySelector('#lb-stage');
    stage.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    stage.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 45) stepLightbox(dx < 0 ? 1 : -1);
    }, { passive: true });

    return lb;
  }

  function updateLightboxView() {
    const lb = ensureLightbox();
    const shot = currentShots[lbIndex];
    if (!shot) return;
    lb.querySelector('#lb-img').src = `${rootAttr}${shot.src}`;
    lb.querySelector('#lb-img').alt = pick(shot.caption);
    lb.querySelector('#lb-caption').textContent = pick(shot.caption);
    lb.querySelector('#lb-counter').textContent = `${lbIndex + 1} / ${currentShots.length}`;
    lb.querySelector('#lb-fs-lbl').textContent = document.fullscreenElement
      ? tr('Exit Fullscreen', 'Quitter plein écran')
      : tr('Fullscreen', 'Plein écran');
    const multi = currentShots.length > 1;
    lb.querySelector('#lb-prev').style.display = multi ? '' : 'none';
    lb.querySelector('#lb-next').style.display = multi ? '' : 'none';
  }

  function openLightbox(index) {
    if (!currentShots.length) return;
    lbIndex = ((index % currentShots.length) + currentShots.length) % currentShots.length;
    const lb = ensureLightbox();
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    updateLightboxView();
    lb.querySelector('#lb-close').focus();
  }

  function stepLightbox(delta) {
    if (!currentShots.length) return;
    lbIndex = (lbIndex + delta + currentShots.length) % currentShots.length;
    updateLightboxView();
  }

  function closeLightbox() {
    const lb = document.getElementById('proj-lightbox');
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    if (lb) lb.hidden = true;
    document.body.style.overflow = '';
  }

  function toggleFullscreen() {
    const lb = document.getElementById('proj-lightbox');
    if (!lb) return;
    if (!document.fullscreenElement) {
      lb.requestFullscreen?.().then(updateLightboxView).catch(() => {});
    } else {
      document.exitFullscreen?.().then(updateLightboxView).catch(() => {});
    }
  }
  document.addEventListener('fullscreenchange', () => {
    const lb = document.getElementById('proj-lightbox');
    if (lb && !lb.hidden) updateLightboxView();
  });

  // Back-to-top button
  const backTop = document.getElementById('back-top');
  if (backTop) {
    backTop.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    window.addEventListener('scroll', () => {
      backTop.classList.toggle('show', window.scrollY > 360);
    }, { passive: true });
  }

  function renderPage(restoredState = null) {
    document.documentElement.lang = lang;
    applyTheme();
    renderHeaderFooter();
    if (pageType === 'listing') renderListingPage(restoredState);
    else renderDetailPage();
  }

  const restored = pageType === 'listing' ? loadListingState() : null;
  renderPage(restored);
})();
