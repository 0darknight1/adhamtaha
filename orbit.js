// Optimized interactive 3D triangulated sphere with tilted orbital rings,
// cached glow sprites, adaptive mobile/desktop density, visibility/viewport pausing,
// and low-power fallback.
(() => {
  const canvas = document.getElementById('orbit-canvas');
  const artWrap = document.querySelector('.art');
  const stopBtn = document.getElementById('motion');
  if (!canvas || !stopBtn) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 4;
  const lowPower = cores <= 2 || mem <= 2;

  if (lowPower && artWrap) {
    artWrap.classList.add('low-power');
    stopBtn.style.display = 'none';
    return;
  }

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) {
    if (artWrap) artWrap.classList.add('low-power');
    return;
  }

  const isCompact = window.innerWidth < 768;
  let time = 1.2, prev = 0, frame = 0;
  let visible = true;
  let tabVisible = !document.hidden;
  let paused = reducedMotion;
  let targetX = 0, targetY = 0, px = 0, py = 0;

  const { sin, cos, PI, hypot } = Math;
  const tau = PI * 2;

  // Adaptive particle density & mesh detail based on viewport & CPU cores
  const starCount = isCompact ? 75 : cores >= 8 ? 240 : cores >= 4 ? 180 : 110;
  const LAT = isCompact ? 10 : cores >= 6 ? 18 : 14;
  const LON = isCompact ? 20 : cores >= 6 ? 34 : 28;
  const RING_STEPS = isCompact ? 40 : 68;
  const FRAME_MS = isCompact ? 55 : 34;

  // Deterministic starfield contained within the sphere's circular radius
  let seed = 319;
  const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const stars = Array.from({ length: starCount }, () => {
    const a = rand() * tau;
    const rad = 110 + Math.sqrt(rand()) * 355;
    return [
      cos(a) * rad,
      sin(a) * rad,
      0.6 + rand() * 1.35,
      rand() * tau,
      0.45 + rand() * 1.3
    ];
  });

  const rings = [
    [-0.46, 0.36, 372, 0.24],
    [-0.62, 0.30, 342, -0.16],
    [0.36, 0.54, 336, 0.19],
    [1.06, 0.50, 310, -0.21],
    [-0.36, 0.40, 398, 0.14]
  ];

  // Triangulated geodesic-like sphere mesh
  const mesh = [];
  for (let j = 0; j <= LAT; j++) {
    const a = (PI * j) / LAT;
    mesh.push(Array.from({ length: LON }, (_, i) => {
      const b = ((i + 0.5 * (j % 2)) * tau) / LON;
      return [sin(a) * cos(b), cos(a), sin(a) * sin(b)];
    }));
  }

  // Pre-rendered offscreen glow sprites (eliminates per-frame radial gradient allocation)
  const glowCache = new Map();
  function getGlowSprite(rgb) {
    if (glowCache.has(rgb)) return glowCache.get(rgb);
    const c = document.createElement('canvas');
    c.width = c.height = 96;
    const gctx = c.getContext('2d');
    const g = gctx.createRadialGradient(48, 48, 0, 48, 48, 48);
    g.addColorStop(0, `rgba(${rgb},1)`);
    g.addColorStop(0.28, `rgba(${rgb},0.36)`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    gctx.fillStyle = g;
    gctx.fillRect(0, 0, 96, 96);
    glowCache.set(rgb, c);
    return c;
  }

  function orb(x, y, r, fill) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, tau);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function glow(x, y, r, rgb, strength = 0.6) {
    const sprite = getGlowSprite(rgb);
    ctx.globalAlpha = strength;
    ctx.drawImage(sprite, x - r, y - r, r * 2, r * 2);
    ctx.globalAlpha = 1;
  }

  function line(pts, color, width = 1) {
    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
      else ctx.lineTo(pts[i][0], pts[i][1]);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function drawRing([angle, squash, radius, speed], idx, front, light) {
    const a = angle + sin(time * 0.22 + idx) * 0.05 + py * 0.08;
    const ca = cos(a), sa = sin(a);
    const pos = t => {
      const ct = cos(t), st = sin(t) * squash;
      return [radius * (ct * ca - st * sa), radius * (ct * sa + st * ca)];
    };
    const pts = [];
    const start = front ? 0 : PI;
    for (let j = 0; j <= RING_STEPS; j++) pts.push(pos(start + (PI * j) / RING_STEPS));

    const stroke = light
      ? (front ? 'rgba(109,40,217,0.40)' : 'rgba(109,40,217,0.16)')
      : (front ? 'rgba(196,181,253,0.44)' : 'rgba(139,92,246,0.22)');
    line(pts, stroke, idx === 0 ? 1.55 : 1);

    for (let k = 0; k < 3; k++) {
      const t = time * speed + idx * 3.1 + (k * tau) / 3;
      if ((sin(t) > 0) !== front) continue;
      const [x, y] = pos(t);
      const size = 2.0 + ((idx * 2 + k * 3) % 5) * 0.8;
      glow(x, y, size * 4.8, light ? '124,58,237' : '139,92,246', light ? 0.38 : 0.64);
      orb(x, y, size, light ? '#6D28D9' : '#EDE9FE');
    }
  }

  function paint() {
    const light = document.documentElement.classList.contains('light');
    const w = canvas.width;
    if (!w) return;

    px += (targetX - px) * 0.08;
    py += (targetY - py) * 0.08;

    ctx.setTransform(w / 1000, 0, 0, w / 1000, w / 2, w / 2);
    ctx.clearRect(-500, -500, 1000, 1000);

    // Depth-layered particle field softly fading before container edge
    ctx.fillStyle = light ? '#6D28D9' : '#C4B5FD';
    for (let i = 0; i < stars.length; i++) {
      const [x, y, r, phase, depth] = stars[i];
      const distFade = Math.max(0, Math.min(1, (470 - hypot(x, y)) / 120));
      const twinkle = 0.44 + 0.40 * sin(phase + time * 0.85);
      ctx.globalAlpha = distFade * twinkle * (light ? 0.5 : 0.86);
      ctx.beginPath();
      ctx.arc(x + px * 20 * depth, y + py * 20 * depth, r, 0, tau);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Subtle radial anchor rays pointing toward outer pill nodes
    const rayColor = light ? 'rgba(109,40,217,0.18)' : 'rgba(167,139,250,0.22)';
    line([[0, 0], [-300, -320]], rayColor, 1);
    line([[0, 0], [330, -210]], rayColor, 1);
    line([[0, 0], [260, 320]], rayColor, 1);

    // Back halves of orbital rings
    rings.forEach((r, i) => drawRing(r, i, false, light));

    // Ambient rim glows behind sphere
    glow(-92, -98, 224, '139,92,246', light ? 0.24 : 0.54);
    glow(102, 112, 198, '109,40,217', light ? 0.18 : 0.46);

    // Core sphere body with specular rim
    const R = 214;
    const sphereGrad = ctx.createRadialGradient(-60, -64, 16, 0, 0, R);
    if (light) {
      sphereGrad.addColorStop(0, '#2e1b63');
      sphereGrad.addColorStop(0.55, '#190f3b');
      sphereGrad.addColorStop(0.9, '#5b21b6');
      sphereGrad.addColorStop(1, '#c4b5fd');
    } else {
      sphereGrad.addColorStop(0, '#160d34');
      sphereGrad.addColorStop(0.55, '#0b071c');
      sphereGrad.addColorStop(0.91, '#4c1d95');
      sphereGrad.addColorStop(0.985, '#a78bfa');
      sphereGrad.addColorStop(1, '#f5f3ff');
    }
    orb(0, 0, R, sphereGrad);

    // Project 3D mesh vertices
    const rotX = 0.32 + py * 0.2;
    const rotY = time * 0.14 + px * 0.24;
    const ca = cos(rotX), sa = sin(rotX), cb = cos(rotY), sb = sin(rotY);

    const vs = mesh.map(row => row.map(([x, y, z]) => {
      const u = x * cb - z * sb;
      const v = z * cb + x * sb;
      const h = v * ca - y * sa;
      const q = v * sa + y * ca;
      return [R * (u * 0.903 - q * 0.43), R * (u * 0.43 + q * 0.903), h];
    }));

    // Draw front wireframe & illuminated vertices
    for (let j = 0; j < vs.length; j++) {
      for (let i = 0; i < LON; i++) {
        const p = vs[j][i];
        if (p[2] < 0) continue;
        const lit = Math.max(0, 1 - p[2]);
        const alpha = (0.16 + 0.66 * lit).toFixed(2);
        const next = [vs[j][(i + 1) % LON]];
        if (j < LAT) next.push(vs[j + 1][i], vs[j + 1][(i + (j % 2 ? 1 : LON - 1)) % LON]);
        ctx.beginPath();
        for (const n of next) {
          if (n[2] > -0.05) {
            ctx.moveTo(p[0], p[1]);
            ctx.lineTo(n[0], n[1]);
          }
        }
        ctx.strokeStyle = `rgba(196,181,253,${alpha})`;
        ctx.lineWidth = 1.0;
        ctx.stroke();

        if (j > 0 && j < LAT) {
          orb(p[0], p[1], 1.1 + lit * 1.1, `rgba(221,214,254,${Math.min(1, 0.35 + lit * 0.65)})`);
        }
      }
    }

    // Specular accent flares
    glow(-116, -158, 86, '196,181,253', 0.42);
    glow(132, 152, 54, '139,92,246', 0.45);

    // Front halves of orbital rings
    rings.forEach((r, i) => drawRing(r, i, true, light));
  }

  function shouldRun() {
    return !paused && visible && tabVisible;
  }

  function loop(now) {
    if (!shouldRun()) {
      frame = 0;
      return;
    }
    if (now - prev >= FRAME_MS) {
      time += Math.min(0.05, (now - prev) / 1000);
      prev = now;
      paint();
    }
    frame = requestAnimationFrame(loop);
  }

  function syncPlayback(forcePaint = false) {
    cancelAnimationFrame(frame);
    frame = 0;
    if (forcePaint || shouldRun()) paint();
    if (shouldRun()) {
      prev = performance.now();
      frame = requestAnimationFrame(loop);
    }
  }

  function updateLabel() {
    const isFr = document.documentElement.lang === 'fr';
    const lbl = stopBtn.querySelector('small');
    const sym = stopBtn.querySelector('span');
    if (lbl) lbl.textContent = paused ? (isFr ? 'Animer' : 'Play') : 'Pause';
    if (sym) sym.textContent = paused ? '▶' : 'Ⅱ';
    stopBtn.setAttribute('aria-pressed', String(paused));
    stopBtn.setAttribute(
      'aria-label',
      paused
        ? (isFr ? 'Reprendre l’animation 3D' : 'Resume 3D animation')
        : (isFr ? 'Mettre en pause l’animation 3D' : 'Pause 3D animation')
    );
  }

  stopBtn.addEventListener('click', () => {
    paused = !paused;
    updateLabel();
    syncPlayback(true);
  });

  document.addEventListener('visibilitychange', () => {
    tabVisible = !document.hidden;
    syncPlayback(false);
  });

  document.addEventListener('languageupdate', updateLabel);
  document.addEventListener('themeupdate', () => paint());

  let booted = false;
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, isCompact ? 1.2 : 1.5);
    const size = Math.min(isCompact ? 480 : 920, Math.round((canvas.clientWidth || 440) * dpr));
    if (size > 0 && canvas.width !== size) {
      canvas.width = canvas.height = size;
      if (booted) paint();
    }
  };
  new ResizeObserver(resize).observe(canvas);

  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (booted) syncPlayback(false);
  }, { threshold: 0.02 }).observe(canvas);

  const homeEl = document.getElementById('home');
  if (homeEl) {
    homeEl.addEventListener('pointermove', e => {
      if (shouldRun()) {
        targetX = e.clientX / window.innerWidth - 0.5;
        targetY = e.clientY / window.innerHeight - 0.5;
      }
    }, { passive: true });
  }

  updateLabel();
  // Defer initial heavy canvas setup briefly so hero text/CTA paint immediately
  const boot = () => {
    booted = true;
    resize();
    syncPlayback(true);
  };
  if ('requestIdleCallback' in window) requestIdleCallback(boot, { timeout: 260 });
  else setTimeout(boot, 120);
})();
