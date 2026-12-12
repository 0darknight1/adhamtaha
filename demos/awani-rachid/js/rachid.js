'use strict';

(() => {
  const { esc, getInitialLang, toast, mountDemoBanner, formatMAD } = window.DemoUtils;
  const { renderSvg } = window.ProductArt;
  const SEED = window.AwaniRachidData;
  const STORAGE_KEY = 'awani_rachid_demo';

  let lang = getInitialLang('en');
  const t = (en, fr) => (lang === 'fr' ? fr : en);
  const pName = p => (typeof p.name === 'string' ? p.name : (p.name[lang] || p.name.en));
  const pDesc = p => (typeof p.desc === 'string' ? p.desc : (p.desc[lang] || p.desc.en));
  const catName = id => {
    const c = state.categories.find(x => x.id === id);
    return c ? (lang === 'fr' ? c.fr : c.en) : id;
  };

  function defaultState() {
    return {
      view: window.location.hash === '#admin' ? 'admin' : 'home', // home | catalog | admin
      adminTab: 'dashboard', // dashboard | products | categories | orders | stock | promos
      search: '',
      category: 'all',
      maxPrice: 3000,
      promoOnly: false,
      sort: 'featured',
      products: JSON.parse(JSON.stringify(SEED.products)),
      categories: JSON.parse(JSON.stringify(SEED.categories)),
      orders: JSON.parse(JSON.stringify(SEED.sampleOrders)),
      cart: [], // [{id, qty}]
      chatOpen: false,
      chatHistory: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return { ...defaultState(), ...parsed };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let charts = [];

  function saveState() {
    try {
      const toSave = { ...state, chatOpen: false };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch {}
  }

  function destroyCharts() {
    charts.forEach(ch => { try { ch.destroy(); } catch {} });
    charts = [];
  }

  function normalizeText(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  // =========================================================================
  // CART LOGIC
  // =========================================================================
  function cartCount() {
    return state.cart.reduce((acc, item) => acc + item.qty, 0);
  }

  function cartLines() {
    return state.cart
      .map(ci => {
        const prod = state.products.find(p => p.id === ci.id);
        return prod ? { ...ci, product: prod } : null;
      })
      .filter(Boolean);
  }

  function cartSubtotal() {
    return cartLines().reduce((sum, l) => sum + l.product.price * l.qty, 0);
  }

  function addToCart(productId, qty = 1) {
    const prod = state.products.find(p => p.id === productId);
    if (!prod) return;
    if (prod.stock <= 0) {
      toast(t('This item is currently out of stock.', 'Cet article est actuellement en rupture de stock.'), 'warn');
      return;
    }
    const existing = state.cart.find(c => c.id === productId);
    const nextQty = (existing ? existing.qty : 0) + qty;
    if (nextQty > prod.stock) {
      toast(t(`Only ${prod.stock} unit(s) available in stock.`, `Seulement ${prod.stock} unité(s) disponible(s) en stock.`), 'warn');
      return;
    }
    if (existing) existing.qty = nextQty;
    else state.cart.push({ id: productId, qty });
    saveState();
    renderHeader();
    renderCartDrawer();
    toast(`${pName(prod)} · ${t('Added to cart', 'Ajouté au panier')}`, 'success');
  }

  function updateCartQty(productId, delta) {
    const idx = state.cart.findIndex(c => c.id === productId);
    if (idx === -1) return;
    const prod = state.products.find(p => p.id === productId);
    const next = state.cart[idx].qty + delta;
    if (next <= 0) {
      state.cart.splice(idx, 1);
    } else if (prod && next <= prod.stock) {
      state.cart[idx].qty = next;
    } else {
      toast(t('Maximum available stock reached.', 'Stock maximum disponible atteint.'), 'warn');
      return;
    }
    saveState();
    renderHeader();
    renderCartDrawer();
  }

  function openCart(open = true) {
    document.getElementById('ar-cart-backdrop').hidden = !open;
    document.getElementById('ar-cart-drawer').hidden = !open;
    if (open) renderCartDrawer();
  }

  // =========================================================================
  // SIMULATED INTELLIGENT SHOPPING ASSISTANT (Local Recommendation Engine)
  // =========================================================================
  function recommendProducts(queryText) {
    const q = normalizeText(queryText);
    // Extract budget if mentioned (e.g. "under 1500", "moins de 500", "< 800 dh", "1500 mad")
    let maxBudget = null;
    const budgetMatch = q.match(/(?:under|below|less than|max|moins de|sous|jusqu'a|jusqua|<|budget)?\s*(\d{2,5})\s*(?:dh|mad|dhs)?/);
    if (budgetMatch) {
      const val = Number(budgetMatch[1]);
      if (val >= 50 && val <= 20000) maxBudget = val;
    }

    const wantsPromo = /(promo|promotion|deal|discount|solde|offre|sale|remise)/.test(q);
    const wantsCheap = /(cheap|inexpensive|affordable|budget|pas cher|economique|abordable|petit prix)/.test(q);
    const wantsGift = /(gift|cadeau|present|offrir)/.test(q);

    const catKeywords = {
      coffee: ['coffee', 'cafe', 'cafetiere', 'espresso', 'expresso', 'moka', 'grinder', 'moulin', 'cappuccino', 'latte'],
      kettles: ['kettle', 'bouilloire', 'tea', 'the', 'water', 'eau'],
      blenders: ['blender', 'mixeur', 'smoothie', 'smoothies', 'juice', 'jus', 'ice', 'glace', 'mixer', 'batteur'],
      airfryers: ['air fryer', 'airfryer', 'friteuse', 'sans huile', 'crispy', 'fries', 'frites'],
      appliances: ['oven', 'four', 'robot', 'petrin', 'stand mixer', 'induction', 'plaque', 'processor', 'hachoir', 'appliance', 'electromenager', 'cuisine', 'kitchen'],
      cookware: ['pan', 'poele', 'casserole', 'cocotte', 'pot', 'cookware', 'fonte', 'inox'],
      accessories: ['knife', 'couteau', 'utensil', 'ustensile', 'spatula', 'accessory', 'accessoire'],
      household: ['vacuum', 'aspirateur', 'iron', 'fer', 'repasser', 'household', 'maison', 'menage']
    };

    const matchedCats = new Set();
    for (const [catId, words] of Object.entries(catKeywords)) {
      if (words.some(w => q.includes(w))) matchedCats.add(catId);
    }

    const tokens = q.split(/[^a-z0-9]+/).filter(w => w.length >= 3);

    const scored = state.products
      .filter(p => p.stock > 0)
      .map(p => {
        let score = 0;
        const hay = normalizeText(`${p.name.en} ${p.name.fr} ${p.desc.en} ${p.desc.fr} ${p.shortSpec} ${p.keywords}`);
        if (matchedCats.has(p.cat)) score += 35;
        tokens.forEach(tok => {
          if (hay.includes(tok)) score += 12;
        });
        if (wantsPromo && p.promo) score += 40;
        if (wantsGift && p.price <= (maxBudget || 500)) score += 20;
        if (wantsCheap && p.price <= (maxBudget || 500)) score += 25;
        if (maxBudget !== null) {
          if (p.price <= maxBudget) score += 22;
          else score -= 80;
        }
        if (p.promo) score += 4;
        return { product: p, score };
      })
      .filter(x => {
        if (maxBudget !== null && x.product.price > maxBudget) return false;
        if (wantsPromo && !x.product.promo) return false;
        return x.score > 10 || wantsCheap || wantsPromo || wantsGift || maxBudget !== null;
      })
      .sort((a, b) => {
        if (wantsCheap && b.score === a.score) return a.product.price - b.product.price;
        if (b.score !== a.score) return b.score - a.score;
        return a.product.price - b.product.price;
      })
      .slice(0, 4)
      .map(x => x.product);

    let reply = '';
    if (!scored.length) {
      reply = t(
        'I could not find an exact match for that criteria in our demo catalog. Try raising your budget or asking about coffee machines, blenders, air fryers, or gifts under 500 DH.',
        'Je n’ai pas trouvé de produit correspondant exactement à ces critères. Essayez d’élargir votre budget ou demandez nos cafetières, blenders, friteuses sans huile ou cadeaux sous 500 DH.'
      );
    } else if (wantsPromo) {
      reply = t(
        `Here are ${scored.length} promotional offers currently active in the store:`,
        `Voici ${scored.length} produits actuellement en promotion dans notre catalogue :`
      );
    } else if (maxBudget !== null) {
      reply = t(
        `Here are the best matching products under ${formatMAD(maxBudget)} based on specs and availability:`,
        `Voici les meilleures recommandations sous ${formatMAD(maxBudget)} selon vos critères :`
      );
    } else if (wantsCheap) {
      reply = t(
        'Here are our most affordable kitchen & home appliances in stock:',
        'Voici nos appareils et équipements de cuisine les plus abordables en stock :'
      );
    } else {
      reply = t(
        `Based on your request, here are ${scored.length} recommended products:`,
        `Selon votre recherche, voici ${scored.length} produits recommandés :`
      );
    }
    return { reply, products: scored };
  }

  function askAssistant(promptText) {
    const clean = promptText.trim();
    if (!clean) return;
    state.chatOpen = true;
    const { reply, products } = recommendProducts(clean);
    state.chatHistory.push({ role: 'user', text: clean });
    state.chatHistory.push({ role: 'bot', text: reply, productIds: products.map(p => p.id) });
    if (state.chatHistory.length > 24) state.chatHistory = state.chatHistory.slice(-24);
    renderAssistant();
  }

  // =========================================================================
  // PDF ORDER SUMMARY (jsPDF)
  // =========================================================================
  function downloadOrderPdf(order) {
    const jsPDF = window.jspdf?.jsPDF;
    if (!jsPDF) {
      toast(t('PDF library unavailable.', 'Bibliothèque PDF indisponible.'), 'error');
      return;
    }
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    doc.setFillColor(36, 24, 18);
    doc.rect(0, 0, 210, 34, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.text('Awani Rachid', 16, 17);
    doc.setFontSize(10);
    doc.setTextColor(248, 212, 157);
    doc.text(t('ORDER SUMMARY (INTERACTIVE DEMO)', 'RÉCAPITULATIF DE COMMANDE (DÉMO)'), 16, 25);
    doc.setTextColor(255, 255, 255);
    doc.text(order.id, 194, 17, { align: 'right' });
    doc.text(order.date, 194, 25, { align: 'right' });

    doc.setTextColor(36, 24, 18);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text(`${t('Customer', 'Client')}: `, 16, 46);
    doc.setFont('helvetica', 'normal');
    doc.text(`${order.customer} · ${order.city} · ${order.phone}`, 40, 46);
    doc.text(t('Sample demonstration order — no payment processed.', 'Commande fictive de démonstration — aucun paiement effectué.'), 16, 53);

    // Table header
    let y = 66;
    doc.setFillColor(243, 234, 224);
    doc.rect(16, y - 6, 178, 9, 'F');
    doc.setFont('helvetica', 'bold');
    doc.text('Ref', 18, y);
    doc.text(t('Product', 'Produit'), 44, y);
    doc.text(t('Qty', 'Qté'), 132, y);
    doc.text(t('Unit', 'Prix U.'), 148, y);
    doc.text('Total', 174, y);
    y += 9;

    doc.setFont('helvetica', 'normal');
    order.items.forEach(it => {
      doc.text(String(it.ref), 18, y);
      const shortTitle = doc.splitTextToSize(String(it.name), 84)[0];
      doc.text(shortTitle, 44, y);
      doc.text(String(it.qty), 134, y);
      doc.text(`${it.price} MAD`, 148, y);
      doc.text(`${it.price * it.qty} MAD`, 174, y);
      doc.setDrawColor(230, 218, 205);
      doc.line(16, y + 3, 194, y + 3);
      y += 10;
    });

    y += 6;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.text(`${t('Total Payable', 'Total à payer')}: ${order.total.toLocaleString('fr-MA')} MAD`, 194, y, { align: 'right' });
    doc.setFontSize(8.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(102, 85, 74);
    doc.text('Awani Rachid Interactive Demo · Portfolio of Adham Taha', 16, 286);

    doc.save(`${order.id}.pdf`);
    toast(t(`Downloaded ${order.id}.pdf`, `${order.id}.pdf téléchargé`), 'success');
  }

  // =========================================================================
  // RENDER: BANNER, HEADER, FOOTER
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
        toast(t('Awani Rachid demo restored to initial catalog.', 'Catalogue initial Awani Rachid restauré.'), 'success');
      }
    });
  }

  function renderHeader() {
    const hdr = document.getElementById('ar-header');
    hdr.innerHTML = `
      <div class="ar-container ar-header-row">
        <a href="#home" class="ar-brand" id="ar-brand-home">
          <span class="ar-brand-badge">AR</span>
          <span>Awani Rachid</span>
        </a>

        <div class="ar-search-wrap">
          <div class="ar-search-box">
            <span aria-hidden="true">🔍</span>
            <input type="search" id="ar-search-input" value="${esc(state.search)}"
              placeholder="${t('Search coffee machines, blenders, air fryers…', 'Rechercher cafetières, blenders, friteuses…')}"
              aria-label="${t('Search products', 'Rechercher des produits')}">
          </div>
          <div class="ar-suggestions" id="ar-suggestions" hidden></div>
        </div>

        <nav class="ar-nav-links" aria-label="Store navigation">
          <button type="button" class="ar-nav-btn ${state.view === 'home' ? 'active' : ''}" data-view="home">${t('Home', 'Accueil')}</button>
          <button type="button" class="ar-nav-btn ${state.view === 'catalog' ? 'active' : ''}" data-view="catalog">${t('Catalog', 'Catalogue')}</button>
          <button type="button" class="ar-nav-btn" id="ar-nav-ai">✨ ${t('Assistant', 'Assistant IA')}</button>
          <button type="button" class="ar-nav-btn admin-pill ${state.view === 'admin' ? 'active' : ''}" data-view="admin">⚙ ${t('Admin Demo', 'Admin Démo')}</button>
          <button type="button" class="ar-cart-btn" id="ar-open-cart">
            ${t('Cart', 'Panier')} <b>${cartCount()}</b>
          </button>
        </nav>
      </div>
    `;

    hdr.querySelector('#ar-brand-home').onclick = e => {
      e.preventDefault();
      state.view = 'home';
      saveState();
      renderAll();
    };

    hdr.querySelectorAll('[data-view]').forEach(btn => {
      btn.onclick = () => {
        state.view = btn.dataset.view;
        saveState();
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    });

    hdr.querySelector('#ar-nav-ai').onclick = () => {
      state.chatOpen = true;
      renderAssistant();
    };
    hdr.querySelector('#ar-open-cart').onclick = () => openCart(true);

    // Search input + live suggestions
    const inp = hdr.querySelector('#ar-search-input');
    const sugBox = hdr.querySelector('#ar-suggestions');
    inp.addEventListener('input', () => {
      state.search = inp.value;
      const q = normalizeText(state.search.trim());
      if (!q) {
        sugBox.hidden = true;
        if (state.view === 'catalog') renderCatalogGrid();
        return;
      }
      const matches = state.products
        .filter(p => normalizeText(`${p.name.en} ${p.name.fr} ${p.keywords} ${p.ref}`).includes(q))
        .slice(0, 5);
      if (!matches.length) {
        sugBox.innerHTML = `<div class="ar-sug-item" style="color:var(--sub)">${t('No direct matches — try asking the Shopping Assistant!', 'Aucun résultat direct — essayez l’Assistant d’achat !')}</div>`;
      } else {
        sugBox.innerHTML = matches.map(p => `
          <button type="button" class="ar-sug-item" data-pid="${p.id}">
            <span><strong>${esc(pName(p))}</strong><br><small style="color:var(--sub)">${esc(catName(p.cat))}</small></span>
            <strong style="color:var(--accent)">${formatMAD(p.price)}</strong>
          </button>
        `).join('');
        sugBox.querySelectorAll('[data-pid]').forEach(b => {
          b.onclick = () => {
            sugBox.hidden = true;
            openProductModal(b.dataset.pid);
          };
        });
      }
      sugBox.hidden = false;
      if (state.view === 'catalog') renderCatalogGrid();
    });
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        sugBox.hidden = true;
        state.view = 'catalog';
        saveState();
        renderAll();
      }
    });
    document.addEventListener('click', e => {
      if (!e.target.closest('.ar-search-wrap')) sugBox.hidden = true;
    });
  }

  function renderFooter() {
    document.getElementById('ar-footer').innerHTML = `
      <div class="ar-container ar-footer-row">
        <div><strong style="color:#fff">Awani Rachid</strong> · ${t('Kitchen & Household Appliances · Demo Storefront & Admin', 'Électroménager & Équipements de Cuisine · Boutique & Admin Démo')}</div>
        <div style="display:flex;gap:18px;flex-wrap:wrap">
          <a href="#" id="ar-foot-cat">${t('Full Catalog', 'Catalogue')}</a>
          <a href="#" id="ar-foot-admin">${t('Admin Dashboard', 'Administration')}</a>
          <a href="../../index.html#projects">← ${t('Return to Portfolio', 'Retour au Portfolio')}</a>
        </div>
      </div>
    `;
    document.getElementById('ar-foot-cat').onclick = e => { e.preventDefault(); state.view = 'catalog'; renderAll(); };
    document.getElementById('ar-foot-admin').onclick = e => { e.preventDefault(); state.view = 'admin'; renderAll(); };
  }

  // =========================================================================
  // PRODUCT CARD HELPER
  // =========================================================================
  function productCardHtml(p) {
    const stockBadge = p.stock <= 0
      ? `<span class="ar-stock-dot out">${t('Out of stock', 'Rupture')}</span>`
      : p.stock <= 8
        ? `<span class="ar-stock-dot low">${t('Low stock', 'Stock faible')} (${p.stock})</span>`
        : `<span class="ar-stock-dot">${t('In stock', 'En stock')}</span>`;
    const discPct = p.promo && p.originalPrice && p.originalPrice > p.price
      ? Math.round((1 - p.price / p.originalPrice) * 100)
      : 0;

    return `
      <article class="ar-card">
        <button type="button" class="ar-card-media" data-open="${p.id}" aria-label="${esc(pName(p))}">
          ${discPct ? `<span class="ar-badge">-${discPct}%</span>` : (p.promo ? `<span class="ar-badge">${t('Offer', 'Promo')}</span>` : '')}
          ${stockBadge}
          ${renderSvg(p.art, { finish: p.finish })}
        </button>
        <div class="ar-card-body">
          <span class="ar-card-cat">${esc(catName(p.cat))}</span>
          <h3 class="ar-card-title" data-open="${p.id}">${esc(pName(p))}</h3>
          <div class="ar-card-spec">${esc(p.shortSpec)}</div>
          <div class="ar-card-foot">
            <div class="ar-price">
              ${formatMAD(p.price)}
              ${p.originalPrice && p.originalPrice > p.price ? `<del>${p.originalPrice} DH</del>` : ''}
            </div>
            <button type="button" class="ar-btn primary sm" data-add="${p.id}" ${p.stock <= 0 ? 'disabled' : ''}>
              + ${t('Add', 'Panier')}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function bindProductButtons(root) {
    root.querySelectorAll('[data-open]').forEach(el => {
      el.onclick = () => openProductModal(el.dataset.open);
    });
    root.querySelectorAll('[data-add]').forEach(btn => {
      btn.onclick = () => addToCart(btn.dataset.add, 1);
    });
  }

  // =========================================================================
  // VIEW 1: HOMEPAGE
  // =========================================================================
  function renderHome() {
    destroyCharts();
    const featured = state.products.filter(p => p.promo).slice(0, 8);
    const heroProd = state.products[0];
    const samplePrompts = [
      t('I want a coffee machine under 1500 DH', 'Je cherche une cafetière sous 1500 DH'),
      t('Which blender is suitable for smoothies?', 'Quel blender convient pour les smoothies ?'),
      t('I need a gift under 500 DH', 'Je cherche un cadeau sous 500 DH'),
      t('Show me promotional products', 'Montre-moi les produits en promotion')
    ];

    const app = document.getElementById('ar-app');
    app.innerHTML = `
      <div class="ar-container">
        <section class="ar-hero">
          <div>
            <span class="ar-kicker">${t('Modern Moroccan Kitchen Store · Demo', 'Boutique Électroménager Moderne · Démo')}</span>
            <h1>${t('Smart appliances for every warm kitchen.', 'L’électroménager pensé pour votre cuisine.')}</h1>
            <p>${t(
              'Explore 22 curated kitchen and household appliances in MAD, ask our simulated shopping assistant for budget-matched recommendations, or test the live synchronized Admin Dashboard.',
              'Découvrez 22 appareils de cuisine et petit électroménager en MAD, interrogez notre assistant d’achat intelligent simulé ou testez le tableau de bord Admin synchronisé.'
            )}</p>
            <div class="ar-hero-actions">
              <button type="button" class="ar-btn primary" id="hero-browse">${t('Explore Full Catalog (22)', 'Explorer le Catalogue (22)')} →</button>
              <button type="button" class="ar-btn dark" id="hero-ai">✨ ${t('Ask Shopping Assistant', 'Assistant d’Achat IA')}</button>
              <button type="button" class="ar-btn outline" id="hero-admin">⚙ ${t('Open Admin Demo', 'Ouvrir Admin Démo')}</button>
            </div>
          </div>
          <div class="ar-hero-art">
            ${renderSvg(heroProd ? heroProd.art : 'espresso', { finish: heroProd ? heroProd.finish : 'copper' })}
          </div>
        </section>

        <section class="ar-promo-strip">
          <div class="ar-promo-card">
            <div><strong>${t('Instant Budget Advisor', 'Assistant par Budget')}</strong><small>${t('Ask in English or French — local matching', 'Demandez en français ou anglais')}</small></div>
            <span style="font-size:24px">✨</span>
          </div>
          <div class="ar-promo-card">
            <div><strong>${t('Live Admin Synchronization', 'Admin Synchronisé en Direct')}</strong><small>${t('Edit prices or stock & see updates instantly', 'Modifiez prix ou stock et voyez l’effet immédiat')}</small></div>
            <span style="font-size:24px">📊</span>
          </div>
          <div class="ar-promo-card">
            <div><strong>${t('PDF Order Summary', 'Récapitulatif PDF')}</strong><small>${t('Simulated checkout with MAD totals', 'Commande simulée avec totaux en MAD')}</small></div>
            <span style="font-size:24px">📄</span>
          </div>
        </section>

        <section class="ar-section">
          <div class="ar-sec-head">
            <h2>${t('Shop by Category', 'Parcourir par Catégorie')}</h2>
            <button type="button" class="ar-btn outline sm" id="home-all-cat">${t('View All Products', 'Tout voir')} →</button>
          </div>
          <div class="ar-cat-chips">
            ${state.categories.map(c => {
              const cnt = state.products.filter(p => p.cat === c.id).length;
              return `<button type="button" class="ar-chip" data-jump-cat="${c.id}">${esc(lang === 'fr' ? c.fr : c.en)} (${cnt})</button>`;
            }).join('')}
          </div>
        </section>

        <section class="ar-section" style="padding-top:8px">
          <div class="ar-sec-head">
            <h2>${t('Promotional Deals & Highlights', 'Offres Promotionnelles & Sélection')}</h2>
            <button type="button" class="ar-btn outline sm" id="home-promo-all">${t('See All Deals', 'Toutes les promos')} →</button>
          </div>
          <div class="ar-grid" id="home-featured-grid">
            ${featured.map(productCardHtml).join('')}
          </div>
        </section>

        <section class="ar-section">
          <div class="ar-ai-callout">
            <div>
              <span class="ar-kicker" style="background:rgba(255,255,255,.14);color:#FCD34D">${t('Simulated Shopping Assistant · Local Engine', 'Assistant d’Achat Simulé · Moteur Local')}</span>
              <h2 style="font:700 30px/1.15 Georgia,serif">${t('Not sure which appliance fits your budget?', 'Besoin d’aide pour choisir le bon appareil ?')}</h2>
              <p>${t('Try one of these real questions — our local recommendation engine matches categories, specs, promotions, and your budget in DH.', 'Essayez une de ces questions — notre moteur local analyse les catégories, caractéristiques, promotions et votre budget en DH.')}</p>
            </div>
            <div class="ar-ai-prompts">
              ${samplePrompts.map(pr => `<button type="button" class="ar-ai-prompt-chip" data-prompt="${esc(pr)}">“${esc(pr)}”</button>`).join('')}
            </div>
          </div>
        </section>
      </div>
    `;

    app.querySelector('#hero-browse').onclick = () => { state.view = 'catalog'; state.category = 'all'; state.promoOnly = false; saveState(); renderAll(); };
    app.querySelector('#hero-ai').onclick = () => { state.chatOpen = true; renderAssistant(); };
    app.querySelector('#hero-admin').onclick = () => { state.view = 'admin'; saveState(); renderAll(); };
    app.querySelector('#home-all-cat').onclick = () => { state.view = 'catalog'; state.category = 'all'; state.promoOnly = false; saveState(); renderAll(); };
    app.querySelector('#home-promo-all').onclick = () => { state.view = 'catalog'; state.category = 'all'; state.promoOnly = true; saveState(); renderAll(); };
    app.querySelectorAll('[data-jump-cat]').forEach(b => {
      b.onclick = () => { state.view = 'catalog'; state.category = b.dataset.jumpCat; state.promoOnly = false; saveState(); renderAll(); };
    });
    app.querySelectorAll('[data-prompt]').forEach(b => {
      b.onclick = () => askAssistant(b.dataset.prompt);
    });
    bindProductButtons(app);
  }

  // =========================================================================
  // VIEW 2: CATALOG & FILTERS
  // =========================================================================
  function getFilteredProducts() {
    const q = normalizeText(state.search.trim());
    let list = state.products.filter(p => {
      if (state.category !== 'all' && p.cat !== state.category) return false;
      if (state.promoOnly && !p.promo) return false;
      if (p.price > state.maxPrice) return false;
      if (q && !normalizeText(`${p.name.en} ${p.name.fr} ${p.shortSpec} ${p.keywords} ${p.ref}`).includes(q)) return false;
      return true;
    });

    if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (state.sort === 'name-asc') list.sort((a, b) => pName(a).localeCompare(pName(b)));
    else if (state.sort === 'name-desc') list.sort((a, b) => pName(b).localeCompare(pName(a)));
    return list;
  }

  function renderCatalog() {
    destroyCharts();
    const app = document.getElementById('ar-app');
    app.innerHTML = `
      <div class="ar-container ar-section">
        <div class="ar-sec-head">
          <div>
            <h2>${state.category === 'all' ? t('Product Catalog', 'Catalogue Produits') : esc(catName(state.category))}</h2>
            <p style="color:var(--sub);margin-top:4px">${t('Filter by category, budget in MAD, or active promotions.', 'Filtrez par catégorie, budget en MAD ou offres promotionnelles.')}</p>
          </div>
          <button type="button" class="ar-btn dark sm" id="cat-ask-ai">✨ ${t('Need Help Choosing?', 'Besoin d’un conseil ?')}</button>
        </div>

        <div class="ar-cat-chips" id="cat-filter-chips">
          <button type="button" class="ar-chip ${state.category === 'all' ? 'active' : ''}" data-cat="all">${t('All Categories', 'Toutes')} (${state.products.length})</button>
          ${state.categories.map(c => {
            const cnt = state.products.filter(p => p.cat === c.id).length;
            return `<button type="button" class="ar-chip ${state.category === c.id ? 'active' : ''}" data-cat="${c.id}">${esc(lang === 'fr' ? c.fr : c.en)} (${cnt})</button>`;
          }).join('')}
        </div>

        <div class="ar-toolbar">
          <div class="ar-toolbar-group">
            <label>${t('Max price', 'Prix max')}: <strong id="max-price-lbl">${formatMAD(state.maxPrice)}</strong>
              <input type="range" id="ar-price-range" min="200" max="3000" step="50" value="${state.maxPrice}" style="vertical-align:middle;margin-left:8px;accent-color:var(--accent)">
            </label>
            <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer">
              <input type="checkbox" id="ar-promo-only" ${state.promoOnly ? 'checked' : ''} style="accent-color:var(--accent)">
              <span>${t('Promotions only', 'Promotions uniquement')}</span>
            </label>
          </div>
          <div class="ar-toolbar-group">
            <span id="ar-result-count" style="color:var(--sub)"></span>
            <select id="ar-sort" aria-label="${t('Sort by', 'Trier par')}">
              <option value="featured" ${state.sort === 'featured' ? 'selected' : ''}>${t('Sort: Featured', 'Tri : Pertinence')}</option>
              <option value="price-asc" ${state.sort === 'price-asc' ? 'selected' : ''}>${t('Price: Low to High', 'Prix : Croissant')}</option>
              <option value="price-desc" ${state.sort === 'price-desc' ? 'selected' : ''}>${t('Price: High to Low', 'Prix : Décroissant')}</option>
              <option value="name-asc" ${state.sort === 'name-asc' ? 'selected' : ''}>${t('Name: A → Z', 'Nom : A → Z')}</option>
              <option value="name-desc" ${state.sort === 'name-desc' ? 'selected' : ''}>${t('Name: Z → A', 'Nom : Z → A')}</option>
            </select>
          </div>
        </div>

        <div class="ar-grid" id="ar-catalog-grid"></div>
      </div>
    `;

    app.querySelector('#cat-ask-ai').onclick = () => { state.chatOpen = true; renderAssistant(); };
    app.querySelectorAll('#cat-filter-chips .ar-chip').forEach(b => {
      b.onclick = () => { state.category = b.dataset.cat; saveState(); renderCatalog(); };
    });
    const range = app.querySelector('#ar-price-range');
    range.oninput = () => {
      state.maxPrice = Number(range.value);
      app.querySelector('#max-price-lbl').textContent = formatMAD(state.maxPrice);
      renderCatalogGrid();
    };
    app.querySelector('#ar-promo-only').onchange = e => {
      state.promoOnly = e.target.checked;
      saveState();
      renderCatalogGrid();
    };
    app.querySelector('#ar-sort').onchange = e => {
      state.sort = e.target.value;
      saveState();
      renderCatalogGrid();
    };
    renderCatalogGrid();
  }

  function renderCatalogGrid() {
    const grid = document.getElementById('ar-catalog-grid');
    if (!grid) return;
    const items = getFilteredProducts();
    const countEl = document.getElementById('ar-result-count');
    if (countEl) countEl.textContent = `${items.length} ${t('product(s)', 'produit(s)')}`;
    if (!items.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;background:#fff;border:1px solid var(--line);border-radius:16px;padding:42px;text-align:center">
        <p style="color:var(--sub);margin-bottom:14px">${t('No products match your active filters.', 'Aucun produit ne correspond à vos filtres.')}</p>
        <button type="button" class="ar-btn outline" id="reset-filters">${t('Clear Filters', 'Réinitialiser les filtres')}</button>
      </div>`;
      grid.querySelector('#reset-filters').onclick = () => {
        state.category = 'all'; state.search = ''; state.maxPrice = 3000; state.promoOnly = false;
        renderHeader(); renderCatalog();
      };
      return;
    }
    grid.innerHTML = items.map(productCardHtml).join('');
    bindProductButtons(grid);
  }

  // =========================================================================
  // PRODUCT DETAILS MODAL (Gallery, Specs, Qty, Related Products)
  // =========================================================================
  function openProductModal(productId) {
    const p = state.products.find(x => x.id === productId);
    if (!p) return;
    let qty = 1;
    let activeView = 'front';
    const related = state.products.filter(x => x.id !== p.id && x.cat === p.cat).slice(0, 3);
    const modal = document.getElementById('ar-modal');

    const draw = () => {
      document.getElementById('ar-modal-body').innerHTML = `
        <div class="ar-detail-grid">
          <div>
            <div class="ar-gallery-main">${renderSvg(p.art, { finish: p.finish, view: activeView })}</div>
            <div class="ar-gallery-thumbs">
              ${['front', 'detail', 'angle'].map(v => `
                <button type="button" class="${activeView === v ? 'active' : ''}" data-gview="${v}" aria-label="${v}">
                  ${renderSvg(p.art, { finish: p.finish, view: v })}
                </button>
              `).join('')}
            </div>
          </div>

          <div>
            <span class="ar-card-cat">${esc(catName(p.cat))} · ${esc(p.ref)}</span>
            <h2 id="ar-modal-title" style="font:700 26px/1.18 Georgia,serif;margin:6px 0 10px">${esc(pName(p))}</h2>
            <div class="ar-price" style="font-size:24px;margin-bottom:12px">
              ${formatMAD(p.price)}
              ${p.originalPrice && p.originalPrice > p.price ? `<del style="font-size:15px">${formatMAD(p.originalPrice)}</del>` : ''}
            </div>
            <p style="color:var(--sub);font-size:14.5px;margin-bottom:14px">${esc(pDesc(p))}</p>

            <div style="font-size:13px;font-weight:600;color:${p.stock > 0 ? 'var(--green)' : 'var(--red)'};margin-bottom:14px">
              ${p.stock > 0 ? `● ${t('In stock', 'En stock')} (${p.stock} ${t('units available', 'unités disponibles')})` : `● ${t('Out of stock', 'Rupture de stock')}`}
            </div>

            <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:18px">
              <div class="ar-qty-ctrl">
                <button type="button" id="m-qty-dec">−</button>
                <strong id="m-qty-val" style="min-width:24px;text-align:center">${qty}</strong>
                <button type="button" id="m-qty-inc">+</button>
              </div>
              <button type="button" class="ar-btn primary" id="m-add-cart" ${p.stock <= 0 ? 'disabled' : ''}>
                ${t('Add to Cart', 'Ajouter au panier')} · ${formatMAD(p.price * qty)}
              </button>
            </div>

            <h3 style="font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:var(--accent);margin-top:16px">${t('Technical Specifications', 'Caractéristiques Techniques')}</h3>
            <table class="ar-spec-table">
              ${(p.specs || []).map(([k, v]) => `<tr><td>${esc(k)}</td><td><strong>${esc(v)}</strong></td></tr>`).join('')}
            </table>
          </div>
        </div>

        ${related.length ? `
          <div style="margin-top:26px;padding-top:18px;border-top:1px solid var(--line)">
            <h3 style="font:700 18px Georgia,serif">${t('Related Products', 'Produits Similaires')}</h3>
            <div class="ar-related-grid">
              ${related.map(r => `
                <button type="button" class="ar-promo-card" style="cursor:pointer;text-align:left" data-rel="${r.id}">
                  <div style="width:52px;height:42px;flex:none">${renderSvg(r.art, { finish: r.finish })}</div>
                  <div><strong style="font-size:13px">${esc(pName(r))}</strong><small style="color:var(--accent);font-weight:700">${formatMAD(r.price)}</small></div>
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}
      `;

      document.querySelectorAll('[data-gview]').forEach(b => {
        b.onclick = () => { activeView = b.dataset.gview; draw(); };
      });
      document.getElementById('m-qty-dec').onclick = () => { if (qty > 1) { qty--; draw(); } };
      document.getElementById('m-qty-inc').onclick = () => { if (qty < p.stock) { qty++; draw(); } };
      document.getElementById('m-add-cart').onclick = () => { addToCart(p.id, qty); modal.close(); };
      document.querySelectorAll('[data-rel]').forEach(b => {
        b.onclick = () => openProductModal(b.dataset.rel);
      });
    };

    draw();
    if (!modal.open) modal.showModal();
  }

  // =========================================================================
  // CART DRAWER & SIMULATED CHECKOUT
  // =========================================================================
  function renderCartDrawer() {
    const drawer = document.getElementById('ar-cart-drawer');
    const lines = cartLines();
    const sub = cartSubtotal();

    drawer.innerHTML = `
      <div class="ar-cart-head">
        <h2 style="font:700 20px Georgia,serif">${t('Shopping Cart', 'Votre Panier')} (${cartCount()})</h2>
        <button type="button" class="ar-btn outline sm" id="ar-close-cart">×</button>
      </div>
      <div class="ar-cart-items">
        ${!lines.length ? `
          <div style="text-align:center;padding:44px 10px;color:var(--sub)">
            <p style="margin-bottom:14px">${t('Your shopping cart is currently empty.', 'Votre panier est actuellement vide.')}</p>
            <button type="button" class="ar-btn primary sm" id="cart-go-shop">${t('Browse Appliances', 'Voir les produits')}</button>
          </div>
        ` : lines.map(l => `
          <div class="ar-cart-item">
            ${renderSvg(l.product.art, { finish: l.product.finish })}
            <div>
              <strong style="font-size:14px;display:block">${esc(pName(l.product))}</strong>
              <small style="color:var(--sub)">${formatMAD(l.product.price)} × ${l.qty}</small>
              <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px">
                <div class="ar-qty-ctrl">
                  <button type="button" data-dec="${l.product.id}">−</button>
                  <span>${l.qty}</span>
                  <button type="button" data-inc="${l.product.id}">+</button>
                </div>
                <strong style="color:var(--accent)">${formatMAD(l.product.price * l.qty)}</strong>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
      ${lines.length ? `
        <div class="ar-cart-foot">
          <div style="display:flex;justify-content:space-between;font-size:14px">
            <span>${t('Delivery (Demo)', 'Livraison (Démo)')}</span>
            <strong style="color:var(--green)">${t('Free', 'Gratuite')}</strong>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:18px;font-weight:700">
            <span>Total</span>
            <span>${formatMAD(sub)}</span>
          </div>
          <button type="button" class="ar-btn primary" id="ar-start-checkout">${t('Proceed to Simulated Checkout', 'Passer à la Commande (Démo)')} →</button>
        </div>
      ` : ''}
    `;

    drawer.querySelector('#ar-close-cart').onclick = () => openCart(false);
    const goShop = drawer.querySelector('#cart-go-shop');
    if (goShop) goShop.onclick = () => { openCart(false); state.view = 'catalog'; renderAll(); };
    drawer.querySelectorAll('[data-dec]').forEach(b => b.onclick = () => updateCartQty(b.dataset.dec, -1));
    drawer.querySelectorAll('[data-inc]').forEach(b => b.onclick = () => updateCartQty(b.dataset.inc, 1));
    const chk = drawer.querySelector('#ar-start-checkout');
    if (chk) chk.onclick = () => { openCart(false); openCheckoutModal(); };
  }

  function openCheckoutModal() {
    const lines = cartLines();
    if (!lines.length) return;
    const total = cartSubtotal();
    const modal = document.getElementById('ar-modal');

    document.getElementById('ar-modal-body').innerHTML = `
      <span class="ar-card-cat">${t('Simulated Checkout · No Real Payment', 'Commande Simulée · Aucun Paiement Réel')}</span>
      <h2 id="ar-modal-title" style="font:700 26px Georgia,serif;margin:6px 0 18px">${t('Complete Demo Order', 'Finaliser la Commande Démo')}</h2>
      <form id="ar-checkout-form" class="ar-form-grid">
        <div class="ar-field">
          <label for="chk-name">${t('Full Name *', 'Nom complet *')}</label>
          <input id="chk-name" required value="Amina Benjelloun">
        </div>
        <div class="ar-field">
          <label for="chk-city">${t('City *', 'Ville *')}</label>
          <select id="chk-city">
            ${['Tangier', 'Casablanca', 'Rabat', 'Marrakech', 'Fes', 'Agadir'].map(c => `<option>${c}</option>`).join('')}
          </select>
        </div>
        <div class="ar-field full">
          <label for="chk-phone">${t('Demo Phone Number *', 'Téléphone (Fictif) *')}</label>
          <input id="chk-phone" required value="0600-000199">
        </div>
        <div class="ar-field full" style="background:var(--bg);padding:14px;border-radius:12px;border:1px solid var(--line)">
          <strong style="display:block;margin-bottom:8px">${t('Order Summary', 'Récapitulatif')} (${cartCount()} ${t('items', 'articles')})</strong>
          ${lines.map(l => `<div style="display:flex;justify-content:space-between;font-size:13.5px;padding:3px 0"><span>${l.qty} × ${esc(pName(l.product))}</span><strong>${formatMAD(l.product.price * l.qty)}</strong></div>`).join('')}
          <div style="display:flex;justify-content:space-between;font-size:16px;font-weight:700;margin-top:8px;padding-top:8px;border-top:1px solid var(--line)">
            <span>Total</span><span>${formatMAD(total)}</span>
          </div>
        </div>
        <div class="ar-field full" style="display:flex;justify-content:flex-end;gap:10px">
          <button type="submit" class="ar-btn primary">${t('Confirm Demo Order', 'Confirmer la Commande Démo')} ✓</button>
        </div>
      </form>
    `;

    document.getElementById('ar-checkout-form').onsubmit = e => {
      e.preventDefault();
      const customer = document.getElementById('chk-name').value.trim();
      const city = document.getElementById('chk-city').value;
      const phone = document.getElementById('chk-phone').value.trim();
      if (!customer || !phone) return;

      const orderNum = `AR-DEMO-${String(1001 + state.orders.length).padStart(4, '0')}`;
      const newOrder = {
        id: orderNum,
        date: new Date().toISOString().slice(0, 10),
        customer,
        city,
        phone,
        status: 'pending',
        total,
        items: lines.map(l => ({ id: l.product.id, ref: l.product.ref, name: pName(l.product), qty: l.qty, price: l.product.price }))
      };

      // Decrement shared demo stock & store order
      lines.forEach(l => { l.product.stock = Math.max(0, l.product.stock - l.qty); });
      state.orders.unshift(newOrder);
      state.cart = [];
      saveState();
      renderHeader();
      if (state.view === 'catalog') renderCatalogGrid();

      // Order Confirmation View
      document.getElementById('ar-modal-body').innerHTML = `
        <div style="text-align:center;padding:12px 0">
          <div style="width:54px;height:54px;border-radius:50%;background:#DCFCE7;color:#15803D;display:inline-grid;place-items:center;font-size:26px;margin-bottom:12px">✓</div>
          <h2 id="ar-modal-title" style="font:700 28px Georgia,serif">${t('Demo Order Confirmed!', 'Commande Démo Confirmée !')}</h2>
          <p style="color:var(--sub);margin:8px 0 18px">${t('Order reference', 'Référence')} <strong>${esc(newOrder.id)}</strong> · ${t('Saved to the Admin Dashboard and stock updated.', 'Enregistrée dans le Dashboard Admin avec mise à jour des stocks.')}</p>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap">
            <button type="button" class="ar-btn primary" id="conf-dl-pdf">${t('Download PDF Order Summary', 'Télécharger le PDF')} ↓</button>
            <button type="button" class="ar-btn outline" id="conf-view-admin">${t('Inspect in Admin Dashboard', 'Voir dans l’Admin')}</button>
          </div>
        </div>
      `;
      document.getElementById('conf-dl-pdf').onclick = () => downloadOrderPdf(newOrder);
      document.getElementById('conf-view-admin').onclick = () => {
        modal.close();
        state.view = 'admin';
        state.adminTab = 'orders';
        saveState();
        renderAll();
      };
      toast(t(`Order ${newOrder.id} recorded!`, `Commande ${newOrder.id} enregistrée !`), 'success');
    };

    if (!modal.open) modal.showModal();
  }

  // =========================================================================
  // ASSISTANT WIDGET RENDERING
  // =========================================================================
  function renderAssistant() {
    const fab = document.getElementById('ar-fab');
    fab.innerHTML = `✨ <span>${t('Shopping Assistant', 'Assistant d’Achat')}</span>`;
    fab.onclick = () => { state.chatOpen = !state.chatOpen; renderAssistant(); };

    const drawer = document.getElementById('ar-chat-drawer');
    drawer.hidden = !state.chatOpen;
    if (!state.chatOpen) return;

    if (!state.chatHistory.length) {
      state.chatHistory.push({
        role: 'bot',
        text: t(
          'Hello! I am the simulated local shopping assistant for Awani Rachid. Tell me what appliance you are looking for and your budget in DH/MAD.',
          'Bonjour ! Je suis l’assistant d’achat local simulé d’Awani Rachid. Indiquez-moi l’appareil recherché et votre budget en DH/MAD.'
        ),
        productIds: []
      });
    }

    const quickPrompts = [
      t('Coffee machine under 1500 DH', 'Cafetière sous 1500 DH'),
      t('Blender for smoothies', 'Blender pour smoothies'),
      t('Gift under 500 DH', 'Cadeau sous 500 DH'),
      t('Show promotional offers', 'Montre-moi les promotions')
    ];

    drawer.innerHTML = `
      <div class="ar-chat-head">
        <div>
          <strong>✨ ${t('Intelligent Shopping Assistant', 'Assistant d’Achat Intelligent')}</strong>
          <small>${t('Simulated Local Engine · No External AI API', 'Moteur Local Simulé · Sans API Externe')}</small>
        </div>
        <button type="button" class="ar-chat-close" id="ar-chat-close" aria-label="Close">×</button>
      </div>
      <div class="ar-chat-body" id="ar-chat-body">
        ${state.chatHistory.map(m => {
          if (m.role === 'user') return `<div class="ar-msg user">${esc(m.text)}</div>`;
          const recs = (m.productIds || []).map(id => state.products.find(p => p.id === id)).filter(Boolean);
          return `
            <div class="ar-msg bot">
              <div>${esc(m.text)}</div>
              ${recs.length ? `
                <div class="ar-rec-list">
                  ${recs.map(p => `
                    <div class="ar-rec-item">
                      ${renderSvg(p.art, { finish: p.finish })}
                      <div>
                        <strong style="font-size:12.5px;display:block">${esc(pName(p))}</strong>
                        <span style="font-size:12px;color:var(--accent);font-weight:700">${formatMAD(p.price)}</span>
                        <div class="ar-rec-actions">
                          <button type="button" class="ar-btn outline sm" style="min-height:26px;padding:0 8px;font-size:11px" data-ai-view="${p.id}">${t('Details', 'Voir')}</button>
                          <button type="button" class="ar-btn primary sm" style="min-height:26px;padding:0 8px;font-size:11px" data-ai-add="${p.id}">+ ${t('Cart', 'Panier')}</button>
                        </div>
                      </div>
                    </div>
                  `).join('')}
                </div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
      <div class="ar-chat-chips">
        ${quickPrompts.map(q => `<button type="button" data-qchip="${esc(q)}">${esc(q)}</button>`).join('')}
      </div>
      <form class="ar-chat-form" id="ar-chat-form">
        <input id="ar-chat-input" placeholder="${t('Ask e.g. coffee machine under 1500 DH…', 'Ex: je cherche une cafetière sous 1500 DH…')}" autocomplete="off">
        <button type="submit" class="ar-btn primary sm">${t('Send', 'Envoyer')}</button>
      </form>
    `;

    const body = drawer.querySelector('#ar-chat-body');
    body.scrollTop = body.scrollHeight;
    drawer.querySelector('#ar-chat-close').onclick = () => { state.chatOpen = false; renderAssistant(); };
    drawer.querySelectorAll('[data-qchip]').forEach(b => b.onclick = () => askAssistant(b.dataset.qchip));
    drawer.querySelectorAll('[data-ai-view]').forEach(b => b.onclick = () => openProductModal(b.dataset.aiView));
    drawer.querySelectorAll('[data-ai-add]').forEach(b => b.onclick = () => addToCart(b.dataset.aiAdd, 1));
    drawer.querySelector('#ar-chat-form').onsubmit = e => {
      e.preventDefault();
      const val = drawer.querySelector('#ar-chat-input').value;
      askAssistant(val);
    };
  }

  // =========================================================================
  // VIEW 3: DEMONSTRATION ADMINISTRATION DASHBOARD (Shared Live Dataset)
  // =========================================================================
  function renderAdmin() {
    destroyCharts();
    const totalRev = state.orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0);
    const lowStock = state.products.filter(p => p.stock <= 8).length;
    const activePromos = state.products.filter(p => p.promo).length;

    const tabs = [
      ['dashboard', t('Dashboard & Charts', 'Tableau de Bord')],
      ['products', t(`Products (${state.products.length})`, `Produits (${state.products.length})`)],
      ['categories', t(`Categories (${state.categories.length})`, `Catégories (${state.categories.length})`)],
      ['orders', t(`Orders (${state.orders.length})`, `Commandes (${state.orders.length})`)],
      ['stock', t('Stock Control', 'Stocks')],
      ['promos', t(`Promotions (${activePromos})`, `Promotions (${activePromos})`)]
    ];

    const app = document.getElementById('ar-app');
    app.innerHTML = `
      <div class="ar-container ar-admin-wrap">
        <div class="ar-sec-head">
          <div>
            <span class="ar-card-cat">${t('Demonstration Administration Interface · Local Synchronized Data', 'Interface d’Administration Démo · Données Locales Synchronisées')}</span>
            <h2>${t('Awani Rachid Admin Panel', 'Administration Awani Rachid')}</h2>
          </div>
          <button type="button" class="ar-btn outline" id="adm-back-store">← ${t('Return to Storefront', 'Retour à la Boutique')}</button>
        </div>

        <div class="ar-admin-tabs">
          ${tabs.map(([k, lbl]) => `<button type="button" class="ar-chip ${state.adminTab === k ? 'active' : ''}" data-atab="${k}">${lbl}</button>`).join('')}
        </div>

        <div id="ar-admin-body"></div>
      </div>
    `;

    app.querySelector('#adm-back-store').onclick = () => { state.view = 'catalog'; saveState(); renderAll(); };
    app.querySelectorAll('[data-atab]').forEach(b => {
      b.onclick = () => { state.adminTab = b.dataset.atab; saveState(); renderAdmin(); };
    });

    const body = document.getElementById('ar-admin-body');

    if (state.adminTab === 'dashboard') {
      body.innerHTML = `
        <div class="ar-kpi-grid">
          <div class="ar-kpi"><small>${t('Demo Revenue', 'Chiffre d’Affaires Démo')}</small><strong>${formatMAD(totalRev)}</strong></div>
          <div class="ar-kpi"><small>${t('Total Orders', 'Commandes')}</small><strong>${state.orders.length}</strong></div>
          <div class="ar-kpi"><small>${t('Catalog Products', 'Produits Actifs')}</small><strong>${state.products.length}</strong></div>
          <div class="ar-kpi"><small>${t('Low Stock Alerts', 'Alertes Stock Faible')}</small><strong style="color:${lowStock ? '#B45309' : 'var(--green)'}">${lowStock}</strong></div>
        </div>
        <div class="ar-charts-grid">
          <div class="ar-panel">
            <h3 style="margin-bottom:14px;font-family:var(--font-display)">${t('Inventory Value by Category (MAD)', 'Valeur de Stock par Catégorie (MAD)')}</h3>
            <canvas id="ar-chart-cat" height="190"></canvas>
          </div>
          <div class="ar-panel">
            <h3 style="margin-bottom:14px;font-family:var(--font-display)">${t('Orders by Status', 'Commandes par Statut')}</h3>
            <canvas id="ar-chart-ord" height="190"></canvas>
          </div>
        </div>
      `;
      if (window.Chart) {
        const catLabels = state.categories.map(c => lang === 'fr' ? c.fr : c.en);
        const catVals = state.categories.map(c => state.products.filter(p => p.cat === c.id).reduce((s, p) => s + p.price * p.stock, 0));
        charts.push(new Chart(document.getElementById('ar-chart-cat'), {
          type: 'bar',
          data: { labels: catLabels, datasets: [{ label: 'MAD', data: catVals, backgroundColor: '#9A431C', borderRadius: 6 }] },
          options: { responsive: true, plugins: { legend: { display: false } } }
        }));
        const statuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
        charts.push(new Chart(document.getElementById('ar-chart-ord'), {
          type: 'doughnut',
          data: {
            labels: statuses,
            datasets: [{ data: statuses.map(st => state.orders.filter(o => o.status === st).length), backgroundColor: ['#F59E0B', '#3B82F6', '#8B5CF6', '#10B981', '#EF4444'] }]
          },
          options: { responsive: true }
        }));
      }
    } else if (state.adminTab === 'products') {
      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:10px">
          <p style="color:var(--sub);font-size:13.5px">${t('Any product added, edited, or deleted updates the storefront immediately.', 'Tout ajout, modification ou suppression s’applique immédiatement sur la boutique.')}</p>
          <button type="button" class="ar-btn primary sm" id="adm-new-prod">+ ${t('Add New Product', 'Ajouter un Produit')}</button>
        </div>
        <div class="ar-panel">
          <table class="ar-table">
            <thead><tr><th>Ref</th><th>${t('Product', 'Produit')}</th><th>${t('Category', 'Catégorie')}</th><th>${t('Price', 'Prix')}</th><th>Stock</th><th>Promo</th><th>Actions</th></tr></thead>
            <tbody>
              ${state.products.map(p => `
                <tr>
                  <td><code>${esc(p.ref)}</code></td>
                  <td><strong>${esc(pName(p))}</strong></td>
                  <td>${esc(catName(p.cat))}</td>
                  <td>${formatMAD(p.price)}</td>
                  <td>${p.stock}</td>
                  <td>${p.promo ? '✓' : '—'}</td>
                  <td style="display:flex;gap:6px">
                    <button type="button" class="ar-btn outline sm" data-edit-p="${p.id}">${t('Edit', 'Modifier')}</button>
                    <button type="button" class="ar-btn danger sm" data-del-p="${p.id}">${t('Delete', 'Suppr.')}</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      body.querySelector('#adm-new-prod').onclick = () => openProductFormModal(null);
      body.querySelectorAll('[data-edit-p]').forEach(b => b.onclick = () => openProductFormModal(b.dataset.editP));
      body.querySelectorAll('[data-del-p]').forEach(b => {
        b.onclick = () => {
          state.products = state.products.filter(p => p.id !== b.dataset.delP);
          state.cart = state.cart.filter(c => c.id !== b.dataset.delP);
          saveState(); renderHeader(); renderAdmin();
          toast(t('Product removed from demo store.', 'Produit supprimé de la boutique démo.'), 'info');
        };
      });
    } else if (state.adminTab === 'categories') {
      body.innerHTML = `
        <div class="ar-panel" style="margin-bottom:16px">
          <form id="adm-add-cat" style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end">
            <div class="ar-field" style="flex:1;min-width:180px">
              <label>${t('Category Name (EN)', 'Nom Catégorie (EN)')}</label>
              <input id="nc-en" required placeholder="e.g., Smart Gadgets">
            </div>
            <div class="ar-field" style="flex:1;min-width:180px">
              <label>${t('Category Name (FR)', 'Nom Catégorie (FR)')}</label>
              <input id="nc-fr" required placeholder="ex. Gadgets Cuisine">
            </div>
            <button type="submit" class="ar-btn primary">+ ${t('Add Category', 'Ajouter')}</button>
          </form>
        </div>
        <div class="ar-panel">
          <table class="ar-table">
            <thead><tr><th>ID</th><th>English</th><th>Français</th><th>${t('Products', 'Produits')}</th><th>Action</th></tr></thead>
            <tbody>
              ${state.categories.map(c => {
                const cnt = state.products.filter(p => p.cat === c.id).length;
                return `<tr>
                  <td><code>${esc(c.id)}</code></td><td>${esc(c.en)}</td><td>${esc(c.fr)}</td><td>${cnt}</td>
                  <td><button type="button" class="ar-btn danger sm" data-del-c="${c.id}" ${cnt > 0 ? 'disabled' : ''}>${t('Delete', 'Supprimer')}</button></td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;
      body.querySelector('#adm-add-cat').onsubmit = e => {
        e.preventDefault();
        const en = document.getElementById('nc-en').value.trim();
        const fr = document.getElementById('nc-fr').value.trim();
        const id = normalizeText(en).replace(/[^a-z0-9]+/g, '-') || ('cat-' + Date.now());
        if (state.categories.some(c => c.id === id)) { toast(t('Category already exists.', 'Catégorie existante.'), 'warn'); return; }
        state.categories.push({ id, en, fr });
        saveState(); renderAdmin();
        toast(t('Category added!', 'Catégorie ajoutée !'), 'success');
      };
      body.querySelectorAll('[data-del-c]').forEach(b => {
        b.onclick = () => {
          state.categories = state.categories.filter(c => c.id !== b.dataset.delC);
          saveState(); renderAdmin();
        };
      });
    } else if (state.adminTab === 'orders') {
      body.innerHTML = `
        <div class="ar-panel">
          <table class="ar-table">
            <thead><tr><th>Order</th><th>Date</th><th>${t('Customer', 'Client')}</th><th>Total</th><th>${t('Status', 'Statut')}</th><th>PDF</th></tr></thead>
            <tbody>
              ${state.orders.map(o => `
                <tr>
                  <td><strong>${esc(o.id)}</strong></td>
                  <td>${esc(o.date)}</td>
                  <td>${esc(o.customer)} <small style="color:var(--sub)">(${esc(o.city)})</small></td>
                  <td><strong>${formatMAD(o.total)}</strong></td>
                  <td>
                    <select data-ostatus="${o.id}" style="padding:5px 8px;border:1px solid var(--line);border-radius:7px">
                      ${['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map(st => `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                    </select>
                  </td>
                  <td><button type="button" class="ar-btn outline sm" data-opdf="${o.id}">PDF ↓</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      body.querySelectorAll('[data-ostatus]').forEach(sel => {
        sel.onchange = () => {
          const ord = state.orders.find(x => x.id === sel.dataset.ostatus);
          if (ord) { ord.status = sel.value; saveState(); toast(`${ord.id} → ${ord.status}`, 'success'); }
        };
      });
      body.querySelectorAll('[data-opdf]').forEach(b => {
        b.onclick = () => {
          const ord = state.orders.find(x => x.id === b.dataset.opdf);
          if (ord) downloadOrderPdf(ord);
        };
      });
    } else if (state.adminTab === 'stock') {
      body.innerHTML = `
        <div class="ar-panel">
          <table class="ar-table">
            <thead><tr><th>Ref</th><th>${t('Product', 'Produit')}</th><th>${t('Current Stock', 'Stock Actuel')}</th><th>${t('Status', 'État')}</th><th>${t('Quick Adjust', 'Ajuster')}</th></tr></thead>
            <tbody>
              ${state.products.map(p => `
                <tr>
                  <td><code>${esc(p.ref)}</code></td>
                  <td>${esc(pName(p))}</td>
                  <td><strong>${p.stock}</strong></td>
                  <td><span class="ar-status-pill ${p.stock <= 0 ? 'cancelled' : p.stock <= 8 ? 'pending' : 'delivered'}">${p.stock <= 0 ? t('Out', 'Rupture') : p.stock <= 8 ? t('Low', 'Faible') : t('Healthy', 'OK')}</span></td>
                  <td style="display:flex;gap:6px">
                    <button type="button" class="ar-btn outline sm" data-sadj="${p.id}:-1">-1</button>
                    <button type="button" class="ar-btn outline sm" data-sadj="${p.id}:5">+5</button>
                    <button type="button" class="ar-btn outline sm" data-sadj="${p.id}:15">+15</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      body.querySelectorAll('[data-sadj]').forEach(b => {
        b.onclick = () => {
          const [pid, delta] = b.dataset.sadj.split(':');
          const prod = state.products.find(p => p.id === pid);
          if (prod) {
            prod.stock = Math.max(0, prod.stock + Number(delta));
            saveState(); renderAdmin();
          }
        };
      });
    } else if (state.adminTab === 'promos') {
      body.innerHTML = `
        <div class="ar-panel">
          <table class="ar-table">
            <thead><tr><th>${t('Product', 'Produit')}</th><th>${t('Current Price', 'Prix Actuel')}</th><th>${t('Original Price', 'Prix Barré')}</th><th>${t('Promo Active', 'Promo Active')}</th><th>Action</th></tr></thead>
            <tbody>
              ${state.products.map(p => `
                <tr>
                  <td><strong>${esc(pName(p))}</strong></td>
                  <td>${formatMAD(p.price)}</td>
                  <td>${p.originalPrice ? formatMAD(p.originalPrice) : '—'}</td>
                  <td>${p.promo ? '<span class="ar-status-pill delivered">Active</span>' : '—'}</td>
                  <td>
                    <button type="button" class="ar-btn ${p.promo ? 'outline' : 'primary'} sm" data-tpromo="${p.id}">
                      ${p.promo ? t('End Promo', 'Désactiver') : t('Apply -15% Promo', 'Appliquer -15%')}
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      body.querySelectorAll('[data-tpromo]').forEach(b => {
        b.onclick = () => {
          const p = state.products.find(x => x.id === b.dataset.tpromo);
          if (!p) return;
          if (p.promo) {
            if (p.originalPrice) p.price = p.originalPrice;
            p.originalPrice = null;
            p.promo = false;
          } else {
            p.originalPrice = p.price;
            p.price = Math.round(p.price * 0.85);
            p.promo = true;
          }
          saveState(); renderAdmin();
          toast(t('Promotional status updated on storefront!', 'Statut promotionnel mis à jour sur la boutique !'), 'success');
        };
      });
    }
  }

  function openProductFormModal(productId) {
    const editing = productId ? state.products.find(p => p.id === productId) : null;
    const modal = document.getElementById('ar-modal');
    const arts = ['espresso', 'drip-coffee', 'moka', 'grinder', 'kettle', 'glass-kettle', 'blender', 'hand-mixer', 'airfryer', 'stand-mixer', 'oven', 'induction', 'processor', 'pan', 'casserole', 'stock', 'knife-set', 'utensils', 'vacuum', 'iron'];
    const finishes = ['copper', 'steel', 'charcoal', 'cream', 'emerald', 'red', 'cobalt', 'gold'];

    document.getElementById('ar-modal-body').innerHTML = `
      <h2 id="ar-modal-title" style="font:700 24px Georgia,serif;margin-bottom:16px">${editing ? t('Edit Product', 'Modifier le Produit') : t('Add New Product', 'Nouveau Produit')}</h2>
      <form id="adm-prod-form" class="ar-form-grid">
        <div class="ar-field"><label>Name (EN) *</label><input id="pf-en" required value="${esc(editing ? editing.name.en : '')}"></div>
        <div class="ar-field"><label>Nom (FR) *</label><input id="pf-fr" required value="${esc(editing ? editing.name.fr : '')}"></div>
        <div class="ar-field"><label>Ref *</label><input id="pf-ref" required value="${esc(editing ? editing.ref : 'AR-NEW-' + (state.products.length + 1))}"></div>
        <div class="ar-field"><label>${t('Category', 'Catégorie')}</label>
          <select id="pf-cat">${state.categories.map(c => `<option value="${c.id}" ${editing && editing.cat === c.id ? 'selected' : ''}>${esc(lang === 'fr' ? c.fr : c.en)}</option>`).join('')}</select>
        </div>
        <div class="ar-field"><label>${t('Price (MAD) *', 'Prix (MAD) *')}</label><input id="pf-price" type="number" min="10" required value="${editing ? editing.price : 450}"></div>
        <div class="ar-field"><label>Stock *</label><input id="pf-stock" type="number" min="0" required value="${editing ? editing.stock : 15}"></div>
        <div class="ar-field"><label>${t('Visual Silhouette', 'Visuel')}</label>
          <select id="pf-art">${arts.map(a => `<option value="${a}" ${editing && editing.art === a ? 'selected' : ''}>${a}</option>`).join('')}</select>
        </div>
        <div class="ar-field"><label>${t('Finish Color', 'Finition')}</label>
          <select id="pf-fin">${finishes.map(f => `<option value="${f}" ${editing && editing.finish === f ? 'selected' : ''}>${f}</option>`).join('')}</select>
        </div>
        <div class="ar-field full"><label>${t('Short Spec Line', 'Résumé technique')}</label><input id="pf-spec" value="${esc(editing ? editing.shortSpec : '1200 W · Modern Finish')}"></div>
        <div class="ar-field full"><label>${t('Description', 'Description')}</label><textarea id="pf-desc" rows="2">${esc(editing ? pDesc(editing) : '')}</textarea></div>
        <div class="ar-field full" style="display:flex;justify-content:flex-end;gap:10px">
          <button type="submit" class="ar-btn primary">${editing ? t('Save Changes', 'Enregistrer') : t('Create Product', 'Créer le Produit')}</button>
        </div>
      </form>
    `;

    document.getElementById('adm-prod-form').onsubmit = e => {
      e.preventDefault();
      const en = document.getElementById('pf-en').value.trim();
      const fr = document.getElementById('pf-fr').value.trim();
      const ref = document.getElementById('pf-ref').value.trim();
      const cat = document.getElementById('pf-cat').value;
      const price = Number(document.getElementById('pf-price').value);
      const stock = Number(document.getElementById('pf-stock').value);
      const art = document.getElementById('pf-art').value;
      const finish = document.getElementById('pf-fin').value;
      const shortSpec = document.getElementById('pf-spec').value.trim();
      const descTxt = document.getElementById('pf-desc').value.trim() || shortSpec;

      if (editing) {
        editing.name = { en, fr };
        editing.ref = ref;
        editing.cat = cat;
        editing.price = price;
        editing.stock = stock;
        editing.art = art;
        editing.finish = finish;
        editing.shortSpec = shortSpec;
        editing.desc = { en: descTxt, fr: descTxt };
      } else {
        state.products.unshift({
          id: 'ar-' + Date.now(),
          ref, cat, art, finish,
          name: { en, fr },
          price, originalPrice: null, stock, promo: false,
          shortSpec,
          desc: { en: descTxt, fr: descTxt },
          specs: [['Reference', ref], ['Specs', shortSpec]],
          keywords: `${en} ${fr} ${cat} ${shortSpec}`
        });
      }
      saveState();
      modal.close();
      renderAdmin();
      toast(t('Product saved and synced with storefront!', 'Produit enregistré et synchronisé !'), 'success');
    };
    if (!modal.open) modal.showModal();
  }

  // =========================================================================
  // INIT & MODAL WIRING
  // =========================================================================
  function renderAll() {
    document.documentElement.lang = lang;
    renderBanner();
    renderHeader();
    renderFooter();
    if (state.view === 'home') renderHome();
    else if (state.view === 'catalog') renderCatalog();
    else renderAdmin();
    renderAssistant();
  }

  document.getElementById('ar-cart-backdrop').onclick = () => openCart(false);
  const modal = document.getElementById('ar-modal');
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('.ar-modal-close')) modal.close(); });

  renderAll();
})();
