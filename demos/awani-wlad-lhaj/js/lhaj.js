'use strict';

(() => {
  const { esc, getInitialLang, toast, mountDemoBanner, svgToPngDataUrl, formatMAD } = window.DemoUtils;
  const { renderSvg } = window.ProductArt;
  const SEED = window.AwaniWladLhajData;
  const STORAGE_KEY = 'awani_wlad_lhaj_demo';

  let lang = getInitialLang('en');
  const t = (en, fr) => (lang === 'fr' ? fr : en);
  const pName = p => (typeof p.name === 'string' ? p.name : (p.name[lang] || p.name.en));
  const pDesc = p => (typeof p.desc === 'string' ? p.desc : (p.desc[lang] || p.desc.en));
  const colorLabel = key => {
    const c = SEED.colorSwatches[key];
    return c ? (lang === 'fr' ? c.fr : c.en) : key;
  };
  const catName = id => {
    const c = state.categories.find(x => x.id === id);
    return c ? (lang === 'fr' ? c.fr : c.en) : id;
  };

  function defaultState() {
    return {
      view: window.location.hash === '#admin' ? 'admin' : 'store', // store | admin
      adminTab: 'dashboard', // dashboard | promos | products | categories | orders
      search: '',
      category: 'all',
      maxPrice: 1500,
      sort: 'featured',
      products: JSON.parse(JSON.stringify(SEED.products)),
      categories: JSON.parse(JSON.stringify(SEED.categories)),
      orders: JSON.parse(JSON.stringify(SEED.sampleOrders)),
      orderSeq: 2,
      cart: [], // [{productId, sizeIdx, colorIdx, qty}]
      selections: {}, // productId -> {sizeIdx, colorIdx}
      flashSale: {
        active: true,
        title: 'Black Friday · Vente Flash',
        discountPct: 20,
        expiresAt: Date.now() + 60 * 60 * 1000, // 1 hour default
        productIds: ['wl-01', 'wl-02', 'wl-04', 'wl-05', 'wl-07', 'wl-10', 'wl-14', 'wl-17']
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return { ...defaultState(), ...parsed, flashSale: { ...defaultState().flashSale, ...(parsed.flashSale || {}) } };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let charts = [];
  let lastPromoActive = null;

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function destroyCharts() {
    charts.forEach(c => { try { c.destroy(); } catch {} });
    charts = [];
  }

  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  // =========================================================================
  // PROMOTION & PRICING ENGINE (Auto-Expiration)
  // =========================================================================
  function isFlashActive() {
    const fs = state.flashSale;
    return Boolean(fs && fs.active && fs.expiresAt > Date.now() && fs.discountPct > 0 && fs.productIds.length > 0);
  }

  function getSelection(prod) {
    const sel = state.selections[prod.id] || { sizeIdx: 0, colorIdx: 0 };
    return {
      sizeIdx: Math.min(sel.sizeIdx || 0, Math.max(0, prod.sizes.length - 1)),
      colorIdx: Math.min(sel.colorIdx || 0, Math.max(0, prod.colors.length - 1))
    };
  }

  function getVariantPricing(prod, sizeIdx = 0, colorIdx = 0) {
    const sizeObj = prod.sizes[sizeIdx] || prod.sizes[0] || { label: 'Standard', add: 0 };
    const colorKey = prod.colors[colorIdx] || prod.colors[0] || 'copper';
    const originalPrice = Number(prod.basePrice) + Number(sizeObj.add || 0);
    const onSale = isFlashActive() && state.flashSale.productIds.includes(prod.id);
    const discountPct = onSale ? Number(state.flashSale.discountPct) : 0;
    const unitPrice = onSale ? Math.round(originalPrice * (1 - discountPct / 100)) : originalPrice;
    const ref = `${prod.ref}-${sizeObj.label.replace(/[^A-Za-z0-9]/g, '').slice(0, 4).toUpperCase()}`;
    return {
      ref,
      sizeLabel: sizeObj.label,
      colorKey,
      variantLabel: `${sizeObj.label} · ${colorLabel(colorKey)}`,
      originalPrice,
      unitPrice,
      onSale,
      discountPct
    };
  }

  function formatCountdown(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return [h, m, s].map(n => String(n).padStart(2, '0')).join(':');
  }

  function tickPromotion() {
    const activeNow = isFlashActive();
    if (lastPromoActive === true && !activeNow && state.flashSale.active) {
      // Automatic expiration occurred!
      state.flashSale.active = false;
      saveState();
      toast(t('Flash sale expired — original prices restored automatically.', 'Vente flash expirée — prix initiaux rétablis automatiquement.'), 'info');
      renderAll();
      if (!document.getElementById('wl-cart-drawer').hidden) renderCartDrawer();
    }
    lastPromoActive = activeNow;
    renderFlashRibbon();
    // Update mini countdown badges on product cards
    if (activeNow) {
      const left = formatCountdown(state.flashSale.expiresAt - Date.now());
      document.querySelectorAll('.wl-flash-mini').forEach(el => {
        el.textContent = `⚡ -${state.flashSale.discountPct}% · ${left}`;
      });
    }
  }

  // =========================================================================
  // CART & WHATSAPP ORDERING + PDF WITH EMBEDDED PRODUCT IMAGES
  // =========================================================================
  function cartCount() {
    return state.cart.reduce((s, c) => s + c.qty, 0);
  }

  function resolveCartLines() {
    return state.cart.map((c, index) => {
      const prod = state.products.find(p => p.id === c.productId);
      if (!prod) return null;
      const pricing = getVariantPricing(prod, c.sizeIdx, c.colorIdx);
      return { index, qty: c.qty, product: prod, ...pricing };
    }).filter(Boolean);
  }

  function addToCart(productId, sizeIdx, colorIdx, qty = 1) {
    const prod = state.products.find(p => p.id === productId);
    if (!prod) return;
    if (prod.stock <= 0) {
      toast(t('Out of stock.', 'Rupture de stock.'), 'warn');
      return;
    }
    const existing = state.cart.find(c => c.productId === productId && c.sizeIdx === sizeIdx && c.colorIdx === colorIdx);
    const nextQty = (existing ? existing.qty : 0) + qty;
    if (nextQty > prod.stock) {
      toast(t(`Only ${prod.stock} unit(s) available.`, `Seulement ${prod.stock} unité(s) en stock.`), 'warn');
      return;
    }
    if (existing) existing.qty = nextQty;
    else state.cart.push({ productId, sizeIdx, colorIdx, qty });
    saveState();
    renderHeader();
    renderCartDrawer();
    toast(`${pName(prod)} · ${t('Added to cart', 'Ajouté au panier')}`, 'success');
  }

  function changeCartQty(index, delta) {
    const item = state.cart[index];
    if (!item) return;
    const prod = state.products.find(p => p.id === item.productId);
    const next = item.qty + delta;
    if (next <= 0) state.cart.splice(index, 1);
    else if (!prod || next <= prod.stock) item.qty = next;
    else { toast(t('Stock limit reached.', 'Limite de stock atteinte.'), 'warn'); return; }
    saveState();
    renderHeader();
    renderCartDrawer();
  }

  function openCart(open = true) {
    document.getElementById('wl-cart-backdrop').hidden = !open;
    document.getElementById('wl-cart-drawer').hidden = !open;
    if (open) renderCartDrawer();
  }

  function buildWhatsAppMessage(order) {
    const header = t(
      `Hello Awani Wlad Lhaj 👋\nI would like to confirm my demonstration order:`,
      `Bonjour Awani Wlad Lhaj 👋\nJe souhaite confirmer ma commande (Démo) :`
    );
    const lines = order.items.map(it =>
      `• [${it.ref}] ${it.name} (${it.variant})\n  ${it.qty} × ${it.unitPrice} MAD = ${it.qty * it.unitPrice} MAD` +
      (it.discountPct ? ` (-${it.discountPct}%)` : '')
    );
    return [
      header,
      `📦 ${t('Order', 'Commande')}: ${order.orderNumber} (${order.date})`,
      `👤 ${t('Customer', 'Client')}: ${order.customer} · ${order.city}`,
      '',
      ...lines,
      '',
      order.discountTotal > 0 ? `🏷 ${t('Flash Sale Savings', 'Économies Vente Flash')}: -${order.discountTotal} MAD` : null,
      `💰 ${t('Final Total', 'Total Final')}: ${order.total.toLocaleString('fr-MA')} MAD`,
      order.note ? `📝 ${t('Note', 'Remarque')}: ${order.note}` : null,
      '',
      `📄 PDF: Commande-${order.orderNumber}.pdf (${t('Demo Simulation — No real message sent', 'Simulation Démo — Aucun envoi réel')})`
    ].filter(x => x !== null).join('\n');
  }

  async function generateOrderPdf(order) {
    const jsPDF = window.jspdf?.jsPDF;
    if (!jsPDF) {
      toast(t('PDF library unavailable.', 'Bibliothèque PDF indisponible.'), 'error');
      return;
    }
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const pageW = 210;

    // Header band with Moroccan Deep Green + Gold Trim + Emblem Logo
    doc.setFillColor(11, 41, 33);
    doc.rect(0, 0, pageW, 38, 'F');
    doc.setFillColor(200, 155, 60);
    doc.rect(0, 38, pageW, 1.5, 'F');

    // Store Logo Emblem
    doc.setFillColor(24, 77, 63);
    doc.setDrawColor(200, 155, 60);
    doc.roundedRect(14, 9, 18, 18, 3, 3, 'FD');
    doc.setTextColor(253, 230, 138);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('WL', 23, 20.5, { align: 'center' });

    // Store Title & Order Number
    doc.setTextColor(255, 251, 235);
    doc.setFontSize(18);
    doc.text('Awani Wlad Lhaj', 38, 18);
    doc.setFontSize(9.5);
    doc.setTextColor(213, 227, 221);
    doc.text(t('Traditional Moroccan Cookware & Household Store (Demo)', 'Ustensiles, Cuisine Marocaine & Arts de la Table (Démo)'), 38, 25);

    doc.setTextColor(253, 230, 138);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text(order.orderNumber, pageW - 14, 17, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(255, 255, 255);
    doc.text(`${t('Date', 'Date')}: ${order.date}`, pageW - 14, 24, { align: 'right' });

    // Customer & Demo Banner
    doc.setTextColor(16, 41, 34);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text(`${t('Guest Customer', 'Client (Invité)')}: `, 14, 49);
    doc.setFont('helvetica', 'normal');
    doc.text(`${order.customer} · ${order.city}`, 48, 49);
    if (order.note) {
      doc.text(`${t('Note', 'Remarque')}: ${order.note}`, 14, 55);
    }
    doc.setFontSize(8.5);
    doc.setTextColor(180, 83, 38);
    doc.text(
      t('Interactive Portfolio Demo — Sample order generated locally for WhatsApp sharing preview.',
        'Démo Interactive Portfolio — Bon de commande généré localement pour aperçu WhatsApp.'),
      14, 62
    );

    // Table Header
    let y = 72;
    doc.setFillColor(241, 236, 224);
    doc.rect(14, y - 6, 182, 9, 'F');
    doc.setTextColor(16, 41, 34);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text(t('Image', 'Visuel'), 16, y);
    doc.text(t('Product / Ref / Variation', 'Produit / Réf / Variante'), 38, y);
    doc.text(t('Qty', 'Qté'), 122, y);
    doc.text(t('Unit', 'P.U.'), 136, y);
    doc.text(t('Disc.', 'Rem.'), 156, y);
    doc.text(t('Subtotal', 'Sous-total'), 194, y, { align: 'right' });
    y += 7;

    // Pre-convert all product SVGs to crisp PNG thumbnails
    for (const it of order.items) {
      if (y > 246) { doc.addPage(); y = 20; }
      const svgStr = renderSvg(it.art || 'tagine', { finish: it.color || 'copper', bg: '#FAF7EF' });
      const pngData = await svgToPngDataUrl(svgStr, 160, 120);
      if (pngData) {
        doc.addImage(pngData, 'PNG', 15, y, 18, 13.5);
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(16, 41, 34);
      const titleLine = doc.splitTextToSize(String(it.name), 80)[0];
      doc.text(titleLine, 38, y + 4.5);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      doc.setTextColor(78, 99, 92);
      doc.text(`Ref: ${it.ref} · ${it.variant}`, 38, y + 9.5);

      doc.setFontSize(9);
      doc.setTextColor(16, 41, 34);
      doc.text(String(it.qty), 124, y + 6);
      doc.text(`${it.unitPrice} MAD`, 136, y + 6);
      doc.text(it.discountPct ? `-${it.discountPct}%` : '—', 156, y + 6);
      doc.setFont('helvetica', 'bold');
      doc.text(`${(it.qty * it.unitPrice).toLocaleString('fr-MA')} MAD`, 194, y + 6, { align: 'right' });

      doc.setDrawColor(220, 215, 199);
      doc.line(14, y + 16, 196, y + 16);
      y += 19;
    }

    // Totals block
    y += 4;
    if (y > 250) { doc.addPage(); y = 24; }
    doc.setFillColor(250, 247, 239);
    doc.setDrawColor(200, 155, 60);
    doc.roundedRect(118, y, 78, 28, 3, 3, 'FD');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(78, 99, 92);
    doc.text(`${t('Subtotal (Original)', 'Sous-total initial')}:`, 123, y + 8);
    doc.text(`${order.subtotal.toLocaleString('fr-MA')} MAD`, 192, y + 8, { align: 'right' });

    doc.setTextColor(180, 83, 38);
    doc.text(`${t('Discounts', 'Remises')}:`, 123, y + 14.5);
    doc.text(`-${order.discountTotal.toLocaleString('fr-MA')} MAD`, 192, y + 14.5, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(11, 41, 33);
    doc.text(`${t('FINAL TOTAL', 'TOTAL FINAL')}:`, 123, y + 23);
    doc.text(`${order.total.toLocaleString('fr-MA')} MAD`, 192, y + 23, { align: 'right' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text('Awani Wlad Lhaj Interactive Demo · Built by Adham Taha', 14, 286);

    const filename = `Commande-${order.orderNumber}.pdf`;
    doc.save(filename);
    toast(t(`Downloaded ${filename}`, `${filename} téléchargé`), 'success');
  }

  // =========================================================================
  // RENDER: BANNER, FLASH RIBBON, HEADER, FOOTER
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
        toast(t('Awani Wlad Lhaj demo reset cleanly.', 'Démo Awani Wlad Lhaj réinitialisée.'), 'success');
      }
    });
  }

  function renderFlashRibbon() {
    const el = document.getElementById('wl-flash-ribbon');
    if (!isFlashActive()) {
      el.innerHTML = '';
      return;
    }
    const left = formatCountdown(state.flashSale.expiresAt - Date.now());
    el.innerHTML = `
      <div class="wl-flash-bar">
        <div class="wl-container wl-flash-row">
          <span class="wl-flash-tag">⚡ ${esc(state.flashSale.title)}</span>
          <span><strong>-${state.flashSale.discountPct}%</strong> ${t('on', 'sur')} ${state.flashSale.productIds.length} ${t('selected cookware pieces', 'articles sélectionnés')}</span>
          <span class="wl-timer" aria-live="off">${t('Ends in', 'Expire dans')} ${left}</span>
        </div>
      </div>
    `;
  }

  function renderHeader() {
    const hdr = document.getElementById('wl-header');
    hdr.innerHTML = `
      <div class="wl-container wl-header-row">
        <a href="#store" class="wl-brand" id="wl-brand-home">
          <span class="wl-emblem">WL</span>
          <span>Awani Wlad Lhaj</span>
        </a>

        <div class="wl-search">
          <span aria-hidden="true">🔍</span>
          <input type="search" id="wl-search-input" value="${esc(state.search)}"
            placeholder="${t('Search tagines, copper, couscoussier, tableware…', 'Rechercher tajines, cuivre, couscoussier, service…')}"
            aria-label="${t('Search cookware', 'Rechercher un article')}">
        </div>

        <nav class="wl-nav" aria-label="Store navigation">
          <button type="button" class="wl-nav-btn ${state.view === 'store' ? 'active' : ''}" data-wview="store">${t('Storefront', 'Boutique')}</button>
          <button type="button" class="wl-nav-btn admin-btn ${state.view === 'admin' ? 'active' : ''}" data-wview="admin">⚙ ${t('Admin & Flash Sales', 'Admin & Ventes Flash')}</button>
          <button type="button" class="wl-cart-btn" id="wl-open-cart">
            ${t('Cart', 'Panier')} <b>${cartCount()}</b>
          </button>
        </nav>
      </div>
    `;

    hdr.querySelector('#wl-brand-home').onclick = e => { e.preventDefault(); state.view = 'store'; saveState(); renderAll(); };
    hdr.querySelectorAll('[data-wview]').forEach(b => {
      b.onclick = () => { state.view = b.dataset.wview; saveState(); renderAll(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    });
    hdr.querySelector('#wl-open-cart').onclick = () => openCart(true);

    const inp = hdr.querySelector('#wl-search-input');
    inp.oninput = () => {
      state.search = inp.value;
      if (state.view === 'store') renderProductGrid();
    };
  }

  function renderFooter() {
    document.getElementById('wl-footer').innerHTML = `
      <div class="wl-container wl-footer-row">
        <div><strong style="color:#FFFBEB">Awani Wlad Lhaj</strong> · ${t('Moroccan Cookware, Guest Checkout & WhatsApp PDF Orders (Demo)', 'Cuisine Marocaine, Commande Invité & Bons PDF WhatsApp (Démo)')}</div>
        <div style="display:flex;gap:18px;flex-wrap:wrap">
          <a href="#" id="wl-foot-admin">${t('Flash Sale Admin', 'Admin Ventes Flash')}</a>
          <a href="../../index.html#projects">← ${t('Return to Portfolio', 'Retour au Portfolio')}</a>
        </div>
      </div>
    `;
    document.getElementById('wl-foot-admin').onclick = e => { e.preventDefault(); state.view = 'admin'; state.adminTab = 'promos'; renderAll(); };
  }

  // =========================================================================
  // STOREFRONT VIEW
  // =========================================================================
  function renderStorefront() {
    destroyCharts();
    const heroProd = state.products[0];
    const app = document.getElementById('wl-app');
    app.innerHTML = `
      <div class="wl-container">
        <section class="wl-hero">
          <div>
            <span class="wl-kicker">${t('Authentic Moroccan Cookware · Guest Checkout', 'Artisanat Culinaire Marocain · Commande sans Compte')}</span>
            <h1>${t('Crafted for generous tables.', 'L’art de cuisiner et recevoir.')}</h1>
            <p>${t(
              'Explore 22 clay tagines, hammered copper pots, 18/10 stainless cookware, and Moroccan tea sets. Pick your size & finish, order without registration, and generate an itemized PDF ready for WhatsApp.',
              'Découvrez 22 tajines, couscoussiers en cuivre, autocuiseurs inox et services à thé. Choisissez taille et finition, commandez sans compte et générez un bon PDF prêt pour WhatsApp.'
            )}</p>
            <div class="wl-hero-actions">
              <a href="#catalog" class="wl-btn copper">${t('Explore Collection (22)', 'Explorer la Collection (22)')} ↓</a>
              <button type="button" class="wl-btn outline" id="wl-hero-admin" style="background:rgba(255,255,255,.1);border-color:rgba(253,230,138,.4);color:#FFFBEB">⚡ ${t('Configure Flash Sales (Admin)', 'Configurer les Ventes Flash (Admin)')}</button>
            </div>
          </div>
          <div class="wl-hero-art">
            ${renderSvg(heroProd ? heroProd.art : 'tagine', { finish: 'clay' })}
          </div>
        </section>

        <section class="wl-section" id="catalog">
          <div class="wl-sec-head">
            <div>
              <h2>${t('Cookware & Tableware Catalog', 'Catalogue Cuisine & Arts de la Table')}</h2>
              <p style="color:var(--sub);margin-top:4px">${t('Select sizes and finishes directly on each card — no account required to order.', 'Sélectionnez tailles et couleurs directement sur chaque carte — aucun compte requis.')}</p>
            </div>
            <span id="wl-count-lbl" style="font-size:13px;font-weight:600;color:var(--sub)"></span>
          </div>

          <div class="wl-chips" id="wl-cat-chips">
            <button type="button" class="wl-chip ${state.category === 'all' ? 'active' : ''}" data-cat="all">${t('All', 'Tout')} (${state.products.length})</button>
            ${state.categories.map(c => {
              const cnt = state.products.filter(p => p.cat === c.id).length;
              return `<button type="button" class="wl-chip ${state.category === c.id ? 'active' : ''}" data-cat="${c.id}">${esc(lang === 'fr' ? c.fr : c.en)} (${cnt})</button>`;
            }).join('')}
          </div>

          <div class="wl-toolbar">
            <label>${t('Max price', 'Prix max')}: <strong id="wl-max-lbl">${formatMAD(state.maxPrice)}</strong>
              <input type="range" id="wl-price-range" min="150" max="1500" step="25" value="${state.maxPrice}" style="vertical-align:middle;margin-left:8px;accent-color:var(--green-900)">
            </label>
            <select id="wl-sort" aria-label="${t('Sort', 'Trier')}">
              <option value="featured" ${state.sort === 'featured' ? 'selected' : ''}>${t('Sort: Featured & Flash Sales', 'Tri : Mise en avant & Ventes Flash')}</option>
              <option value="price-asc" ${state.sort === 'price-asc' ? 'selected' : ''}>${t('Price: Low to High', 'Prix : Croissant')}</option>
              <option value="price-desc" ${state.sort === 'price-desc' ? 'selected' : ''}>${t('Price: High to Low', 'Prix : Décroissant')}</option>
              <option value="name-asc" ${state.sort === 'name-asc' ? 'selected' : ''}>${t('Name: A → Z', 'Nom : A → Z')}</option>
            </select>
          </div>

          <div class="wl-grid" id="wl-grid"></div>
        </section>
      </div>
    `;

    app.querySelector('#wl-hero-admin').onclick = () => { state.view = 'admin'; state.adminTab = 'promos'; saveState(); renderAll(); };
    app.querySelectorAll('#wl-cat-chips .wl-chip').forEach(b => {
      b.onclick = () => { state.category = b.dataset.cat; saveState(); renderStorefront(); };
    });
    const range = app.querySelector('#wl-price-range');
    range.oninput = () => {
      state.maxPrice = Number(range.value);
      app.querySelector('#wl-max-lbl').textContent = formatMAD(state.maxPrice);
      renderProductGrid();
    };
    app.querySelector('#wl-sort').onchange = e => { state.sort = e.target.value; saveState(); renderProductGrid(); };
    renderProductGrid();
  }

  function renderProductGrid() {
    const grid = document.getElementById('wl-grid');
    if (!grid) return;
    const q = norm(state.search.trim());
    let list = state.products.filter(p => {
      if (state.category !== 'all' && p.cat !== state.category) return false;
      const sel = getSelection(p);
      const pr = getVariantPricing(p, sel.sizeIdx, sel.colorIdx);
      if (pr.unitPrice > state.maxPrice) return false;
      if (q && !norm(`${p.name.en} ${p.name.fr} ${p.ref} ${catName(p.cat)}`).includes(q)) return false;
      return true;
    });

    if (state.sort === 'featured') {
      list.sort((a, b) => {
        const as = isFlashActive() && state.flashSale.productIds.includes(a.id) ? 1 : 0;
        const bs = isFlashActive() && state.flashSale.productIds.includes(b.id) ? 1 : 0;
        return bs - as;
      });
    } else if (state.sort === 'price-asc') {
      list.sort((a, b) => getVariantPricing(a).unitPrice - getVariantPricing(b).unitPrice);
    } else if (state.sort === 'price-desc') {
      list.sort((a, b) => getVariantPricing(b).unitPrice - getVariantPricing(a).unitPrice);
    } else if (state.sort === 'name-asc') {
      list.sort((a, b) => pName(a).localeCompare(pName(b)));
    }

    const cntLbl = document.getElementById('wl-count-lbl');
    if (cntLbl) cntLbl.textContent = `${list.length} ${t('item(s)', 'article(s)')}`;

    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;background:#fff;border:1px solid var(--line);border-radius:16px;padding:40px;text-align:center">
        <p style="color:var(--sub)">${t('No cookware matches your current search or price filter.', 'Aucun article ne correspond à votre recherche.')}</p>
      </div>`;
      return;
    }

    const leftTime = isFlashActive() ? formatCountdown(state.flashSale.expiresAt - Date.now()) : '';
    grid.innerHTML = list.map(p => {
      const sel = getSelection(p);
      const pr = getVariantPricing(p, sel.sizeIdx, sel.colorIdx);
      return `
        <article class="wl-card" data-pid="${p.id}">
          <button type="button" class="wl-card-media" data-open="${p.id}" aria-label="${esc(pName(p))}">
            ${pr.onSale ? `<span class="wl-disc-badge">-${pr.discountPct}%</span>` : ''}
            ${renderSvg(p.art, { finish: pr.colorKey })}
            ${pr.onSale ? `<span class="wl-flash-mini">⚡ -${pr.discountPct}% · ${leftTime}</span>` : ''}
          </button>
          <div class="wl-card-body">
            <span class="wl-card-cat">${esc(catName(p.cat))} · ${esc(pr.ref)}</span>
            <h3 class="wl-card-title" data-open="${p.id}">${esc(pName(p))}</h3>

            <div class="wl-var-row">
              ${p.sizes.map((s, si) => `<button type="button" class="wl-var-pill ${sel.sizeIdx === si ? 'active' : ''}" data-size="${p.id}:${si}">${esc(s.label)}</button>`).join('')}
            </div>
            <div class="wl-swatches" aria-label="${t('Finish', 'Finition')}">
              ${p.colors.map((c, ci) => {
                const sw = SEED.colorSwatches[c] || { hex: '#888', en: c, fr: c };
                return `<button type="button" class="wl-swatch ${sel.colorIdx === ci ? 'active' : ''}" style="background:${sw.hex}" title="${esc(colorLabel(c))}" aria-label="${esc(colorLabel(c))}" data-color="${p.id}:${ci}"></button>`;
              }).join('')}
              <small style="font-size:11.5px;color:var(--sub);margin-left:4px">${esc(colorLabel(pr.colorKey))}</small>
            </div>

            <div class="wl-card-foot">
              <div class="wl-price">
                ${formatMAD(pr.unitPrice)}
                ${pr.onSale ? `<del>${pr.originalPrice} MAD</del>` : ''}
              </div>
              <button type="button" class="wl-btn primary sm" data-add="${p.id}" ${p.stock <= 0 ? 'disabled' : ''}>
                + ${t('Add', 'Panier')}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-size]').forEach(b => {
      b.onclick = () => {
        const [pid, si] = b.dataset.size.split(':');
        const cur = state.selections[pid] || { sizeIdx: 0, colorIdx: 0 };
        state.selections[pid] = { ...cur, sizeIdx: Number(si) };
        renderProductGrid();
      };
    });
    grid.querySelectorAll('[data-color]').forEach(b => {
      b.onclick = () => {
        const [pid, ci] = b.dataset.color.split(':');
        const cur = state.selections[pid] || { sizeIdx: 0, colorIdx: 0 };
        state.selections[pid] = { ...cur, colorIdx: Number(ci) };
        renderProductGrid();
      };
    });
    grid.querySelectorAll('[data-open]').forEach(el => { el.onclick = () => openProductModal(el.dataset.open); });
    grid.querySelectorAll('[data-add]').forEach(btn => {
      btn.onclick = () => {
        const prod = state.products.find(x => x.id === btn.dataset.add);
        if (!prod) return;
        const sel = getSelection(prod);
        addToCart(prod.id, sel.sizeIdx, sel.colorIdx, 1);
      };
    });
  }

  // =========================================================================
  // PRODUCT DETAIL MODAL
  // =========================================================================
  function openProductModal(productId) {
    const prod = state.products.find(x => x.id === productId);
    if (!prod) return;
    let { sizeIdx, colorIdx } = getSelection(prod);
    let qty = 1;
    let viewMode = 'front';
    const modal = document.getElementById('wl-modal');

    const draw = () => {
      const pr = getVariantPricing(prod, sizeIdx, colorIdx);
      document.getElementById('wl-modal-body').innerHTML = `
        <div class="wl-detail-grid">
          <div>
            <div class="wl-gallery-main">${renderSvg(prod.art, { finish: pr.colorKey, view: viewMode })}</div>
            <div class="wl-gallery-thumbs">
              ${['front', 'detail', 'angle'].map(v => `
                <button type="button" class="${viewMode === v ? 'active' : ''}" data-mv="${v}">
                  ${renderSvg(prod.art, { finish: pr.colorKey, view: v })}
                </button>
              `).join('')}
            </div>
          </div>
          <div>
            <span class="wl-card-cat">${esc(catName(prod.cat))} · ${esc(pr.ref)}</span>
            <h2 id="wl-modal-title" style="font:700 26px/1.18 Georgia,serif;margin:6px 0 10px">${esc(pName(prod))}</h2>
            <div class="wl-price" style="font-size:24px;margin-bottom:10px">
              ${formatMAD(pr.unitPrice)}
              ${pr.onSale ? `<del style="font-size:15px">${formatMAD(pr.originalPrice)}</del> <span style="font-size:13px;color:var(--copper)">(-${pr.discountPct}%)</span>` : ''}
            </div>
            <p style="color:var(--sub);margin-bottom:16px">${esc(pDesc(prod))}</p>

            <div style="margin-bottom:14px">
              <strong style="font-size:12.5px;display:block;margin-bottom:6px">${t('Select Size', 'Choisir la Taille')}:</strong>
              <div class="wl-var-row">
                ${prod.sizes.map((s, i) => `<button type="button" class="wl-var-pill ${sizeIdx === i ? 'active' : ''}" data-ms="${i}">${esc(s.label)}</button>`).join('')}
              </div>
            </div>

            <div style="margin-bottom:16px">
              <strong style="font-size:12.5px;display:block;margin-bottom:6px">${t('Select Finish / Color', 'Choisir la Finition')}: ${esc(colorLabel(pr.colorKey))}</strong>
              <div class="wl-swatches">
                ${prod.colors.map((c, i) => {
                  const sw = SEED.colorSwatches[c] || { hex: '#888' };
                  return `<button type="button" class="wl-swatch ${colorIdx === i ? 'active' : ''}" style="background:${sw.hex};width:26px;height:26px" data-mc="${i}" title="${esc(colorLabel(c))}"></button>`;
                }).join('')}
              </div>
            </div>

            <div style="font-size:13px;font-weight:600;color:${prod.stock > 0 ? '#15803D' : 'var(--red)'};margin-bottom:16px">
              ● ${prod.stock > 0 ? `${t('Available stock', 'Stock disponible')}: ${prod.stock}` : t('Out of stock', 'Rupture de stock')}
            </div>

            <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
              <div class="wl-qty">
                <button type="button" id="wlm-dec">−</button>
                <strong style="min-width:22px;text-align:center">${qty}</strong>
                <button type="button" id="wlm-inc">+</button>
              </div>
              <button type="button" class="wl-btn primary" id="wlm-add" ${prod.stock <= 0 ? 'disabled' : ''}>
                ${t('Add to Cart', 'Ajouter au panier')} · ${formatMAD(pr.unitPrice * qty)}
              </button>
            </div>
          </div>
        </div>
      `;
      document.querySelectorAll('[data-mv]').forEach(b => b.onclick = () => { viewMode = b.dataset.mv; draw(); });
      document.querySelectorAll('[data-ms]').forEach(b => b.onclick = () => { sizeIdx = Number(b.dataset.ms); draw(); });
      document.querySelectorAll('[data-mc]').forEach(b => b.onclick = () => { colorIdx = Number(b.dataset.mc); draw(); });
      document.getElementById('wlm-dec').onclick = () => { if (qty > 1) { qty--; draw(); } };
      document.getElementById('wlm-inc').onclick = () => { if (qty < prod.stock) { qty++; draw(); } };
      document.getElementById('wlm-add').onclick = () => {
        state.selections[prod.id] = { sizeIdx, colorIdx };
        addToCart(prod.id, sizeIdx, colorIdx, qty);
        modal.close();
        renderProductGrid();
      };
    };

    draw();
    if (!modal.open) modal.showModal();
  }

  // =========================================================================
  // CART DRAWER & "COMMANDER" WHATSAPP CHECKOUT FLOW
  // =========================================================================
  function renderCartDrawer() {
    const drawer = document.getElementById('wl-cart-drawer');
    const lines = resolveCartLines();
    const origSub = lines.reduce((s, l) => s + l.originalPrice * l.qty, 0);
    const finalTotal = lines.reduce((s, l) => s + l.unitPrice * l.qty, 0);
    const savings = origSub - finalTotal;

    drawer.innerHTML = `
      <div class="wl-cart-head">
        <h2 style="font:700 20px Georgia,serif">${t('Guest Cart', 'Votre Panier')} (${cartCount()})</h2>
        <button type="button" class="wl-btn sm" style="background:rgba(255,255,255,.14);color:#fff" id="wl-close-cart">×</button>
      </div>
      <div class="wl-cart-items">
        ${!lines.length ? `
          <div style="text-align:center;padding:44px 12px;color:var(--sub)">
            <p>${t('Your cart is empty. Add cookware items to test the Commander & PDF WhatsApp workflow.', 'Votre panier est vide. Ajoutez des articles pour tester la commande PDF WhatsApp.')}</p>
          </div>
        ` : lines.map(l => `
          <div class="wl-cart-item">
            ${renderSvg(l.product.art, { finish: l.colorKey })}
            <div>
              <strong style="font-size:14px;display:block">${esc(pName(l.product))}</strong>
              <small style="color:var(--sub)">${esc(l.ref)} · ${esc(l.variantLabel)}</small>
              <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px">
                <div class="wl-qty">
                  <button type="button" data-cdec="${l.index}">−</button>
                  <span>${l.qty}</span>
                  <button type="button" data-cinc="${l.index}">+</button>
                </div>
                <strong style="color:var(--green-950)">${formatMAD(l.unitPrice * l.qty)}</strong>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
      ${lines.length ? `
        <div class="wl-cart-foot">
          ${savings > 0 ? `<div style="display:flex;justify-content:space-between;font-size:13.5px;color:var(--copper)"><span>${t('Flash Sale Discount', 'Remise Vente Flash')}</span><strong>-${formatMAD(savings)}</strong></div>` : ''}
          <div style="display:flex;justify-content:space-between;font-size:18px;font-weight:700">
            <span>Total</span><span>${formatMAD(finalTotal)}</span>
          </div>
          <button type="button" class="wl-btn whatsapp" id="wl-go-checkout">Commander →</button>
          <small style="text-align:center;color:var(--sub)">${t('No account required · Generates PDF + WhatsApp preview', 'Sans création de compte · Génère PDF + aperçu WhatsApp')}</small>
        </div>
      ` : ''}
    `;

    drawer.querySelector('#wl-close-cart').onclick = () => openCart(false);
    drawer.querySelectorAll('[data-cdec]').forEach(b => b.onclick = () => changeCartQty(Number(b.dataset.cdec), -1));
    drawer.querySelectorAll('[data-cinc]').forEach(b => b.onclick = () => changeCartQty(Number(b.dataset.cinc), 1));
    const chk = drawer.querySelector('#wl-go-checkout');
    if (chk) chk.onclick = () => { openCart(false); openCommanderCheckout(); };
  }

  function openCommanderCheckout() {
    const lines = resolveCartLines();
    if (!lines.length) return;
    const subtotal = lines.reduce((s, l) => s + l.originalPrice * l.qty, 0);
    const total = lines.reduce((s, l) => s + l.unitPrice * l.qty, 0);
    const discountTotal = subtotal - total;
    const modal = document.getElementById('wl-modal');

    document.getElementById('wl-modal-body').innerHTML = `
      <span class="wl-card-cat">${t('Guest Checkout · No Registration Required', 'Commande Invité · Sans Inscription')}</span>
      <h2 id="wl-modal-title" style="font:700 26px Georgia,serif;margin:6px 0 16px">${t('Confirm Your Demo Order', 'Valider votre Commande Démo')}</h2>
      <form id="wl-commander-form" class="wl-form-grid">
        <div class="wl-field">
          <label for="g-name">${t('Your Name *', 'Votre Nom *')}</label>
          <input id="g-name" required value="Hicham El Amrani">
        </div>
        <div class="wl-field">
          <label for="g-city">${t('City *', 'Ville *')}</label>
          <select id="g-city">
            ${['Tangier', 'Tetouan', 'Casablanca', 'Rabat', 'Marrakech', 'Fes', 'Agadir'].map(c => `<option>${c}</option>`).join('')}
          </select>
        </div>
        <div class="wl-field full">
          <label for="g-note">${t('Delivery Note (Optional)', 'Remarque de livraison (Optionnel)')}</label>
          <input id="g-note" placeholder="${t('e.g., Afternoon delivery preferred', 'ex. Livraison souhaitée l’après-midi')}">
        </div>
        <div class="wl-field full" style="background:var(--cream);border:1px solid var(--line);border-radius:12px;padding:14px">
          <strong style="display:block;margin-bottom:8px">${t('Order Items', 'Articles')} (${cartCount()})</strong>
          ${lines.map(l => `
            <div style="display:flex;justify-content:space-between;font-size:13.5px;padding:3px 0">
              <span>${l.qty} × ${esc(pName(l.product))} <small style="color:var(--sub)">(${esc(l.variantLabel)})</small></span>
              <strong>${formatMAD(l.unitPrice * l.qty)}</strong>
            </div>
          `).join('')}
          ${discountTotal > 0 ? `<div style="display:flex;justify-content:space-between;font-size:13px;color:var(--copper);margin-top:6px"><span>${t('Flash Sale Discounts', 'Remises Vente Flash')}</span><strong>-${formatMAD(discountTotal)}</strong></div>` : ''}
          <div style="display:flex;justify-content:space-between;font-size:17px;font-weight:700;margin-top:8px;padding-top:8px;border-top:1px solid var(--line)">
            <span>Total</span><span>${formatMAD(total)}</span>
          </div>
        </div>
        <div class="wl-field full" style="display:flex;justify-content:flex-end;gap:10px;align-items:center">
          <small style="color:var(--sub)">${t('Simulation only — no real WhatsApp message sent.', 'Simulation uniquement — aucun message WhatsApp réel envoyé.')}</small>
          <button type="submit" class="wl-btn whatsapp" style="padding:0 26px;font-size:15px">Commander</button>
        </div>
      </form>
    `;

    document.getElementById('wl-commander-form').onsubmit = async e => {
      e.preventDefault();
      const customer = document.getElementById('g-name').value.trim();
      const city = document.getElementById('g-city').value;
      const note = document.getElementById('g-note').value.trim();
      if (customer.length < 2) {
        toast(t('Please enter a guest name.', 'Veuillez saisir votre nom.'), 'error');
        return;
      }

      state.orderSeq = (state.orderSeq || state.orders.length) + 1;
      const orderNumber = `DEMO-${String(state.orderSeq).padStart(5, '0')}`;
      const newOrder = {
        orderNumber,
        date: new Date().toISOString().slice(0, 10),
        customer,
        city,
        note,
        status: 'pending',
        subtotal,
        discountTotal,
        total,
        items: lines.map(l => ({
          id: l.product.id,
          ref: l.ref,
          art: l.product.art,
          color: l.colorKey,
          name: pName(l.product),
          variant: l.variantLabel,
          qty: l.qty,
          originalPrice: l.originalPrice,
          unitPrice: l.unitPrice,
          discountPct: l.discountPct
        }))
      };

      // Update shared stock & persist order
      lines.forEach(l => { l.product.stock = Math.max(0, l.product.stock - l.qty); });
      state.orders.unshift(newOrder);
      state.cart = [];
      saveState();
      renderHeader();
      if (state.view === 'store') renderProductGrid();

      const waText = buildWhatsAppMessage(newOrder);

      document.getElementById('wl-modal-body').innerHTML = `
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
          <span style="width:42px;height:42px;border-radius:50%;background:#DCFCE7;color:#15803D;display:grid;place-items:center;font-size:22px;flex:none">✓</span>
          <div>
            <span class="wl-card-cat">${t('Order Confirmed & Saved in Admin', 'Commande Confirmée & Enregistrée')}</span>
            <h2 id="wl-modal-title" style="font:700 24px Georgia,serif">${esc(orderNumber)} · ${formatMAD(total)}</h2>
          </div>
        </div>

        <div class="wl-wa-card">
          <div class="wl-wa-head">
            <span>💬 ${t('Simulated WhatsApp Order Message', 'Aperçu du Message WhatsApp (Simulé)')}</span>
            <button type="button" class="wl-btn sm" style="background:rgba(255,255,255,.18);color:#fff" id="wl-copy-wa">${t('Copy Text', 'Copier')}</button>
          </div>
          <div class="wl-wa-bubble" id="wl-wa-text"></div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center;margin-top:16px">
          <button type="button" class="wl-btn primary" id="wl-dl-pdf">📄 ${t('Download', 'Télécharger')} Commande-${esc(orderNumber)}.pdf ↓</button>
          <button type="button" class="wl-btn outline" id="wl-open-admin-ord">${t('Inspect in Admin Dashboard', 'Voir dans l’Admin')} →</button>
        </div>
      `;
      document.getElementById('wl-wa-text').textContent = waText;
      document.getElementById('wl-copy-wa').onclick = async () => {
        try { await navigator.clipboard.writeText(waText); toast(t('WhatsApp message copied!', 'Message WhatsApp copié !'), 'success'); } catch {}
      };
      document.getElementById('wl-dl-pdf').onclick = () => generateOrderPdf(newOrder);
      document.getElementById('wl-open-admin-ord').onclick = () => {
        modal.close();
        state.view = 'admin';
        state.adminTab = 'orders';
        saveState();
        renderAll();
      };
      toast(t(`Order ${orderNumber} created! Generating PDF ready for download.`, `Commande ${orderNumber} créée ! PDF prêt au téléchargement.`), 'success');
    };

    if (!modal.open) modal.showModal();
  }

  // =========================================================================
  // ADMINISTRATOR DEMONSTRATION (Flash Sales, Orders + PDF Preview, Products, Categories, Stats)
  // =========================================================================
  function renderAdmin() {
    destroyCharts();
    const totalRev = state.orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0);
    const lowStock = state.products.filter(p => p.stock <= 12).length;

    const tabs = [
      ['dashboard', t('Dashboard & Stats', 'Tableau de Bord')],
      ['promos', `⚡ ${t('Flash Sales & Promos', 'Ventes Flash & Promos')}`],
      ['orders', `${t('Orders & PDFs', 'Commandes & PDFs')} (${state.orders.length})`],
      ['products', `${t('Products', 'Produits')} (${state.products.length})`],
      ['categories', `${t('Categories', 'Catégories')} (${state.categories.length})`]
    ];

    const app = document.getElementById('wl-app');
    app.innerHTML = `
      <div class="wl-container wl-section">
        <div class="wl-sec-head">
          <div>
            <span class="wl-card-cat">${t('Demonstration Administration · Shared Local Dataset', 'Administration Démo · Données Synchronisées')}</span>
            <h2>${t('Awani Wlad Lhaj Admin Console', 'Console Admin Awani Wlad Lhaj')}</h2>
          </div>
          <button type="button" class="wl-btn outline" id="wl-back-store">← ${t('Return to Storefront', 'Retour Boutique')}</button>
        </div>

        <div class="wl-chips">
          ${tabs.map(([k, lbl]) => `<button type="button" class="wl-chip ${state.adminTab === k ? 'active' : ''}" data-atab="${k}">${lbl}</button>`).join('')}
        </div>

        <div id="wl-admin-body"></div>
      </div>
    `;

    app.querySelector('#wl-back-store').onclick = () => { state.view = 'store'; saveState(); renderAll(); };
    app.querySelectorAll('[data-atab]').forEach(b => b.onclick = () => { state.adminTab = b.dataset.atab; saveState(); renderAdmin(); });

    const body = document.getElementById('wl-admin-body');

    if (state.adminTab === 'dashboard') {
      body.innerHTML = `
        <div class="wl-kpi-grid">
          <div class="wl-kpi"><small>${t('Demo Sales Total', 'Ventes Démo')}</small><strong>${formatMAD(totalRev)}</strong></div>
          <div class="wl-kpi"><small>${t('WhatsApp Orders', 'Commandes WhatsApp')}</small><strong>${state.orders.length}</strong></div>
          <div class="wl-kpi"><small>${t('Active Flash Sale', 'Vente Flash Active')}</small><strong style="color:${isFlashActive() ? 'var(--copper)' : 'var(--sub)'}">${isFlashActive() ? `-${state.flashSale.discountPct}%` : t('Inactive', 'Inactive')}</strong></div>
          <div class="wl-kpi"><small>${t('Low Stock Items', 'Articles Stock Faible')}</small><strong style="color:${lowStock ? 'var(--copper)' : '#15803D'}">${lowStock}</strong></div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px">
          <div class="wl-panel">
            <h3 style="margin-bottom:14px;font-family:var(--font-display)">${t('Stock Units by Category', 'Stock par Catégorie')}</h3>
            <canvas id="wl-chart-stock" height="190"></canvas>
          </div>
          <div class="wl-panel">
            <h3 style="margin-bottom:14px;font-family:var(--font-display)">${t('Orders Revenue Breakdown', 'Chiffre d’Affaires par Commande')}</h3>
            <canvas id="wl-chart-orders" height="190"></canvas>
          </div>
        </div>
      `;
      if (window.Chart) {
        charts.push(new Chart(document.getElementById('wl-chart-stock'), {
          type: 'bar',
          data: {
            labels: state.categories.map(c => lang === 'fr' ? c.fr : c.en),
            datasets: [{ label: t('Units', 'Unités'), data: state.categories.map(c => state.products.filter(p => p.cat === c.id).reduce((s, p) => s + p.stock, 0)), backgroundColor: '#113A2F', borderRadius: 6 }]
          },
          options: { responsive: true, plugins: { legend: { display: false } } }
        }));
        charts.push(new Chart(document.getElementById('wl-chart-orders'), {
          type: 'bar',
          data: {
            labels: state.orders.slice(0, 8).map(o => o.orderNumber),
            datasets: [{ label: 'MAD', data: state.orders.slice(0, 8).map(o => o.total), backgroundColor: '#B45326', borderRadius: 6 }]
          },
          options: { responsive: true, plugins: { legend: { display: false } } }
        }));
      }
    } else if (state.adminTab === 'promos') {
      const fs = state.flashSale;
      const active = isFlashActive();
      body.innerHTML = `
        <div class="wl-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:18px">
            <div>
              <h3 style="font:700 22px Georgia,serif">${t('Black Friday & Flash Sale Engine', 'Configuration Ventes Flash & Black Friday')}</h3>
              <p style="color:var(--sub);font-size:13.5px">${t('When the countdown hits 00:00:00, original prices return automatically across the store and cart.', 'Dès que le compte à rebours atteint 00:00:00, les prix initiaux reviennent automatiquement.')}</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="wl-btn outline sm" id="fs-test-expire">⏱ ${t('Test Auto-Expire (4s)', 'Tester Expiration Auto (4s)')}</button>
              <button type="button" class="wl-btn ${active ? 'danger' : 'primary'} sm" id="fs-toggle">
                ${active ? t('Deactivate Promotion', 'Désactiver la Promo') : t('Activate Promotion', 'Activer la Promo')}
              </button>
            </div>
          </div>

          <form id="fs-form" class="wl-form-grid">
            <div class="wl-field">
              <label for="fs-title">${t('Campaign Name', 'Nom de la campagne')}</label>
              <input id="fs-title" value="${esc(fs.title)}">
            </div>
            <div class="wl-field">
              <label for="fs-disc">${t('Discount Percentage (%)', 'Pourcentage de remise (%)')}</label>
              <input id="fs-disc" type="number" min="5" max="70" value="${fs.discountPct}">
            </div>
            <div class="wl-field full">
              <label>${t('Duration Presets or Custom Duration', 'Durées prédéfinies ou durée personnalisée')}</label>
              <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
                <button type="button" class="wl-btn outline sm" data-dur="20">20 ${t('minutes', 'minutes')}</button>
                <button type="button" class="wl-btn outline sm" data-dur="60">1 ${t('hour', 'heure')}</button>
                <button type="button" class="wl-btn outline sm" data-dur="300">5 ${t('hours', 'heures')}</button>
                <span style="font-size:13px;color:var(--sub);margin-left:8px">${t('Custom (min):', 'Personnalisé (min) :')}</span>
                <input id="fs-custom-min" type="number" min="1" max="10080" value="45" style="width:90px">
                <button type="button" class="wl-btn copper sm" id="fs-apply-custom">${t('Launch Custom Duration', 'Lancer durée perso')}</button>
              </div>
            </div>
            <div class="wl-field full">
              <label>${t('Selected Products', 'Produits inclus')} (${fs.productIds.length})</label>
              <div class="wl-promo-checkgrid">
                ${state.products.map(p => `
                  <label><input type="checkbox" value="${p.id}" ${fs.productIds.includes(p.id) ? 'checked' : ''}><span>${esc(pName(p))}</span></label>
                `).join('')}
              </div>
            </div>
            <div class="wl-field full">
              <button type="submit" class="wl-btn primary">${t('Save Flash Sale Settings', 'Enregistrer la Vente Flash')}</button>
            </div>
          </form>
        </div>
      `;

      const collectProducts = () => [...body.querySelectorAll('.wl-promo-checkgrid input:checked')].map(i => i.value);
      const launchForMinutes = mins => {
        state.flashSale.title = document.getElementById('fs-title').value.trim() || 'Flash Sale';
        state.flashSale.discountPct = Math.min(70, Math.max(5, Number(document.getElementById('fs-disc').value) || 20));
        state.flashSale.productIds = collectProducts();
        state.flashSale.active = true;
        state.flashSale.expiresAt = Date.now() + mins * 60 * 1000;
        lastPromoActive = true;
        saveState();
        renderFlashRibbon();
        renderAdmin();
        toast(t(`Flash sale activated for ${mins} min (-${state.flashSale.discountPct}%)!`, `Vente flash activée pour ${mins} min (-${state.flashSale.discountPct}%) !`), 'success');
      };

      body.querySelectorAll('[data-dur]').forEach(b => b.onclick = () => launchForMinutes(Number(b.dataset.dur)));
      body.querySelector('#fs-apply-custom').onclick = () => launchForMinutes(Math.max(1, Number(document.getElementById('fs-custom-min').value) || 30));
      body.querySelector('#fs-test-expire').onclick = () => {
        state.flashSale.productIds = collectProducts();
        state.flashSale.active = true;
        state.flashSale.expiresAt = Date.now() + 4000;
        lastPromoActive = true;
        saveState();
        renderFlashRibbon();
        toast(t('Flash sale set to expire in 4 seconds — watch original prices restore automatically!', 'Expiration programmée dans 4 secondes — observez le retour automatique des prix !'), 'warn');
      };
      body.querySelector('#fs-toggle').onclick = () => {
        state.flashSale.active = !active;
        if (state.flashSale.active && state.flashSale.expiresAt <= Date.now()) {
          state.flashSale.expiresAt = Date.now() + 60 * 60 * 1000;
        }
        lastPromoActive = isFlashActive();
        saveState(); renderFlashRibbon(); renderAdmin();
      };
      body.querySelector('#fs-form').onsubmit = e => {
        e.preventDefault();
        state.flashSale.title = document.getElementById('fs-title').value.trim() || 'Flash Sale';
        state.flashSale.discountPct = Math.min(70, Math.max(5, Number(document.getElementById('fs-disc').value) || 20));
        state.flashSale.productIds = collectProducts();
        saveState(); renderFlashRibbon(); renderAdmin();
        toast(t('Promotion configuration saved.', 'Configuration promotionnelle enregistrée.'), 'success');
      };
    } else if (state.adminTab === 'orders') {
      body.innerHTML = `
        <div class="wl-panel">
          <table class="wl-table">
            <thead><tr><th>Order #</th><th>Date</th><th>${t('Guest', 'Client')}</th><th>${t('Items', 'Articles')}</th><th>Total</th><th>${t('Status', 'Statut')}</th><th>PDF</th></tr></thead>
            <tbody>
              ${state.orders.map((o, idx) => `
                <tr>
                  <td><strong>${esc(o.orderNumber)}</strong></td>
                  <td>${esc(o.date)}</td>
                  <td>${esc(o.customer)} (${esc(o.city)})</td>
                  <td>${o.items.reduce((s, x) => s + x.qty, 0)}</td>
                  <td><strong>${formatMAD(o.total)}</strong></td>
                  <td>
                    <select data-os="${idx}" style="padding:5px 8px;border:1px solid var(--line);border-radius:7px">
                      ${['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map(st => `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                    </select>
                  </td>
                  <td><button type="button" class="wl-btn outline sm" data-opdf="${idx}">📄 PDF ↓</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      body.querySelectorAll('[data-os]').forEach(sel => {
        sel.onchange = () => {
          state.orders[Number(sel.dataset.os)].status = sel.value;
          saveState();
          toast(t('Order status updated.', 'Statut de commande mis à jour.'), 'success');
        };
      });
      body.querySelectorAll('[data-opdf]').forEach(b => {
        b.onclick = () => generateOrderPdf(state.orders[Number(b.dataset.opdf)]);
      });
    } else if (state.adminTab === 'products') {
      body.innerHTML = `
        <div style="display:flex;justify-content:flex-end;margin-bottom:12px">
          <button type="button" class="wl-btn primary sm" id="wl-new-prod">+ ${t('Add Cookware Product', 'Ajouter un Article')}</button>
        </div>
        <div class="wl-panel">
          <table class="wl-table">
            <thead><tr><th>Ref</th><th>${t('Product', 'Produit')}</th><th>${t('Category', 'Catégorie')}</th><th>${t('Base Price', 'Prix Base')}</th><th>Stock</th><th>Actions</th></tr></thead>
            <tbody>
              ${state.products.map(p => `
                <tr>
                  <td><code>${esc(p.ref)}</code></td>
                  <td><strong>${esc(pName(p))}</strong></td>
                  <td>${esc(catName(p.cat))}</td>
                  <td>${formatMAD(p.basePrice)}</td>
                  <td>${p.stock}</td>
                  <td style="display:flex;gap:6px">
                    <button type="button" class="wl-btn outline sm" data-ep="${p.id}">${t('Edit', 'Modifier')}</button>
                    <button type="button" class="wl-btn danger sm" data-dp="${p.id}">${t('Delete', 'Suppr.')}</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      body.querySelector('#wl-new-prod').onclick = () => openAdminProductForm(null);
      body.querySelectorAll('[data-ep]').forEach(b => b.onclick = () => openAdminProductForm(b.dataset.ep));
      body.querySelectorAll('[data-dp]').forEach(b => {
        b.onclick = () => {
          state.products = state.products.filter(x => x.id !== b.dataset.dp);
          saveState(); renderAdmin();
          toast(t('Product removed.', 'Article supprimé.'), 'info');
        };
      });
    } else if (state.adminTab === 'categories') {
      body.innerHTML = `
        <div class="wl-panel">
          <form id="wl-add-cat" style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;margin-bottom:18px">
            <div class="wl-field" style="flex:1;min-width:170px"><label>Name (EN)</label><input id="wlc-en" required placeholder="e.g., Ceramic Bowls"></div>
            <div class="wl-field" style="flex:1;min-width:170px"><label>Nom (FR)</label><input id="wlc-fr" required placeholder="ex. Bols Céramique"></div>
            <button type="submit" class="wl-btn primary">+ ${t('Add Category', 'Ajouter')}</button>
          </form>
          <table class="wl-table">
            <thead><tr><th>ID</th><th>EN</th><th>FR</th><th>${t('Items', 'Articles')}</th></tr></thead>
            <tbody>
              ${state.categories.map(c => `<tr><td><code>${esc(c.id)}</code></td><td>${esc(c.en)}</td><td>${esc(c.fr)}</td><td>${state.products.filter(p => p.cat === c.id).length}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      `;
      body.querySelector('#wl-add-cat').onsubmit = e => {
        e.preventDefault();
        const en = document.getElementById('wlc-en').value.trim();
        const fr = document.getElementById('wlc-fr').value.trim();
        const id = norm(en).replace(/[^a-z0-9]+/g, '-') || ('c-' + Date.now());
        if (state.categories.some(x => x.id === id)) return;
        state.categories.push({ id, en, fr });
        saveState(); renderAdmin();
        toast(t('Category added!', 'Catégorie ajoutée !'), 'success');
      };
    }
  }

  function openAdminProductForm(pid) {
    const editing = pid ? state.products.find(p => p.id === pid) : null;
    const modal = document.getElementById('wl-modal');
    const arts = ['tagine', 'couscoussier', 'pressure-cooker', 'berrad', 'casserole', 'stock', 'pan', 'utensils', 'knife-set', 'wood-board', 'tableware', 'platter', 'moka', 'kettle'];

    document.getElementById('wl-modal-body').innerHTML = `
      <h2 id="wl-modal-title" style="font:700 24px Georgia,serif;margin-bottom:14px">${editing ? t('Edit Product', 'Modifier l’Article') : t('New Cookware Item', 'Nouvel Article')}</h2>
      <form id="wla-form" class="wl-form-grid">
        <div class="wl-field"><label>Name (EN) *</label><input id="wp-en" required value="${esc(editing ? editing.name.en : '')}"></div>
        <div class="wl-field"><label>Nom (FR) *</label><input id="wp-fr" required value="${esc(editing ? editing.name.fr : '')}"></div>
        <div class="wl-field"><label>Ref *</label><input id="wp-ref" required value="${esc(editing ? editing.ref : 'WL-NEW-' + (state.products.length + 1))}"></div>
        <div class="wl-field"><label>${t('Category', 'Catégorie')}</label><select id="wp-cat">${state.categories.map(c => `<option value="${c.id}" ${editing && editing.cat === c.id ? 'selected' : ''}>${esc(lang === 'fr' ? c.fr : c.en)}</option>`).join('')}</select></div>
        <div class="wl-field"><label>${t('Base Price (MAD) *', 'Prix de Base (MAD) *')}</label><input id="wp-price" type="number" min="20" required value="${editing ? editing.basePrice : 250}"></div>
        <div class="wl-field"><label>Stock *</label><input id="wp-stock" type="number" min="0" required value="${editing ? editing.stock : 20}"></div>
        <div class="wl-field full"><label>${t('Illustration Style', 'Style Visuel')}</label><select id="wp-art">${arts.map(a => `<option value="${a}" ${editing && editing.art === a ? 'selected' : ''}>${a}</option>`).join('')}</select></div>
        <div class="wl-field full"><button type="submit" class="wl-btn primary">${editing ? t('Save Changes', 'Enregistrer') : t('Add to Store', 'Ajouter à la Boutique')}</button></div>
      </form>
    `;

    document.getElementById('wla-form').onsubmit = e => {
      e.preventDefault();
      const en = document.getElementById('wp-en').value.trim();
      const fr = document.getElementById('wp-fr').value.trim();
      const ref = document.getElementById('wp-ref').value.trim();
      const cat = document.getElementById('wp-cat').value;
      const basePrice = Number(document.getElementById('wp-price').value);
      const stock = Number(document.getElementById('wp-stock').value);
      const art = document.getElementById('wp-art').value;
      if (editing) {
        editing.name = { en, fr }; editing.ref = ref; editing.cat = cat; editing.basePrice = basePrice; editing.stock = stock; editing.art = art;
      } else {
        state.products.unshift({
          id: 'wl-' + Date.now(), ref, cat, art, name: { en, fr }, basePrice, stock,
          sizes: [{ label: 'Medium', add: 0 }, { label: 'Large', add: 60 }],
          colors: ['copper', 'emerald', 'steel'],
          desc: { en: 'Artisan Moroccan kitchenware added via Admin demo.', fr: 'Article ajouté via le panneau Admin démo.' }
        });
      }
      saveState(); modal.close(); renderAdmin();
      toast(t('Product saved and live on storefront!', 'Produit enregistré et visible en boutique !'), 'success');
    };
    if (!modal.open) modal.showModal();
  }

  function renderAll() {
    document.documentElement.lang = lang;
    renderBanner();
    renderFlashRibbon();
    renderHeader();
    renderFooter();
    if (state.view === 'store') renderStorefront();
    else renderAdmin();
  }

  document.getElementById('wl-cart-backdrop').onclick = () => openCart(false);
  const modal = document.getElementById('wl-modal');
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('.wl-modal-close')) modal.close(); });

  lastPromoActive = isFlashActive();
  renderAll();
  setInterval(tickPromotion, 1000);
})();
