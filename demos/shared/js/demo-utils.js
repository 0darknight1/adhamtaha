'use strict';

// Shared utilities for all four interactive portfolio demos.
window.DemoUtils = (() => {
  function esc(str) {
    return String(str ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function getInitialLang(defaultLang = 'en') {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'fr' || param === 'en') return param;
    try {
      const ps = JSON.parse(localStorage.getItem('portfolio_settings') || 'null');
      if (ps && (ps.lang === 'fr' || ps.lang === 'en')) return ps.lang;
      const legacy = localStorage.getItem('lang');
      if (legacy === 'fr' || legacy === 'en') return legacy;
    } catch {}
    return defaultLang;
  }

  function persistLang(lang) {
    try {
      const ps = JSON.parse(localStorage.getItem('portfolio_settings') || '{}');
      ps.lang = lang;
      localStorage.setItem('portfolio_settings', JSON.stringify(ps));
      localStorage.setItem('lang', lang);
    } catch {}
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.replaceState({}, '', url.toString());
  }

  function toast(message, type = 'info') {
    let wrap = document.querySelector('.demo-toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'demo-toast-wrap';
      wrap.setAttribute('aria-live', 'polite');
      document.body.appendChild(wrap);
    }
    const el = document.createElement('div');
    el.className = `demo-toast ${type}`;
    el.textContent = message;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'opacity .22s, transform .22s';
      setTimeout(() => el.remove(), 240);
    }, 3200);
  }

  function confirmDialog({ title, message, confirmLabel, cancelLabel }) {
    return new Promise(resolve => {
      const dlg = document.createElement('dialog');
      dlg.className = 'demo-confirm-dialog';
      dlg.innerHTML = `
        <h3>${esc(title)}</h3>
        <p>${esc(message)}</p>
        <div class="confirm-actions">
          <button type="button" class="btn-cancel">${esc(cancelLabel)}</button>
          <button type="button" class="btn-confirm">${esc(confirmLabel)}</button>
        </div>
      `;
      document.body.appendChild(dlg);
      const cleanup = val => {
        dlg.close();
        dlg.remove();
        resolve(val);
      };
      dlg.querySelector('.btn-cancel').onclick = () => cleanup(false);
      dlg.querySelector('.btn-confirm').onclick = () => cleanup(true);
      dlg.addEventListener('cancel', e => { e.preventDefault(); cleanup(false); });
      dlg.showModal();
    });
  }

  function mountDemoBanner({ container, lang, onLangToggle, onReset, extraHtml = '' }) {
    const tr = (en, fr) => (lang === 'fr' ? fr : en);
    container.className = 'portfolio-demo-bar';
    container.innerHTML = `
      <a class="demo-return-btn" href="../../index.html#projects">
        ← ${tr('Return to Portfolio', 'Retour au Portfolio')}
      </a>
      <span class="demo-banner-center">
        <span class="demo-banner-dot" aria-hidden="true"></span>
        <span>${tr('Interactive Demo – Sample Data', 'Démo Interactive – Données Fictives')}</span>
      </span>
      <div class="demo-banner-controls">
        ${extraHtml}
        <button type="button" class="demo-ctrl-btn" id="demo-lang-btn" title="EN / FR">${lang === 'fr' ? 'EN' : 'FR'}</button>
        ${onReset ? `<button type="button" class="demo-ctrl-btn danger" id="demo-reset-btn">${tr('Reset Demo', 'Réinitialiser')}</button>` : ''}
      </div>
    `;
    container.querySelector('#demo-lang-btn').onclick = () => {
      const next = lang === 'fr' ? 'en' : 'fr';
      persistLang(next);
      onLangToggle(next);
    };
    if (onReset) {
      container.querySelector('#demo-reset-btn').onclick = async () => {
        const ok = await confirmDialog({
          title: tr('Reset Demonstration Data?', 'Réinitialiser les données de démonstration ?'),
          message: tr(
            'This will restore the original sample dataset for this application without affecting other demos.',
            'Cette action restaurera les données fictives initiales de cette application sans affecter les autres démos.'
          ),
          confirmLabel: tr('Reset Data', 'Réinitialiser'),
          cancelLabel: tr('Cancel', 'Annuler')
        });
        if (ok) onReset();
      };
    }
  }

  // Render an inline SVG string into a crisp PNG data URL for embedding inside jsPDF documents.
  function svgToPngDataUrl(svgString, width = 220, height = 165) {
    return new Promise(resolve => {
      try {
        const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          URL.revokeObjectURL(url);
          resolve(canvas.toDataURL('image/png'));
        };
        img.onerror = () => {
          URL.revokeObjectURL(url);
          resolve(null);
        };
        img.src = url;
      } catch {
        resolve(null);
      }
    });
  }

  function formatMAD(amount) {
    const n = Number(amount) || 0;
    return `${n.toLocaleString('fr-MA')} MAD`;
  }

  return { esc, getInitialLang, persistLang, toast, confirmDialog, mountDemoBanner, svgToPngDataUrl, formatMAD };
})();
