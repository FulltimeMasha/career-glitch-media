// ===== Blub-a-Dub! lesson engine — week 2 additions (appended after lesson.js) =====
// New objects: shape:*, leaf, orange, grapes, rainbow, fam:*, hat, shoe, coat, gift, car, teddy, sea:*, basket, moon, bed.
// Also: starfish 6–10, two-digit numbers, night theme for lessons.
Object.assign(WCOL, {green: '#3CC46A', orange: '#FF8F2B', purple: '#A45CFF'});

// ---- night theme ----
const _bgL = background;
background = function (t) { _bgL(t); if (L.theme == 'night') { x.fillStyle = 'rgba(20,18,64,0.5)'; x.fillRect(0, 0, W, H); const r = rng(5); for (let i = 0; i < 34; i++) { const ph = r() * 6; star(r() * W, 240 + r() * 1150, 5 + r() * 8, `rgba(255,240,170,${0.35 + 0.35 * Math.sin(t * 1.6 + ph)})`, ph); } } };

// ---- numbers 6–10 ----
const _sfN = starfishN;
starfishN = function (n, cx, cy, R, t, hlUpTo, showNums) {
  if (n <= 5) return _sfN(n, cx, cy, R, t, hlUpTo, showNums);
  const rows = {6: [3, 3], 7: [4, 3], 8: [4, 4], 9: [5, 4], 10: [5, 5]}[n]; const r = n <= 8 ? R * 0.3 : R * 0.26; const pos = [];
  rows.forEach((c, ri) => { for (let j = 0; j < c; j++) pos.push([cx + (j - (c - 1) / 2) * r * 2.15, cy + (ri - (rows.length - 1) / 2) * r * 2.3]); });
  pos.forEach((p, k) => { const hl = hlUpTo != null && k <= hlUpTo; const pop = hl && k == hlUpTo ? 1.12 : 1; starfishOne(p[0], p[1], r * pop, t, k, hl); if (showNums && hl) txt(String(k + 1), p[0], p[1] - r * 1.05, r * 0.6, '#FFFFFF', INK, 0.2); });
};
const _digit = digit;
digit = function (n, cx, cy, R, t) { if (n < 10) return _digit(n, cx, cy, R, t); x.fillStyle = '#FF6FA5'; x.beginPath(); x.arc(cx, cy, R * 0.8, 0, TAU); x.fill(); outline(R * 0.05); txt(String(n), cx, cy + R * 0.05, R * 0.82, '#FFFFFF', INK, 0.14); };

// ---- shapes ----
const SHC = {circle: '#FF6FA5', square: '#5DB8F5', triangle: '#FFD21F'};
function shapeObj(k, cx, cy, R, t) { const r = R * 0.62; x.save(); if (k == 'circle') { x.translate(cx, cy); x.rotate(Math.sin(t * 1.4) * 0.25); x.translate(-cx, -cy); }
  shapeDraw(k, cx, cy, r, SHC[k]); x.restore(); face2(cx, cy + (k == 'triangle' ? r * 0.18 : 0), r * (k == 'triangle' ? 0.6 : 0.75), 'happy', t); }

// ---- fruit & colors ----
function leaf(cx, cy, R, t) { x.save(); x.translate(cx, cy); x.rotate(-0.5 + Math.sin(t * 1.5) * 0.06); x.fillStyle = rg(0, 0, R * 0.8, [[0, '#9BF0A8'], [0.6, '#3CC46A'], [1, '#22994A']]); x.beginPath(); x.moveTo(0, -R * 0.85); x.bezierCurveTo(R * 0.75, -R * 0.5, R * 0.65, R * 0.5, 0, R * 0.75); x.bezierCurveTo(-R * 0.65, R * 0.5, -R * 0.75, -R * 0.5, 0, -R * 0.85); x.fill(); outline(R * 0.04);
  x.strokeStyle = '#1E7A3A'; x.lineWidth = R * 0.03; x.beginPath(); x.moveTo(0, -R * 0.7); x.lineTo(0, R * 0.95); x.stroke(); x.restore(); face2(cx + R * 0.05, cy, R * 0.38, 'happy', t); }
function orangeFruit(cx, cy, R, t) { x.fillStyle = rg(cx - R * 0.2, cy - R * 0.2, R * 0.85, [[0, '#FFC27A'], [0.6, '#FF8F2B'], [1, '#E56A00']]); x.beginPath(); x.arc(cx, cy, R * 0.72, 0, TAU); x.fill(); outline(R * 0.04);
  x.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < 9; i++) { const a = i * 2.1, rr2 = R * (0.2 + (i % 3) * 0.15); x.beginPath(); x.arc(cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2, R * 0.025, 0, TAU); x.fill(); }
  x.fillStyle = '#4CC36A'; x.beginPath(); x.ellipse(cx + R * 0.15, cy - R * 0.74, R * 0.2, R * 0.09, -0.4, 0, TAU); x.fill(); outline(R * 0.025); face2(cx, cy + R * 0.05, R * 0.45, 'happy', t); }
function grapes(cx, cy, R, t) { x.save(); x.translate(cx, cy + Math.sin(t * 2) * 4); x.strokeStyle = '#6B4A2A'; x.lineWidth = R * 0.06; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, -R * 0.62); x.quadraticCurveTo(R * 0.05, -R * 0.85, R * 0.2, -R * 0.9); x.stroke();
  x.fillStyle = '#4CC36A'; x.beginPath(); x.ellipse(R * 0.25, -R * 0.7, R * 0.22, R * 0.1, 0.4, 0, TAU); x.fill();
  const rows = [4, 3, 3, 2, 1]; const gr = R * 0.15; rows.forEach((c, ri) => { for (let j = 0; j < c; j++) { const gx = (j - (c - 1) / 2) * gr * 2, gy = -R * 0.45 + ri * gr * 1.75; x.fillStyle = rg(gx - gr * 0.3, gy - gr * 0.3, gr * 1.2, [[0, '#D9B0FF'], [0.6, '#A45CFF'], [1, '#7B35D6']]); x.beginPath(); x.arc(gx, gy, gr, 0, TAU); x.fill(); outline(R * 0.025); } });
  x.restore(); face2(cx, cy - R * 0.1 + Math.sin(t * 2) * 4, R * 0.35, 'happy', t); }
function rainbow(cx, cy, R, t) { const ln = learnedAt(t); const all = L.fix == 'rainbow';
  const bands = [['red', '#FF3B3B'], ['orange', '#FF8F2B'], ['yellow', '#FFD21F'], ['green', '#3CC46A'], ['blue', '#3D7BFF'], ['purple', '#A45CFF']];
  const w = R * 0.13; bands.forEach((b, i) => { const on = !all || !(['green', 'orange', 'purple'].includes(b[0])) || ln.has(b[0]); x.strokeStyle = on ? b[1] : '#B9BEC8'; x.lineWidth = w; x.beginPath(); x.arc(cx, cy + R * 0.35, R * 0.95 - i * w, PI, TAU); x.stroke(); });
  cloudShape(cx - R * 0.82, cy + R * 0.42, R / 230, '#FFFFFF'); cloudShape(cx + R * 0.82, cy + R * 0.42, R / 230, '#FFFFFF'); face2(cx - R * 0.82, cy + R * 0.42, R * 0.22, 'happy', t); face2(cx + R * 0.82, cy + R * 0.42, R * 0.22, 'happy', t); }
function basket(cx, cy, R, t) { const ln = learnedAt(t); const full = L.fix != 'basket' || window._fullBasket;
  const fr = [['apple', -0.42, -0.25], ['banana', 0.0, -0.42], ['orange', 0.42, -0.25], ['grapes', 0.05, -0.1]];
  fr.forEach(f => { if (full || ln.has(f[0])) { x.save(); obj(f[0], cx + f[1] * R, cy + f[2] * R, R * 0.36, t); x.restore(); } });
  x.fillStyle = '#C98C4A'; x.beginPath(); x.moveTo(cx - R * 0.85, cy - R * 0.05); x.lineTo(cx + R * 0.85, cy - R * 0.05); x.lineTo(cx + R * 0.65, cy + R * 0.7); x.lineTo(cx - R * 0.65, cy + R * 0.7); x.closePath(); x.fill(); outline(R * 0.035);
  x.strokeStyle = 'rgba(120,70,20,0.55)'; x.lineWidth = R * 0.03; for (let i = 1; i < 4; i++) { x.beginPath(); x.moveTo(cx - R * (0.85 - i * 0.05), cy - R * 0.05 + i * R * 0.18); x.lineTo(cx + R * (0.85 - i * 0.05), cy - R * 0.05 + i * R * 0.18); x.stroke(); }
  x.fillStyle = '#E0A866'; rr(cx - R * 0.92, cy - R * 0.14, R * 1.84, R * 0.18, R * 0.09); x.fill(); outline(R * 0.03); face2(cx, cy + R * 0.38, R * 0.32, 'happy', t); }

// ---- family (fish) ----
function famFish(k, cx, cy, R, t) { const col = {mom: '#FF8FB2', dad: '#3D7BFF', baby: '#FFD21F'}[k]; const s = {mom: 0.72, dad: 0.85, baby: 0.42}[k];
  fish(cx + R * 0.12, cy, R * s, col, t + (k == 'baby' ? 1 : 0), 1);
  if (k == 'mom') { x.save(); x.translate(cx - R * 0.05, cy - R * 0.52 * s * 1.25); x.fillStyle = '#FF3B7A'; [-1, 1].forEach(d => { x.beginPath(); x.moveTo(0, 0); x.lineTo(d * R * 0.2, -R * 0.12); x.lineTo(d * R * 0.2, R * 0.12); x.closePath(); x.fill(); outline(R * 0.02); }); x.beginPath(); x.arc(0, 0, R * 0.05, 0, TAU); x.fill(); outline(R * 0.02); x.restore(); }
  if (k == 'dad') { x.save(); x.translate(cx - R * 0.25, cy - R * 0.55 * s * 1.0); x.fillStyle = '#4A3B5C'; rr(-R * 0.16, -R * 0.2, R * 0.32, R * 0.2, R * 0.03); x.fill(); rr(-R * 0.26, -R * 0.02, R * 0.52, R * 0.06, R * 0.03); x.fill(); x.fillStyle = '#FF6FA5'; x.fillRect(-R * 0.16, -R * 0.07, R * 0.32, R * 0.05); x.restore(); }
  if (k == 'baby') { x.save(); x.translate(cx - R * 0.02, cy - R * 0.28); x.strokeStyle = INK; x.lineWidth = R * 0.025; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(R * 0.06, -R * 0.12, -R * 0.02, -R * 0.14); x.stroke(); x.restore(); } }
function famAll(cx, cy, R, t) { famFish('dad', cx - R * 0.35, cy - R * 0.25, R * 0.62, t); famFish('mom', cx + R * 0.38, cy - R * 0.2, R * 0.6, t); famFish('baby', cx, cy + R * 0.48, R * 0.62, t);
  x.save(); x.globalAlpha = 0.85; shapeDraw('heart', cx + R * 0.05, cy - R * 0.72, R * 0.12, '#FF4B6B'); x.restore(); }

// ---- clothes ----
function hat(cx, cy, R, t) { x.save(); x.translate(cx, cy + Math.sin(t * 2) * 5); x.fillStyle = '#FF3B6B'; x.beginPath(); x.moveTo(-R * 0.62, R * 0.25); x.bezierCurveTo(-R * 0.62, -R * 0.75, R * 0.62, -R * 0.75, R * 0.62, R * 0.25); x.closePath(); x.fill(); outline(R * 0.04);
  x.fillStyle = '#FFFFFF'; rr(-R * 0.72, R * 0.12, R * 1.44, R * 0.3, R * 0.15); x.fill(); outline(R * 0.035); x.fillStyle = '#FFFFFF'; x.beginPath(); x.arc(0, -R * 0.62, R * 0.16, 0, TAU); x.fill(); outline(R * 0.03);
  x.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = -2; i <= 2; i++) { x.fillRect(i * R * 0.2 - R * 0.03, -R * 0.35, R * 0.06, R * 0.45); } x.restore(); face2(cx, cy - R * 0.08 + Math.sin(t * 2) * 5, R * 0.34, 'happy', t); }
function shoe(cx, cy, R, t) { x.save(); x.translate(cx, cy); x.rotate(Math.sin(t * 2.4) * 0.05); x.fillStyle = '#3D7BFF'; x.beginPath(); x.moveTo(-R * 0.75, R * 0.3); x.lineTo(-R * 0.7, -R * 0.45); x.quadraticCurveTo(-R * 0.4, -R * 0.55, -R * 0.15, -R * 0.42); x.quadraticCurveTo(R * 0.1, -R * 0.05, R * 0.6, -R * 0.02); x.quadraticCurveTo(R * 0.85, R * 0.05, R * 0.8, R * 0.3); x.closePath(); x.fill(); outline(R * 0.04);
  x.fillStyle = '#FFFFFF'; rr(-R * 0.8, R * 0.22, R * 1.65, R * 0.18, R * 0.09); x.fill(); outline(R * 0.03); x.strokeStyle = '#FFFFFF'; x.lineWidth = R * 0.04; x.lineCap = 'round'; [[-0.35, -0.3], [-0.2, -0.18], [-0.05, -0.06]].forEach(p => { x.beginPath(); x.moveTo(p[0] * R - R * 0.1, p[1] * R); x.lineTo(p[0] * R + R * 0.12, p[1] * R + R * 0.05); x.stroke(); }); x.restore(); face2(cx + R * 0.32, cy + R * 0.08, R * 0.25, 'happy', t); }
function coat(cx, cy, R, t) { x.save(); x.translate(cx, cy + Math.sin(t * 1.8) * 4); x.fillStyle = '#FFB020';
  x.beginPath(); x.moveTo(-R * 0.3, -R * 0.7); x.lineTo(-R * 0.75, -R * 0.45); x.lineTo(-R * 0.85, R * 0.35); x.lineTo(-R * 0.6, R * 0.38); x.lineTo(-R * 0.55, R * 0.8); x.lineTo(R * 0.55, R * 0.8); x.lineTo(R * 0.6, R * 0.38); x.lineTo(R * 0.85, R * 0.35); x.lineTo(R * 0.75, -R * 0.45); x.lineTo(R * 0.3, -R * 0.7); x.quadraticCurveTo(0, -R * 0.45, -R * 0.3, -R * 0.7); x.fill(); outline(R * 0.04);
  x.strokeStyle = INK; x.lineWidth = R * 0.025; x.beginPath(); x.moveTo(0, -R * 0.52); x.lineTo(0, R * 0.8); x.stroke(); x.fillStyle = '#7A4A2A'; [-0.2, 0.15, 0.5].forEach(yy => { x.beginPath(); x.arc(R * 0.1, yy * R, R * 0.05, 0, TAU); x.fill(); });
  x.restore(); face2(cx - R * 0.3, cy + Math.sin(t * 1.8) * 4, R * 0.25, 'happy', t); }

// ---- toys ----
function gift(cx, cy, R, t) { const w = Math.sin(t * 7) * 0.04; x.save(); x.translate(cx, cy); x.rotate(w); x.fillStyle = '#FF6FA5'; rr(-R * 0.62, -R * 0.25, R * 1.24, R * 0.95, R * 0.06); x.fill(); outline(R * 0.04);
  x.fillStyle = '#FF4B8B'; rr(-R * 0.7, -R * 0.45, R * 1.4, R * 0.25, R * 0.05); x.fill(); outline(R * 0.04); x.fillStyle = '#FFDB5C'; x.fillRect(-R * 0.1, -R * 0.45, R * 0.2, R * 1.15); x.strokeStyle = INK; x.lineWidth = R * 0.02; x.strokeRect(-R * 0.1, -R * 0.45, R * 0.2, R * 1.15);
  x.fillStyle = '#FFDB5C'; [-1, 1].forEach(d => { x.beginPath(); x.ellipse(d * R * 0.18, -R * 0.58, R * 0.2, R * 0.12, d * 0.5, 0, TAU); x.fill(); outline(R * 0.025); }); x.restore(); face2(cx, cy + R * 0.25, R * 0.36, 'happy', t); }
function car(cx, cy, R, t) { const b = Math.abs(Math.sin(t * 6)) * R * 0.02; x.save(); x.translate(cx + Math.sin(t * 1.5) * R * 0.05, cy - b); x.fillStyle = '#FF3B3B';
  x.beginPath(); x.moveTo(-R * 0.85, R * 0.25); x.lineTo(-R * 0.85, -R * 0.05); x.quadraticCurveTo(-R * 0.8, -R * 0.15, -R * 0.5, -R * 0.15); x.lineTo(-R * 0.3, -R * 0.5); x.lineTo(R * 0.35, -R * 0.5); x.lineTo(R * 0.55, -R * 0.15); x.quadraticCurveTo(R * 0.85, -R * 0.12, R * 0.85, R * 0.05); x.lineTo(R * 0.85, R * 0.25); x.closePath(); x.fill(); outline(R * 0.04);
  x.fillStyle = '#BFE6FF'; x.beginPath(); x.moveTo(-R * 0.22, -R * 0.42); x.lineTo(R * 0.02, -R * 0.42); x.lineTo(R * 0.02, -R * 0.18); x.lineTo(-R * 0.38, -R * 0.18); x.closePath(); x.fill(); outline(R * 0.025); x.beginPath(); x.moveTo(R * 0.1, -R * 0.42); x.lineTo(R * 0.3, -R * 0.42); x.lineTo(R * 0.45, -R * 0.18); x.lineTo(R * 0.1, -R * 0.18); x.closePath(); x.fill(); outline(R * 0.025);
  [-0.5, 0.5].forEach(d => { x.save(); x.translate(d * R, R * 0.28); x.rotate(t * 5); x.fillStyle = '#3A2240'; x.beginPath(); x.arc(0, 0, R * 0.2, 0, TAU); x.fill(); x.fillStyle = '#DDDDDD'; x.beginPath(); x.arc(0, 0, R * 0.08, 0, TAU); x.fill(); x.fillStyle = '#3A2240'; x.fillRect(-R * 0.015, -R * 0.08, R * 0.03, R * 0.16); x.restore(); });
  x.restore(); face2(cx + R * 0.05 + Math.sin(t * 1.5) * R * 0.05, cy + R * 0.02 - b, R * 0.3, 'happy', t); }
function teddy(cx, cy, R, t) { x.save(); x.translate(cx, cy); x.rotate(Math.sin(t * 1.6) * 0.05); const br = '#C98C5E', lt = '#F2D2B0';
  x.fillStyle = br; [[-0.45, 0.45], [0.45, 0.45]].forEach(p => { x.beginPath(); x.ellipse(p[0] * R, p[1] * R + R * 0.25, R * 0.17, R * 0.14, 0, 0, TAU); x.fill(); outline(R * 0.03); });
  x.beginPath(); x.ellipse(0, R * 0.42, R * 0.42, R * 0.36, 0, 0, TAU); x.fill(); outline(R * 0.035); x.fillStyle = lt; x.beginPath(); x.ellipse(0, R * 0.48, R * 0.24, R * 0.2, 0, 0, TAU); x.fill();
  x.fillStyle = br; [-1, 1].forEach(d => { x.beginPath(); x.arc(d * R * 0.36, -R * 0.52, R * 0.15, 0, TAU); x.fill(); outline(R * 0.03); x.fillStyle = lt; x.beginPath(); x.arc(d * R * 0.36, -R * 0.52, R * 0.08, 0, TAU); x.fill(); x.fillStyle = br; });
  x.beginPath(); x.arc(0, -R * 0.2, R * 0.42, 0, TAU); x.fill(); outline(R * 0.035); x.fillStyle = lt; x.beginPath(); x.ellipse(0, -R * 0.08, R * 0.17, R * 0.12, 0, 0, TAU); x.fill(); x.fillStyle = INK; x.beginPath(); x.ellipse(0, -R * 0.13, R * 0.06, R * 0.04, 0, 0, TAU); x.fill();
  eye(-R * 0.15, -R * 0.27, R * 0.07, 0, 0, blinkAt(t, 0.7)); eye(R * 0.15, -R * 0.27, R * 0.07, 0, 0, blinkAt(t, 0.7)); blush(-R * 0.27, -R * 0.1, R * 0.06, R * 0.035, 0.55); blush(R * 0.27, -R * 0.1, R * 0.06, R * 0.035, 0.55);
  x.strokeStyle = INK; x.lineWidth = R * 0.025; x.lineCap = 'round'; x.beginPath(); x.arc(0, -R * 0.04, R * 0.06, 0.15 * PI, 0.85 * PI); x.stroke();
  x.fillStyle = '#FF6FA5'; x.beginPath(); x.moveTo(0, R * 0.1); x.lineTo(-R * 0.16, R * 0.02); x.lineTo(-R * 0.16, R * 0.18); x.closePath(); x.fill(); x.beginPath(); x.moveTo(0, R * 0.1); x.lineTo(R * 0.16, R * 0.02); x.lineTo(R * 0.16, R * 0.18); x.closePath(); x.fill(); x.restore(); }

// ---- sea animals (the cast) ----
function seaObj(k, cx, cy, R, t) { const tg = {x: cx, y: cy + R};
  if (k == 'shell') { x.save(); x.translate(cx, cy + R * 0.2); shell(0, 0, R / 55, '#FFB8CF'); x.restore(); const pk = 0.5 + 0.5 * Math.sin(t * 2.5); x.save(); x.globalAlpha = pk; eye(cx - R * 0.15, cy - R * 0.05, R * 0.07, 0, 0, 0); eye(cx + R * 0.15, cy - R * 0.05, R * 0.07, 0, 0, 0); x.restore(); txt('?', cx + R * 0.55, cy - R * 0.55, R * 0.45, '#FFFFFF', INK, 0.18); return; }
  const nm = {fish: 'bulya', crab: 'crab', octopus: 'osmi'}[k]; const s = {bulya: R / 115, crab: R / 105, osmi: R / 110}[nm];
  drawChar(nm, t, cx, cy - (nm == 'osmi' ? R * 0.15 : 0), s, tg, {happy: true, bounce: false}, {dy: Math.sin(t * 2.2) * R * 0.03}, false); }

// ---- bedtime ----
function moon(cx, cy, R, t) { x.save(); x.fillStyle = 'rgba(255,241,168,0.25)'; x.beginPath(); x.arc(cx, cy, R * 0.9, 0, TAU); x.fill();
  x.fillStyle = rg(cx - R * 0.2, cy - R * 0.2, R * 0.8, [[0, '#FFF8D0'], [0.7, '#FFE680'], [1, '#F2C94C']]); x.beginPath(); x.arc(cx, cy, R * 0.7, 0, TAU); x.fill(); outline(R * 0.035);
  x.fillStyle = 'rgba(214,170,60,0.35)'; [[0.3, -0.3, 0.1], [-0.35, 0.3, 0.08], [0.35, 0.35, 0.06]].forEach(c => { x.beginPath(); x.arc(cx + c[0] * R, cy + c[1] * R, c[2] * R, 0, TAU); x.fill(); });
  x.restore(); bigFace0(cx, cy, R * 0.5, t); zzz(t, cx + R * 0.6, cy - R * 0.55, R / 140); }
function bigFace0(cx, cy, r, t) { eye(cx - r * 0.35, cy - r * 0.05, r * 0.16, 0, 0, 1, true); eye(cx + r * 0.35, cy - r * 0.05, r * 0.16, 0, 0, 1, true); blush(cx - r * 0.6, cy + r * 0.22, r * 0.14, r * 0.08, 0.55); blush(cx + r * 0.6, cy + r * 0.22, r * 0.14, r * 0.08, 0.55);
  x.strokeStyle = INK; x.lineWidth = Math.max(3, r * 0.06); x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy + r * 0.2, r * 0.15, 0.15 * PI, 0.85 * PI); x.stroke(); }
function bed(cx, cy, R, t) { x.save(); x.fillStyle = '#8A5A3C'; rr(cx - R * 0.85, cy - R * 0.55, R * 0.18, R * 1.15, R * 0.06); x.fill(); outline(R * 0.03); rr(cx + R * 0.7, cy - R * 0.15, R * 0.15, R * 0.75, R * 0.06); x.fill(); outline(R * 0.03);
  x.fillStyle = '#FFFFFF'; rr(cx - R * 0.7, cy - R * 0.05, R * 1.42, R * 0.4, R * 0.08); x.fill(); outline(R * 0.03);
  x.fillStyle = '#FFFFFF'; rr(cx - R * 0.65, cy - R * 0.3, R * 0.45, R * 0.28, R * 0.12); x.fill(); outline(R * 0.03);
  x.fillStyle = '#5DB8F5'; rr(cx - R * 0.2, cy - R * 0.15, R * 0.95, R * 0.45, R * 0.12); x.fill(); outline(R * 0.03);
  x.fillStyle = 'rgba(255,255,255,0.6)'; [[0.05, 0], [0.35, 0.1], [0.6, -0.02]].forEach(p => { star(cx + p[0] * R, cy + p[1] * R, R * 0.05, '#FFDB5C', 0); });
  x.restore(); bigFace0(cx - R * 0.42, cy - R * 0.17, R * 0.16, t); zzz(t, cx - R * 0.2, cy - R * 0.6, R / 170); }

// ---- dispatch ----
const _objL = obj;
obj = function (name, cx, cy, R, t, opt) { const [k, a] = String(name).split(':');
  const f = {shape: () => shapeObj(a, cx, cy, R, t), leaf: () => leaf(cx, cy, R, t), orange: () => orangeFruit(cx, cy, R, t), grapes: () => grapes(cx, cy, R, t), rainbow: () => rainbow(cx, cy, R, t), basket: () => basket(cx, cy, R, t),
    fam: () => (a == 'all' ? famAll(cx, cy, R, t) : famFish(a, cx, cy, R, t)), hat: () => hat(cx, cy, R, t), shoe: () => shoe(cx, cy, R, t), coat: () => coat(cx, cy, R, t), gift: () => gift(cx, cy, R, t), car: () => car(cx, cy, R, t), teddy: () => teddy(cx, cy, R, t),
    sea: () => seaObj(a, cx, cy, R, t), moon: () => moon(cx, cy, R, t), bed: () => bed(cx, cy, R, t)}[k];
  if (!f) return _objL(name, cx, cy, R, t, opt); x.save(); f(); x.restore(); };

// night "Now go…" card: same layout, calmer colors are handled by the overlay already drawn in background(); keep it.

const _rc=renderEpCover,_rt=renderEpThumb;window.renderEpCover=function(){window._fullBasket=true;_rc();};window.renderEpThumb=function(v){window._fullBasket=true;_rt(v);};
