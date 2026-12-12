// Enhanced interactive 3D triangulated sphere with tilted orbital rings, particle depth, and low-power fallback.
(() => {
  const canvas = document.getElementById('orbit-canvas');
  const artWrap = document.querySelector('.art');
  const stopBtn = document.getElementById('motion');
  if (!canvas || !stopBtn) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lowPower = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) ||
                   (navigator.deviceMemory && navigator.deviceMemory <= 2);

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

  let time = 1.2, prev = 0, frame = 0, visible = true;
  let paused = reducedMotion;
  let targetX = 0, targetY = 0, px = 0, py = 0;

  const { sin, cos, PI, hypot } = Math;
  const tau = PI * 2;

  // Deterministic starfield with depth layer
  let seed = 319;
  const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const stars = Array.from({ length: 420 }, () => [
    rand() * 980 - 490,
    rand() * 980 - 490,
    0.55 + rand() * 1.45,
    rand() * tau,
    0.5 + rand() * 1.6 // depth factor for parallax
  ]);

  const rings = [
    [-0.46, 0.36, 396, 0.24],
    [-0.62, 0.30, 362, -0.16],
    [0.36, 0.56, 356, 0.19],
    [1.06, 0.52, 326, -0.21],
    [-0.36, 0.41, 428, 0.14]
  ];

  // Triangulated geodesic-like sphere mesh
  const LAT = 22, LON = 44;
  const mesh = [];
  for (let j = 0; j <= LAT; j++) {
    const a = (PI * j) / LAT;
    mesh.push(Array.from({ length: LON }, (_, i) => {
      const b = ((i + 0.5 * (j % 2)) * tau) / LON;
      return [sin(a) * cos(b), cos(a), sin(a) * sin(b)];
    }));
  }

  function orb(x, y, r, fill) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, tau);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function glow(x, y, r, rgb, strength = 0.65) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${rgb},${strength})`);
    g.addColorStop(0.28, `rgba(${rgb},${strength * 0.36})`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    orb(x, y, r, g);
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
    const a = angle + sin(time * 0.22 + idx) * 0.055 + py * 0.09;
    const pos = t => [
      radius * (cos(t) * cos(a) - sin(t) * squash * sin(a)),
      radius * (cos(t) * sin(a) + sin(t) * squash * cos(a))
    ];
    const pts = [];
    const steps = 96;
    const start = front ? 0 : PI;
    for (let j = 0; j <= steps; j++) pts.push(pos(start + (PI * j) / steps));

    const stroke = light
      ? (front ? 'rgba(109,40,217,0.42)' : 'rgba(109,40,217,0.18)')
      : (front ? 'rgba(196,181,253,0.46)' : 'rgba(139,92,246,0.24)');
    line(pts, stroke, idx === 0 ? 1.65 : 1);

    for (let k = 0; k < 3; k++) {
      const t = time * speed + idx * 3.1 + (k * tau) / 3;
      if ((sin(t) > 0) !== front) continue;
      const [x, y] = pos(t);
      const size = 2.1 + ((idx * 2 + k * 3) % 5) * 0.85;
      glow(x, y, size * 5.2, light ? '124,58,237' : '139,92,246', light ? 0.42 : 0.68);
      orb(x, y, size, light ? '#6D28D9' : '#EDE9FE');
    }
  }

  function paint() {
    const light = document.documentElement.classList.contains('light');
    const w = canvas.width;
    if (!w) return;

    // Smooth pointer parallax easing
    px += (targetX - px) * 0.08;
    py += (targetY - py) * 0.08;

    ctx.setTransform(w / 1000, 0, 0, w / 1000, w / 2, w / 2);
    ctx.clearRect(-500, -500, 1000, 1000);

    // Depth-layered particle field
    for (let i = 0; i < stars.length; i++) {
      const [x, y, r, phase, depth] = stars[i];
      const distFade = Math.max(0, Math.min(1, (485 - hypot(x, y)) / 130));
      const twinkle = 0.42 + 0.42 * sin(phase + time * 0.85);
      ctx.globalAlpha = distFade * twinkle * (light ? 0.55 : 0.9);
      orb(x + px * 26 * depth, y + py * 26 * depth, r, light ? '#6D28D9' : '#C4B5FD');
    }
    ctx.globalAlpha = 1;

    // Subtle radial anchor rays to nodes
    const rayColor = light ? 'rgba(109,40,217,0.18)' : 'rgba(167,139,250,0.24)';
    line([[0, 0], [-320, -275]], rayColor, 1);
    line([[0, 0], [335, -140]], rayColor, 1);
    line([[0, 0], [165, 315]], rayColor, 1);

    // Back halves of orbital rings
    rings.forEach((r, i) => drawRing(r, i, false, light));

    // Ambient rim glows behind sphere
    glow(-98, -104, 240, '139,92,246', light ? 0.25 : 0.58);
    glow(108, 118, 210, '109,40,217', light ? 0.2 : 0.5);

    // Core sphere body with specular rim
    const sphereGrad = ctx.createRadialGradient(-65, -70, 18, 0, 0, 226);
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
    orb(0, 0, 226, sphereGrad);

    // Project 3D mesh vertices
    const rotX = 0.32 + py * 0.22;
    const rotY = time * 0.14 + px * 0.28;
    const ca = cos(rotX), sa = sin(rotX), cb = cos(rotY), sb = sin(rotY);

    const vs = mesh.map(row => row.map(([x, y, z]) => {
      const u = x * cb - z * sb;
      const v = z * cb + x * sb;
      const h = v * ca - y * sa;
      const q = v * sa + y * ca;
      return [226 * (u * 0.903 - q * 0.43), 226 * (u * 0.43 + q * 0.903), h];
    }));

    // Draw front wireframe & illuminated vertices
    for (let j = 0; j < vs.length; j++) {
      for (let i = 0; i < LON; i++) {
        const p = vs[j][i];
        if (p[2] < 0) continue;
        const lit = Math.max(0, 1 - p[2]);
        const alpha = (0.16 + 0.68 * lit).toFixed(3);
        const next = [vs[j][(i + 1) % LON]];
        if (j < LAT) next.push(vs[j + 1][i], vs[j + 1][(i + (j % 2 ? 1 : LON - 1)) % LON]);
        for (let n of next) {
          if (n[2] > -0.05) {
            line([p, n], `rgba(196,181,253,${alpha})`, 1.05);
          }
        }
        if (j > 0 && j < LAT) {
          orb(p[0], p[1], 1.15 + lit * 1.15, `rgba(221,214,254,${Math.min(1, 0.35 + lit * 0.65)})`);
        }
      }
    }

    // Specular accent flares
    glow(-122, -168, 92, '196,181,253', 0.45);
    glow(140, 162, 58, '139,92,246', 0.48);

    // Front halves of orbital rings
    rings.forEach((r, i) => drawRing(r, i, true, light));
  }

  function loop(now) {
    if (paused || !visible) return;
    if (now - prev >= 28) {
      time += Math.min(0.05, (now - prev) / 1000);
      prev = now;
      paint();
    }
    frame = requestAnimationFrame(loop);
  }

  function play() {
    cancelAnimationFrame(frame);
    paint();
    if (!paused && visible) {
      prev = performance.now();
      frame = requestAnimationFrame(loop);
    }
  }

  function updateLabel() {
    const isFr = document.documentElement.lang === 'fr';
    stopBtn.querySelector('small').textContent = paused ? (isFr ? 'Animer' : 'Play') : 'Pause';
    stopBtn.querySelector('span').textContent = paused ? '▶' : 'Ⅱ';
    stopBtn.setAttribute('aria-pressed', String(paused));
  }

  stopBtn.addEventListener('click', () => {
    paused = !paused;
    updateLabel();
    play();
  });

  document.addEventListener('languageupdate', updateLabel);
  document.addEventListener('themeupdate', paint);

  new ResizeObserver(() => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = Math.min(1400, Math.round((canvas.clientWidth || 500) * dpr));
    if (size > 0 && canvas.width !== size) {
      canvas.width = canvas.height = size;
      paint();
    }
  }).observe(canvas);

  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    play();
  }, { threshold: 0.05 }).observe(canvas);

  const homeEl = document.getElementById('home');
  if (homeEl) {
    homeEl.addEventListener('pointermove', e => {
      if (!paused) {
        targetX = e.clientX / window.innerWidth - 0.5;
        targetY = e.clientY / window.innerHeight - 0.5;
      }
    }, { passive: true });
  }

  updateLabel();
  play();
})();
