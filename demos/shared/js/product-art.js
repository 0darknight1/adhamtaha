'use strict';

// High-craft studio-lit SVG product illustration engine for Awani Rachid & Awani Wlad Lhaj.
// Supports 22+ distinct product silhouettes, color/finish overrides, and multi-view studio galleries.
window.ProductArt = (() => {
  let uid = 0;

  const FINISH_PALETTES = {
    copper: ['#6E331D', '#C97B4B', '#F8D49D', '#B6633B', '#7B361F'],
    steel: ['#71757A', '#E8EAED', '#B2B6BC', '#FAFBFD', '#6C7075'],
    charcoal: ['#16171A', '#44464D', '#26282E', '#353840', '#101114'],
    emerald: ['#0F3D31', '#2B6E5B', '#4D957E', '#1D5445', '#0B2B23'],
    gold: ['#8A6218', '#D9A741', '#FCE39C', '#C4902F', '#785212'],
    clay: ['#75321D', '#BD5A35', '#E08754', '#AA4B29', '#632816'],
    cream: ['#C8BFAF', '#FFFDF8', '#F2EBE0', '#DCD3C5', '#B5AB9B'],
    red: ['#7F1D1D', '#DC2626', '#F87171', '#B91C1C', '#691616'],
    cobalt: ['#1E3A8A', '#3B82F6', '#93C5FD', '#1D4ED8', '#172554']
  };

  function grad(id, stops, vertical = false) {
    return `<linearGradient id="${id}" ${vertical ? 'x1="0" y1="0" x2="0" y2="1"' : 'x1="0" y1="0" x2="1" y2="0"'}>` +
      stops.map((c, i) => `<stop offset="${(i / (stops.length - 1)) * 100}%" stop-color="${c}"/>`).join('') +
      '</linearGradient>';
  }

  function renderSvg(kind, opts = {}) {
    const p = 'pa' + (++uid) + '_';
    const finishKey = opts.finish || 'copper';
    const mainStops = FINISH_PALETTES[finishKey] || FINISH_PALETTES.copper;
    const bg = opts.bg || 'transparent';
    const view = opts.view || 'front'; // 'front' | 'detail' | 'angle'

    const main = `url(#${p}main)`;
    const steel = `url(#${p}steel)`;
    const dark = `url(#${p}dark)`;
    const clay = `url(#${p}clay)`;
    const cream = `url(#${p}cream)`;
    const gold = `url(#${p}gold)`;
    const glass = `url(#${p}glass)`;

    const rect = (x, y, w, h, r, f, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${extra}/>`;
    const path = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
    const stroke = (d, w, c, extra = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
    const ell = (cx, cy, rx, ry, f) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}"/>`;
    const dial = (x, y, r) => ell(x, y, r, r, '#1E1D1C') + ell(x, y, r - 2.2, r - 2.2, steel) + ell(x, y, r - 5, r - 5, dark) + stroke(`M${x} ${y - r + 6}v5`, 1.8, '#FFF');

    let body = '';
    switch (kind) {
      case 'espresso':
        body =
          rect(98, 46, 204, 218, 22, dark) +
          rect(112, 96, 176, 148, 10, '#1D1B1C') +
          rect(120, 104, 160, 134, 4, '#2B2829') +
          rect(92, 34, 216, 20, 8, steel) +
          rect(88, 44, 224, 82, 18, main) +
          rect(94, 118, 212, 11, 5, steel) +
          dial(126, 82, 17) + dial(274, 82, 17) +
          ell(200, 81, 24, 24, steel) + ell(200, 81, 20, 20, '#F7F1E1') +
          stroke('M186 84a15 15 0 0 1 28 0', 2, '#1F1D1C') + stroke('M200 84l8-15', 2, '#B91C1C') +
          rect(162, 128, 76, 14, 4, steel) + rect(174, 141, 52, 11, 3, steel) +
          stroke('M226 146l56 7', 8, steel) + stroke('M272 151l74 9', 14, dark) +
          stroke('M138 130v26l-14 23v28', 5, steel) +
          rect(92, 234, 216, 28, 8, main) + rect(98, 231, 204, 8, 3, steel) +
          path('M164 188H236Q234 222 215 230H185Q166 222 164 188', cream) +
          stroke('M234 196q26-10 22 6t-26 11', 6, '#FAF4E6') +
          ell(200, 188, 36, 4.5, '#FFF8EE') + ell(200, 188, 30, 2.5, '#6F3A22');
        break;

      case 'drip-coffee':
        body =
          rect(108, 244, 184, 20, 8, dark) +
          rect(114, 48, 172, 198, 18, main) +
          rect(126, 108, 148, 134, 10, '#1B1C20') +
          rect(118, 42, 164, 58, 14, dark) +
          rect(168, 60, 64, 22, 6, '#0F172A') +
          stroke('M184 71h32', 3, '#38BDF8') +
          path('M148 134h104l10 92q-62 12-124 0z', glass) +
          path('M152 178h96l6 46q-54 10-108 0z', '#3B1D12') +
          stroke('M254 148q36 0 28 48l-22 14', 10, dark) +
          rect(144, 128, 112, 12, 5, steel);
        break;

      case 'moka':
        body =
          stroke('M248 74Q336 36 292 156', 20, dark) +
          path('M108 58H268L240 150H156Z', main) +
          path('M156 150H240L264 252Q200 266 132 252Z', main) +
          rect(148, 144, 100, 15, 3, dark) +
          path('M108 58L196 36L270 58Z', steel) +
          rect(178, 24, 36, 15, 5, dark) +
          ell(184, 190, 6, 6, gold);
        break;

      case 'grinder':
        body =
          rect(126, 238, 148, 26, 10, dark) +
          rect(146, 102, 118, 138, 14, main) +
          path('M140 32H270L244 102H164Z', glass) +
          rect(138, 26, 134, 12, 5, dark) +
          Array.from({ length: 24 }, (_, i) => ell(164 + ((i * 23) % 84), 56 + (i % 4) * 9, 5.5, 3.5, i % 2 ? '#3C2118' : '#734230')).join('') +
          dial(205, 142, 22) +
          rect(164, 186, 82, 52, 6, steel);
        break;

      case 'kettle':
        body =
          stroke('M266 94Q358 58 314 182L276 214', 20, dark) +
          path('M150 128L66 94Q92 146 132 178Z', steel) +
          path('M156 72H248Q302 174 294 238Q288 260 204 260Q118 260 112 238Q108 190 156 72', main) +
          rect(112, 236, 184, 20, 8, dark) +
          rect(118, 255, 172, 10, 5, steel) +
          rect(148, 64, 108, 12, 5, steel) +
          rect(182, 48, 40, 16, 7, dark) +
          dial(202, 168, 28);
        break;

      case 'glass-kettle':
        body =
          stroke('M262 96Q346 68 308 184L270 212', 18, dark) +
          path('M148 112L78 88Q98 134 134 162Z', glass) +
          path('M142 74H258L274 232H126Z', glass) +
          path('M132 150H268L274 232H126Z', 'rgba(56,189,248,0.22)') +
          rect(122, 228, 156, 26, 8, steel) +
          rect(116, 250, 168, 14, 6, dark) +
          rect(138, 62, 124, 16, 6, main) +
          stroke('M156 122h28M156 150h20M156 178h28', 2.5, 'rgba(30,41,59,0.45)');
        break;

      case 'blender':
        body =
          rect(134, 198, 132, 66, 14, main) +
          rect(142, 254, 116, 10, 5, dark) +
          dial(200, 230, 18) +
          path('M144 58H256L242 198H158Z', glass) +
          path('M152 104H248L242 198H158Z', 'rgba(249,115,22,0.28)') +
          stroke('M254 84Q312 88 294 166L246 178', 13, dark) +
          rect(136, 44, 128, 18, 7, dark) +
          rect(176, 32, 48, 14, 6, steel) +
          stroke('M176 184l48-16M176 168l48 16', 4, steel);
        break;

      case 'hand-mixer':
        body =
          path('M102 82H286Q308 82 308 106V148Q308 168 286 168H120Q98 168 98 144V104Q98 82 102 82Z', main) +
          stroke('M138 82Q195 32 276 82', 16, dark) +
          rect(116, 110, 54, 14, 6, steel) +
          rect(188, 168, 10, 48, 4, steel) + rect(226, 168, 10, 48, 4, steel) +
          ell(193, 232, 20, 28, 'none') + stroke('M193 206c-22 6-22 48 0 52c22-4 22-46 0-52', 4, steel) +
          stroke('M231 206c-22 6-22 48 0 52c22-4 22-46 0-52', 4, steel);
        break;

      case 'airfryer':
        body =
          rect(116, 36, 168, 224, 34, main) +
          rect(126, 146, 148, 104, 18, dark) +
          rect(134, 48, 132, 56, 14, '#111827') +
          stroke('M162 76h28M204 76h34', 4, '#38BDF8') +
          rect(180, 174, 40, 62, 12, steel) +
          rect(188, 184, 24, 42, 8, dark) +
          stroke('M146 134h108', 3, 'rgba(255,255,255,0.22)') +
          rect(132, 256, 36, 8, 4, '#111') + rect(232, 256, 36, 8, 4, '#111');
        break;

      case 'stand-mixer':
        body =
          rect(108, 242, 194, 22, 10, main) +
          path('M244 244V122Q244 76 196 76H118Q94 76 94 106V122Q94 142 120 142H210V244Z', main) +
          ell(224, 110, 16, 16, steel) +
          path('M112 166H226Q220 242 169 244Q118 242 112 166Z', steel) +
          stroke('M169 142v54M156 176q13 24 26 0', 4.5, dark) +
          stroke('M114 186q-26 6-14 34', 8, steel);
        break;

      case 'oven':
        body =
          rect(66, 62, 268, 190, 16, main) +
          rect(82, 80, 178, 152, 10, dark) +
          rect(92, 90, 158, 122, 6, '#1E293B') +
          stroke('M102 150h138M102 182h138', 3, '#64748B') +
          rect(104, 98, 134, 8, 4, steel) +
          dial(294, 104, 16) + dial(294, 152, 16) + dial(294, 200, 16) +
          rect(82, 252, 34, 10, 4, dark) + rect(284, 252, 34, 10, 4, dark);
        break;

      case 'induction':
        body =
          path('M58 176L116 98H284L342 176L334 226H66Z', dark) +
          path('M74 172L122 108H278L326 172Z', '#18181B') +
          ell(152, 140, 36, 18, 'none') + stroke('M116 140a36 18 0 1 0 72 0a36 18 0 1 0 -72 0', 2.5, '#F97316') +
          stroke('M216 140a36 18 0 1 0 72 0a36 18 0 1 0 -72 0', 2.5, '#EF4444') +
          rect(144, 188, 112, 22, 6, '#0F172A') +
          stroke('M162 199h24M208 199h24', 3.5, '#38BDF8');
        break;

      case 'processor':
        body =
          rect(118, 188, 164, 72, 16, main) +
          rect(128, 198, 144, 52, 10, dark) +
          dial(172, 224, 15) + dial(228, 224, 15) +
          rect(134, 88, 132, 102, 14, glass) +
          rect(130, 74, 140, 18, 6, steel) +
          rect(178, 36, 44, 42, 8, glass) +
          rect(192, 104, 16, 76, 4, steel) +
          stroke('M152 166l96-14M152 152l96 14', 5, steel);
        break;

      case 'pan':
        body =
          stroke('M224 184L356 112', 15, dark) +
          stroke('M268 160L364 106', 22, main) +
          path('M28 176Q36 248 148 248Q254 246 266 176Z', main) +
          ell(147, 176, 119, 44, steel) +
          ell(147, 176, 112, 39, dark) +
          ell(147, 180, 88, 30, '#27272A') +
          ell(147, 180, 14, 5, '#DC2626');
        break;

      case 'knife-set':
        body =
          path('M112 254L154 96H258L228 254Z', clay) +
          path('M228 254L258 96L284 114L254 254Z', '#5C2716') +
          [0, 1, 2, 3, 4].map(i =>
            rect(152 + i * 20, 44 + i * 8, 11, 56 - i * 4, 4, dark) +
            rect(154 + i * 20, 48 + i * 8, 7, 6, 2, steel)
          ).join('');
        break;

      case 'utensils':
        body =
          rect(142, 142, 116, 118, 16, main) +
          rect(138, 136, 124, 14, 6, steel) +
          stroke('M168 136V58', 8, clay) + ell(168, 52, 16, 22, dark) +
          stroke('M200 136V44', 8, clay) + rect(184, 34, 32, 36, 6, dark) +
          stroke('M232 136V64', 8, clay) + ell(232, 54, 18, 14, steel);
        break;

      case 'vacuum':
        body =
          ell(200, 172, 128, 76, dark) +
          ell(200, 162, 122, 68, main) +
          ell(200, 160, 88, 48, dark) +
          ell(200, 146, 30, 18, steel) +
          ell(200, 144, 14, 8, '#38BDF8') +
          stroke('M110 218l-24 14M290 218l24 14', 5, steel);
        break;

      case 'iron':
        body =
          path('M64 224H324L334 242H54Z', steel) +
          path('M66 224Q104 128 214 128H318Q336 168 324 224Z', main) +
          stroke('M138 150Q192 94 294 114L312 146', 18, dark) +
          path('M178 148h88l10 38h-98z', glass) +
          dial(236, 174, 14);
        break;

      case 'tagine':
        body =
          path('M42 212Q52 260 118 268H282Q348 260 358 212', clay) +
          rect(38, 204, 324, 17, 8, main) +
          path('M58 205Q60 188 86 170Q148 126 176 64H224Q252 126 314 170Q340 188 342 205Z', finishKey === 'clay' ? clay : main) +
          rect(168, 44, 64, 23, 10, gold) +
          ell(200, 44, 28, 6, '#9A4628') +
          stroke('M80 182H320M68 194H332M98 168H302M156 102H244', 3, '#FFE3B0') +
          stroke('M106 172' + 'l9 9 9-9'.repeat(10), 2, '#FFF0CA') +
          stroke('M98 234H302', 2.5, '#F2D5AC');
        break;

      case 'couscoussier':
        body =
          stroke('M114 188h-34q-16 28 34 28M286 188h34q16 28-34 28', 11, dark) +
          stroke('M124 116h-28q-12 22 28 22M276 116h28q12 22-28 22', 9, dark) +
          path('M112 162H288Q302 254 200 262Q98 254 112 162Z', main) +
          rect(118, 92, 164, 74, 12, main) +
          rect(112, 158, 176, 12, 5, steel) +
          path('M118 92Q200 42 282 92Z', steel) +
          ell(200, 58, 18, 10, gold) +
          stroke('M146 116h108M146 134h108', 2.5, 'rgba(255,255,255,0.45)');
        break;

      case 'pressure-cooker':
        body =
          rect(98, 108, 204, 148, 22, main) +
          rect(92, 98, 216, 16, 7, steel) +
          stroke('M98 128H46Q36 128 36 142Q36 154 52 154H98', 14, dark) +
          stroke('M302 128H354Q364 128 364 142Q364 154 348 154H302', 14, dark) +
          rect(178, 66, 44, 34, 8, dark) +
          ell(200, 62, 12, 7, '#DC2626') +
          rect(136, 144, 10, 88, 5, 'rgba(255,255,255,0.28)');
        break;

      case 'berrad':
        body =
          ell(200, 246, 148, 22, gold) +
          ell(200, 242, 134, 16, '#FFF7DB') +
          stroke('M246 112Q312 108 296 184L248 202', 11, main) +
          path('M152 184Q92 174 84 104Q104 122 146 156Z', main) +
          path('M148 112H252Q272 204 200 232Q128 204 148 112Z', main) +
          path('M156 112Q200 58 244 112Z', main) +
          ell(200, 68, 10, 12, gold) +
          rect(164, 224, 72, 14, 4, gold) +
          // Two Moroccan tea glasses beside the berrad
          rect(86, 198, 30, 42, 4, glass) + rect(86, 214, 30, 26, 2, 'rgba(217,119,6,0.45)') + stroke('M86 210h30M86 226h30', 2, gold) +
          rect(284, 198, 30, 42, 4, glass) + rect(284, 214, 30, 26, 2, 'rgba(217,119,6,0.45)') + stroke('M284 210h30M284 226h30', 2, gold);
        break;

      case 'tableware':
        body =
          ell(182, 178, 106, 86, cream) +
          ell(182, 178, 92, 74, 'none') + stroke('M90 178a92 74 0 1 0 184 0a92 74 0 1 0 -184 0', 3, main) +
          ell(182, 178, 62, 48, '#FFFFFF') +
          ell(268, 206, 58, 34, main) +
          ell(268, 198, 52, 26, cream) +
          stroke('M240 202a28 12 0 0 0 56 0', 2.5, gold);
        break;

      case 'wood-board':
        body =
          path('M68 104H268Q294 104 294 130V214Q294 240 268 240H68Q46 240 46 218V126Q46 104 68 104Z', clay) +
          rect(290, 152, 66, 36, 16, clay) +
          ell(336, 170, 9, 9, '#FFF') +
          stroke('M72 134H266M72 168H266M72 204H266', 2, 'rgba(255,230,190,0.28)') +
          // Mortar & pestle
          path('M152 124H228L216 198H164Z', main) +
          stroke('M196 124L228 66', 14, clay);
        break;

      case 'platter':
        body =
          ell(200, 184, 154, 72, main) +
          ell(200, 180, 134, 58, gold) +
          ell(200, 180, 114, 46, main) +
          stroke('M98 180a102 40 0 1 0 204 0a102 40 0 1 0 -204 0', 2.5, '#FEF3C7') +
          stroke('M136 180a64 24 0 1 0 128 0a64 24 0 1 0 -128 0', 2, '#FEF3C7');
        break;

      case 'casserole':
      case 'stock':
      default: {
        const y = kind === 'casserole' ? 128 : 94;
        body =
          stroke(`M88 ${y + 34}h-48q-16 32 46 32M312 ${y + 34}h48q16 32-46 32`, 13, dark) +
          rect(76, y, 248, 256 - y, 30, main) +
          rect(70, y, 260, 14, 6, steel) +
          path(`M76 ${y}q44-58 248 0Z`, main) +
          rect(188, y - 42, 24, 14, 4, dark) +
          rect(170, y - 54, 60, 16, 8, gold) +
          rect(114, y + 24, 9, 182 - y + 28, 4, 'rgba(255,255,255,0.22)');
      }
    }

    const transform = view === 'detail'
      ? 'translate(-70,-42) scale(1.36)'
      : view === 'angle'
        ? 'translate(22,8) scale(0.92) skewX(-4)'
        : '';

    const defs =
      grad(p + 'main', mainStops) +
      grad(p + 'steel', FINISH_PALETTES.steel) +
      grad(p + 'dark', FINISH_PALETTES.charcoal) +
      grad(p + 'clay', FINISH_PALETTES.clay) +
      grad(p + 'cream', FINISH_PALETTES.cream) +
      grad(p + 'gold', FINISH_PALETTES.gold) +
      `<linearGradient id="${p}glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E2E8F0" stop-opacity="0.72"/><stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.45"/><stop offset="100%" stop-color="#94A3B8" stop-opacity="0.62"/></linearGradient>` +
      `<radialGradient id="${p}sh"><stop offset="0%" stop-color="#000" stop-opacity="0.24"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></radialGradient>`;

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="img" aria-hidden="true">` +
      `<defs>${defs}</defs>` +
      (bg !== 'transparent' ? `<rect width="400" height="300" fill="${bg}"/>` : '') +
      `<g transform="${transform}">${ell(200, 266, 152, 18, `url(#${p}sh)`)}${body}</g>` +
      `</svg>`;
  }

  return { renderSvg };
})();
