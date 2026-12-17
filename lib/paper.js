// Papel picado: a tissue sheet folded three times. Cuts live in one 45 degree wedge and repeat eight times.
const heart = (x, y, s, r = 0) => { const p = []; for (let i = 0; i < 30; i++) { const t = i / 30 * Math.PI * 2; const a = 16 * Math.sin(t) ** 3 / 17, b = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 17; p.push([x + s * (a * Math.cos(r) - b * Math.sin(r)), y + s * (a * Math.sin(r) + b * Math.cos(r))]); } return p; };
const ray = (a, r1, r2, w) => { const c = Math.cos(a), s = Math.sin(a); return [[r1 * c, r1 * s], [(r1 + (r2 - r1) * .75) * c - w * s, (r1 + (r2 - r1) * .75) * s + w * c], [r2 * c, r2 * s], [(r1 + (r2 - r1) * .75) * c + w * s, (r1 + (r2 - r1) * .75) * s - w * c]]; };
const dia = (x, y, s, r = 0) => [[0, -1], [.62, 0], [0, 1], [-.62, 0]].map(([a, b]) => [x + s * (a * Math.cos(r) - b * Math.sin(r)), y + s * (a * Math.sin(r) + b * Math.cos(r))]);
const D = Math.PI / 180;
const edge = (n) => Array.from({ length: n }, (_, i) => [[(1.02), (i + .12) / n], [(.93), (i + .5) / n], [(1.02), (i + .88) / n]]);
export const PATTERNS = [
  [ray(0, .1, .44, .035), ray(22.5 * D, .16, .5, .04), ray(45 * D, .1, .42, .035), heart(.66, 0, .13, -Math.PI / 2), heart(.64, .34, .085, 22 * D - Math.PI / 2 + Math.PI), dia(.8, .58, .1, .7), dia(.82, .17, .07), heart(.79, .79, .1, Math.PI * .75), ...edge(5)],
  [dia(.24, 0, .12, Math.PI / 2), dia(.3, .3, .1, -45 * D), ray(22 * D, .3, .62, .05), [[.6, .06], [.8, .06], [.8, .2], [.6, .17]], [[.62, .27], [.8, .3], [.8, .46], [.64, .4]], dia(.62, .62, .12, 45 * D), [[.72, .56], [.84, .56], [.84, .7], [.76, .68]], ...edge(8)],
  [heart(.28, .0, .12, Math.PI / 2), ray(30 * D, .14, .46, .045), dia(.5, .16, .1, .3), dia(.47, .47, .09, 45 * D), heart(.74, .2, .12, -Math.PI / 2), heart(.74, .5, .1, -Math.PI / 2 + .4), dia(.84, .78, .09, .8), ...edge(6)],
  [ray(0, .08, .34, .04), ray(15 * D, .14, .5, .03), ray(30 * D, .14, .5, .03), ray(45 * D, .08, .34, .04), dia(.62, 0, .12, Math.PI / 2), dia(.62, .28, .1, 1.2), dia(.6, .56, .1, .8), ray(6 * D, .72, .92, .03), ray(24 * D, .78, .99, .03), ray(38 * D, .9, 1.16, .035), ...edge(7)]];
const SPOTS = [[.42, .2], [.7, .24], [.28, .1], [.8, .5], [.58, .42], [.86, .16], [.5, .06], [.72, .62], [.36, .3], [.9, .78]];
export function paper(canvas, { onState, reduced }) {
  const c = canvas.getContext('2d'); let S = 0, dpr = 1, sheet = document.createElement('canvas'), colour = '#B97576', cuts = PATTERNS[0], open = 1, from = 1, to = 1, t0 = 0, raf = 0, path = null, scraps = [], swing = 0, sw0 = 0, spot = 0, alive = true, lift = 0, liftTo = 0, own = false;
  const h = () => S * .455;
  const trace = (g, p, k) => { g.beginPath(); p.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x * k, y * k)); g.closePath(); };
  const build = () => {
    const n = Math.round(h() * 2 * 1.0); sheet.width = sheet.height = n; const g = sheet.getContext('2d'), k = n / 2;
    g.fillStyle = colour; g.fillRect(0, 0, n, n); g.globalAlpha = .07;
    for (let i = 0; i < 130; i++) { g.strokeStyle = i % 2 ? '#fff' : '#2B0D12'; g.lineWidth = dpr * (1 + (i % 3)); const y = (i * 97 % 130) / 130 * n; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(n * .3, y + (i % 7 - 3) * 9, n * .7, y - (i % 5 - 2) * 9, n, y + (i % 4) * 5); g.stroke(); }
    g.globalAlpha = .1; g.fillStyle = '#2B0D12'; g.fillRect(k - dpr, 0, dpr * 2, n); g.fillRect(0, k - dpr, n, dpr * 2);
    g.globalAlpha = 1; g.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 8; i++) { g.save(); g.translate(k, k); g.rotate(Math.floor(i / 2) * Math.PI / 2); if (i % 2) g.transform(0, 1, 1, 0, 0, 0); for (const p of cuts) { trace(g, p, k); g.fill(); } g.restore(); }
    g.globalCompositeOperation = 'source-over';
  };
  const region = (pts, m, shade) => { const H = h(); c.save(); if (m) c.transform(...m); c.beginPath(); pts.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x * H, y * H)); c.closePath(); c.clip(); c.drawImage(sheet, -H, -H, H * 2, H * 2); if (shade > .01) { c.globalCompositeOperation = 'source-atop'; } c.restore(); };
  const view = () => { const f = 1 - Math.min(1, open); const e = f * f * (3 - 2 * f); return { z: 1 + e * .72, x: -.5 * h() * e, y: -.5 * h() * e }; };
  const draw = (now) => {
    raf = 0; if (!alive) return; let more = false;
    if (open !== to) { const k = Math.min(1, (now - t0) / (reduced ? 1 : 1700)); open = from + (to - from) * k; if (k < 1) more = true; else { open = to; if (to === 1) { sw0 = now; } onState(open === 1 ? 'open' : 'folded'); } }
    const sk = (now - sw0) / 1600; swing = sw0 && sk < 1 && !reduced ? Math.sin(sk * 14) * .022 * (1 - sk) ** 2 : 0; if (sw0 && sk < 1) more = true;
    if (Math.abs(lift - liftTo) > .002) { lift += (liftTo - lift) * .12; more = true; } else lift = liftTo;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, S, S); const v = view();
    c.translate(S / 2, S / 2 - h() + (-lift * S * .98)); c.rotate(swing); c.translate(0, h()); c.scale(v.z, v.z); c.translate(v.x, v.y);
    const e = (a, b) => { const k = Math.max(0, Math.min(1, (open - a) / (b - a))); return k * k * (3 - 2 * k); };
    const a = Math.cos(Math.PI * (1 - e(0, .36))), b = Math.cos(Math.PI * (1 - e(.3, .68))), d = Math.cos(Math.PI * (1 - e(.62, 1)));
    c.shadowColor = 'rgba(43,13,18,.0)';
    const full = open === 1;
    if (full) c.drawImage(sheet, -h(), -h(), h() * 2, h() * 2);
    else {
      const wedge = [[0, 0], [1, 0], [1, 1]], wedge2 = [[0, 0], [1, 1], [0, 1]], q = [[0, 0], [1, 0], [1, 1], [0, 1]];
      const quarter = () => { region(wedge); /* flap turns about the diagonal */ const m = (1 + a) / 2, n = (1 - a) / 2; region(wedge2, [m, n, n, m, 0, 0]); };
      const ql = [[-1, 0], [0, 0], [0, 1], [-1, 1]], top = [[-1, -1], [1, -1], [1, 0], [-1, 0]];
      if (open < .3) quarter(); else { region(wedge); region(wedge2, [(1 + a) / 2, (1 - a) / 2, (1 - a) / 2, (1 + a) / 2, 0, 0]); region(ql, [b, 0, 0, 1, 0, 0]); if (open > .62) region(top, [1, 0, 0, d, 0, 0]); }
      const sd = Math.max(Math.sin(Math.PI * e(0, .36)), Math.sin(Math.PI * e(.3, .68)), Math.sin(Math.PI * e(.62, 1))); c.globalCompositeOperation = 'source-atop'; c.fillStyle = `rgba(43,13,18,${.2 * sd})`; c.fillRect(-S, -S, S * 2, S * 2); c.globalCompositeOperation = 'source-over';
      if (open === 0) { c.globalAlpha = .9; c.strokeStyle = 'rgba(248,241,240,.75)'; c.lineWidth = 1.6 * dpr / v.z; c.setLineDash([7 * dpr, 6 * dpr]); c.beginPath(); c.moveTo(h() * .97, h() * .97); c.lineTo(0, 0); c.lineTo(h(), 0); c.stroke(); c.setLineDash([]); c.globalAlpha = 1; void q; }
    }
    if (path) { c.strokeStyle = '#FFCF5C'; c.lineWidth = 3 * dpr / v.z; c.lineJoin = 'round'; c.beginPath(); path.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x * h(), y * h())); c.stroke(); }
    for (const s of scraps) { const k = (now - s.t) / 1300; if (k > 1) continue; more = true; c.save(); c.globalAlpha = 1 - k * k; c.translate(s.cx * h() + Math.sin(k * 9 + s.r) * 14 * dpr, s.cy * h() + k * k * S * .5); c.rotate(k * 3 * s.r); c.scale(1, Math.cos(k * 8)); c.translate(-s.cx * h(), -s.cy * h()); trace(c, s.p, h()); c.fillStyle = colour; c.fill(); c.restore(); }
    scraps = scraps.filter((s) => now - s.t < 1300);
    if (more) wake();
  };
  const wake = () => { if (!raf && alive) raf = requestAnimationFrame(draw); };
  const size = () => { const r = canvas.getBoundingClientRect(); if (!r.width) return; dpr = Math.min(devicePixelRatio || 1, innerWidth < 900 ? 1.5 : 1.75); S = canvas.width = canvas.height = Math.round(canvas.offsetWidth * dpr); build(); wake(); };
  const go = (v) => { if (to === v && open === v) return; from = open; to = v; t0 = performance.now(); liftTo = 0; onState('moving'); wake(); };
  const inWedge = (p) => p.some(([x, y]) => x >= -.02 && x <= 1.02 && y >= -.02 && y <= x + .03);
  const cut = (p) => { if (!inWedge(p) || cuts.length >= 40) return; cuts = [...cuts, p]; scraps.push({ p, t: performance.now(), cx: p.reduce((s, q) => s + q[0], 0) / p.length, cy: p.reduce((s, q) => s + q[1], 0) / p.length, r: Math.random() > .5 ? 1 : -1 }); build(); wake(); };
  const pt = (e) => { const r = canvas.getBoundingClientRect(), v = view(); return [(((e.clientX - r.left) / r.width * S - S / 2) / v.z - v.x) / h(), (((e.clientY - r.top) / r.height * S - S / 2) / v.z - v.y) / h()]; };
  const dn = (e) => { if (open !== 0) return; path = [pt(e)]; canvas.setPointerCapture(e.pointerId); wake(); };
  const mv = (e) => { if (!path) return; const p = pt(e), l = path[path.length - 1]; if (Math.hypot(p[0] - l[0], p[1] - l[1]) > .012) { path.push(p); wake(); } };
  const up = () => { if (!path) return; const p = path; path = null; const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]); const w = Math.max(...xs) - Math.min(...xs), k = Math.max(...ys) - Math.min(...ys); if (p.length < 4 || w + k < .06) cut(dia(p[0][0], p[0][1], .07)); else if (Math.min(w, k) < .025) { const [a, b] = [p[0], p[p.length - 1]]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L * .03, ny = (b[0] - a[0]) / L * .03, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; cut([a, [mx + nx, my + ny], b, [mx - nx, my - ny]]); } else cut(p); };
  canvas.addEventListener('pointerdown', dn); canvas.addEventListener('pointermove', mv); canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  const ro = new ResizeObserver(size); ro.observe(canvas); size();
  return {
    sheet(i, col) { colour = col; cuts = PATTERNS[i]; own = false; spot = 0; build(); if (reduced) { open = to = 1; onState('open'); wake(); return; } open = 0; from = 0; to = 0; go(1); },
    fold() { cuts = []; own = true; spot = 0; const c0 = cuts; build(); void c0; go(0); }, open() { go(1); }, fresh() { cuts = []; spot = 0; build(); wake(); },
    stamp(k) { const [x, y] = SPOTS[spot++ % SPOTS.length]; const a = Math.atan2(y, x); cut(k === 'Heart' ? heart(x, y, .09, a - Math.PI / 2) : k === 'Ray' ? ray(a, Math.hypot(x, y) - .14, Math.hypot(x, y) + .14, .035) : dia(x, y, .085, a)); },
    lift(v) { liftTo = v ? 1 : 0; wake(); }, picture: () => (own && cuts.length ? sheet.toDataURL('image/webp', .8) : ''),
    stop() { alive = false; cancelAnimationFrame(raf); ro.disconnect(); canvas.removeEventListener('pointerdown', dn); canvas.removeEventListener('pointermove', mv); canvas.removeEventListener('pointerup', up); canvas.removeEventListener('pointercancel', up); } };
}
