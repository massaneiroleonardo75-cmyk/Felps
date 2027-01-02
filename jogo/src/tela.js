'use strict';
/* Tela: mapa em canvas, painéis e controles. */
const $ = s => document.querySelector(s), cv = $('#mapa'), cx = cv.getContext('2d');
const base = document.createElement('canvas'), bx = base.getContext('2d');
// silhuetas originais, caixa 36×26
const SIL = {
  inf: 'M18 2c4 0 7 3 7 7h2v2H9V9h2c0-4 3-7 7-7zM12 13h12v2c0 3-2 5-6 5s-6-2-6-5zM6 25c0-3 4-4 7-4l5 2 5-2c3 0 7 1 7 4z',
  arm: 'M12 6h11l2 3h10v2H25l-1 3H10l-1-5zM5 15h25l3 4-3 5H6l-4-5zM9 18a2 2 0 100 4 2 2 0 000-4zm8 0a2 2 0 100 4 2 2 0 000-4zm8 0a2 2 0 100 4 2 2 0 000-4z',
  art: 'M10 12L32 2l1 3-19 11zM8 12l8 3 9 9h-4l-6-5a5 5 0 11-7-7z',
  aa: 'M13 12L24 1l2 2-11 11zM18 15L29 4l2 2-11 11zM5 18h26v3H5zM9 22a2 2 0 100 4 2 2 0 000-4zm8 0a2 2 0 100 4 2 2 0 000-4zm9 0a2 2 0 100 4 2 2 0 000-4z',
  air: 'M34 13l-9-2L15 1h-4l5 10-8 .5L4 7H2l1 6-1 6h2l4-4.500 8 .5-5 10h4l10-10z',
  nav: 'M2 16h32l-5 8H7zM9 11h13v4H9zM13 6h5v4h-5zM15 1h1.500v5H15zM24 12h7v2h-7z',
  mis: 'M34 13l-6-4H11L6 4H3l2 7v4l-2 7h3l5-5h17z',
};
const P2 = {}; for (const k in SIL) P2[k] = new Path2D(SIL[k]);
const svg = t => `<svg viewBox="0 0 36 26" aria-hidden="true"><path fill-rule="evenodd" d="${SIL[t]}"/></svg>`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const num = n => Math.round(n).toLocaleString('pt-BR'), sinal = n => (n >= 0 ? '+' : '−') + Math.abs(n).toFixed(0);
const data = t => `Dia ${Math.floor(t / 24) + 1}, ${String(Math.floor(t % 24)).padStart(2, '0')}h`;
const cam = { x: LARG / 2, y: ALT / 2, z: 1 }; let LW = 0, AH = 0, dpr = 1;
let sel = [], selP = null, vel = 1, ult = 1, rodando = false, modo = false, janela = null, sujo = true, paths = [], repart = null, chaveDono = '', som = true, ini = { eu: 1, dif: 'normal', semente: 1 + Math.floor(Math.random() * 9999) };
const guarda = { le(k) { try { return localStorage.getItem(k); } catch { return null; } }, poe(k, v) { try { localStorage.setItem(k, v); return true; } catch { return false; } } };
const SALVO = 'meridiano-partido';
aoJuntar = (de, para) => { if (sel.includes(de)) sel = [...new Set(sel.map(i => i === de ? para : i))]; };
som = guarda.le(SALVO + '-som') !== '0';

/* ---------- som sintetizado ---------- */
let ac = null, ultSom = 0;
function toca(tipo) {
  if (!som || !ac || performance.now() - ultSom < 120) return; ultSom = performance.now();
  const t = ac.currentTime, g = ac.createGain(); g.connect(ac.destination);
  if (tipo === 'boom') { const n = ac.createBufferSource(), b = ac.createBuffer(1, ac.sampleRate * .5, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3); n.buffer = b; const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 320; n.connect(f).connect(g); g.gain.value = .22; n.start(); return; }
  const o = ac.createOscillator(); o.type = tipo === 'perigo' ? 'sawtooth' : 'triangle'; const fr = { ordem: [420, 560], bom: [520, 780], perigo: [240, 180] }[tipo]; o.frequency.setValueAtTime(fr[0], t); o.frequency.setValueAtTime(fr[1], t + .08);
  g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(.001, t + .25); o.connect(g); o.start(); o.stop(t + .26);
}

/* ---------- mapa ---------- */
function preparaMapa() {
  paths = M.cs.map(c => { const p = new Path2D(); c.contorno.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath(); return p; });
  paths.costa = new Path2D(); paths.terra = new Path2D(); paths.mar = new Path2D();
  const r = sorteio(M.semente + 5);
  for (const c of M.cs) {
    if (!c.agua) paths.terra.addPath(paths[c.id]);
    for (const e of c.arestas) if (e.v >= 0 && !c.agua && M.cs[e.v].agua) e.pts.forEach((q, i) => i ? paths.costa.lineTo(q[0], q[1]) : paths.costa.moveTo(q[0], q[1]));
      else if (c.agua && e.v > c.id && M.cs[e.v].agua) e.pts.forEach((q, i) => i ? paths.mar.lineTo(q[0], q[1]) : paths.mar.moveTo(q[0], q[1]));
    c.marcas = []; if (c.ter === 'mata' || c.ter === 'morro') for (let i = 0; i < 9; i++) { const a = r() * 6.28, d = 16 + r() * 22; c.marcas.push([c.x + Math.cos(a) * d * 1.1, c.y + Math.sin(a) * d * .8, .7 + r() * .6]); }
  }
  sujo = true;
}
function tamanho() { dpr = Math.min(2, devicePixelRatio || 1); LW = innerWidth; AH = innerHeight; for (const c of [cv, base]) { c.width = LW * dpr; c.height = AH * dpr; } limita(); sujo = true; }
const zMin = () => Math.max(.3, Math.min(LW / LARG, AH / ALT) * .92);
function limita() { cam.z = Math.max(zMin(), Math.min(4, cam.z)); cam.x = Math.max(0, Math.min(LARG, cam.x)); cam.y = Math.max(0, Math.min(ALT, cam.y)); }
const mundo = (x, y) => ({ x: (x - LW / 2) / cam.z + cam.x, y: (y - AH / 2) / cam.z + cam.y });
const transf = c => c.setTransform(dpr * cam.z, 0, 0, dpr * cam.z, dpr * (LW / 2 - cam.x * cam.z), dpr * (AH / 2 - cam.y * cam.z));
function foco(c, z) { const q = M.cs[c]; cam.x = q.x; cam.y = q.y; if (z) cam.z = z; limita(); sujo = true; }
const tinta = (hex, k) => { const n = parseInt(hex.slice(1), 16), m = (v) => Math.round(v + (238 - v) * k); return `rgb(${m(n >> 16)},${m(n >> 8 & 255)},${m(n & 255)})`; };
function pintaBase() {
  const c = bx, z = cam.z; c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#8fb9c0'; c.fillRect(0, 0, base.width, base.height); transf(c);
  c.lineJoin = c.lineCap = 'round';
  for (const [w, cor] of [[74, '#9ac2c8'], [48, '#a8cdd1'], [26, '#b9dadb'], [10, '#cfe7e5']]) { c.strokeStyle = cor; c.lineWidth = w; c.stroke(paths.costa); }
  if (z > .8) { c.strokeStyle = '#5f929c55'; c.lineWidth = .8; c.setLineDash([2, 6]); c.stroke(paths.mar); c.setLineDash([]); }
  for (const q of M.cs) if (!q.agua) {
    const p = S ? S.p[q.id] : null, o = p ? p.o : q.dono0, cor = NACOES[o].cor; c.fillStyle = tinta(cor, .42); c.fill(paths[q.id]); c.strokeStyle = tinta(cor, .42); c.lineWidth = .7; c.stroke(paths[q.id]);
    if (p && !p.sup) { c.save(); c.clip(paths[q.id]); c.strokeStyle = '#10313a66'; c.lineWidth = 2; c.beginPath(); for (let i = -80; i < 80; i += 9) { c.moveTo(q.x + i - 60, q.y - 60); c.lineTo(q.x + i + 60, q.y + 60); } c.stroke(); c.restore(); }
    c.fillStyle = tinta(cor, .12); c.strokeStyle = tinta(cor, .0);
    for (const [x, y, s] of q.marcas) { if (q.ter === 'morro') { c.lineWidth = 1.3; c.beginPath(); c.moveTo(x - 6 * s, y + 4 * s); c.lineTo(x, y - 5 * s); c.lineTo(x + 6 * s, y + 4 * s); c.stroke(); } else { c.beginPath(); c.arc(x, y, 3.2 * s, 0, 7); c.fill(); } }
  }
  for (const q of M.cs) if (!q.agua) { // fronteiras
    const o = S ? S.p[q.id].o : q.dono0;
    for (const e of q.arestas) if (e.v >= 0 && !M.cs[e.v].agua) {
      const ov = S ? S.p[e.v].o : M.cs[e.v].dono0; if (ov === o && e.v < q.id) continue;
      c.beginPath(); e.pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]));
      if (ov === o) { c.strokeStyle = '#ffffff70'; c.lineWidth = 1; c.stroke(); } else if (e.v > q.id) { c.strokeStyle = S && S.st[o][ov] === GUERRA ? '#a3200f' : '#24474f'; c.lineWidth = S && S.st[o][ov] === GUERRA ? 3.4 : 2; c.stroke(); }
    }
  }
  c.strokeStyle = '#24474f'; c.lineWidth = 1.5; c.stroke(paths.costa);
  if (S) { c.fillStyle = '#10313a30'; for (const q of M.cs) if (!q.agua && !vis.has(q.id)) c.fill(paths[q.id]); }
  // cidades e nomes
  c.textAlign = 'center';
  for (const q of M.cs) if (!q.agua) {
    const y = q.y + 21, cap = S ? S.n.some((n, i) => n.vivo && n.cap === q.id) : q.val === 10;
    if (q.val >= 5) { c.fillStyle = '#16343c'; c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.beginPath(); if (cap) { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 3.4 : 8; c.lineTo(q.x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); } else c.rect(q.x - 4, y - 4, 8, 8); c.stroke(); c.fill(); }
    if (z > 1.25 || (q.val >= 5 && z > .75)) { const t = Math.max(9, 12.5 / z); c.font = `600 ${t}px Bahnschrift,"Roboto Condensed","Arial Narrow",sans-serif`; c.lineWidth = 3 / z; c.strokeStyle = '#ffffffb8'; c.fillStyle = '#16343c'; const yy = y + (q.val >= 5 ? 9 : 0) + t * .8; c.strokeText(q.nome, q.x, yy); c.fillText(q.nome, q.x, yy); }
    if (S && z > 1.25) { const ed = S.p[q.id].ed, s = [ed.def ? 'F' + ed.def : '', ed.ind ? 'I' + ed.ind : '', ed.aer ? 'A' : '', ed.por ? 'P' : ''].filter(Boolean).join(' '); if (s) { c.font = `600 ${8.500}px Bahnschrift,"Arial Narrow",sans-serif`; c.fillStyle = '#16343cc0'; c.fillText(s, q.x, q.y - 21); } }
  }
  if (z <= .75) for (let o = 0; o < NACOES.length; o++) { // nome da nação
    const l = M.cs.filter(q => !q.agua && (S ? S.p[q.id].o : q.dono0) === o); if (!l.length) continue;
    const mx = l.reduce((s, q) => s + q.x, 0) / l.length, my = l.reduce((s, q) => s + q.y, 0) / l.length, m = l.reduce((a, q) => Math.hypot(q.x - mx, q.y - my) < Math.hypot(a.x - mx, a.y - my) ? q : a);
    c.font = `700 ${24 / z}px Bahnschrift,"Roboto Condensed","Arial Narrow",sans-serif`; c.lineWidth = 5 / z; c.strokeStyle = '#ffffffa0'; c.fillStyle = '#16343c'; c.strokeText(NACOES[o].curto, m.x, m.y - 18 / z); c.fillText(NACOES[o].curto, m.x, m.y - 18 / z);
  }
}
const forte = e => Object.keys(e.u).sort((a, b) => e.u[b].hp - e.u[a].hp)[0];
let fichas = [];
function pintaFichas() {
  fichas = []; const porC = new Map(), k = Math.max(.72, Math.min(1.25, cam.z * .95)) / cam.z;
  for (const e of S.a) if (visivel(e)) { const ch = e.voo || (e.path.length && e.pr > .08) ? 'm' + e.id : e.c; const l = porC.get(ch); l ? l.push(e) : porC.set(ch, [e]); }
  for (const e of sel.map(acha)) if (e && e.path.length) { cx.strokeStyle = '#16343c'; cx.lineWidth = 2.5 / cam.z; cx.setLineDash([8 / cam.z, 5 / cam.z]); cx.beginPath(); const p = posExe(e); cx.moveTo(p.x, p.y); for (const c of e.path) cx.lineTo(M.cs[c].x, M.cs[c].y); cx.stroke(); cx.setLineDash([]); const f = M.cs[e.path.at(-1)]; cx.beginPath(); cx.arc(f.x, f.y, 6 / cam.z, 0, 7); cx.fillStyle = '#ffb13b'; cx.fill(); cx.stroke(); }
  for (const l of porC.values()) l.forEach((e, i) => {
    const p = posExe(e), x = p.x + (i - (l.length - 1) / 2) * 21 * k, y = p.y - (i % 2) * 7 * k, w = 40 * k, h = 27 * k, s = sel.includes(e.id);
    fichas.push({ e, x, y, w, h });
    cx.save(); cx.translate(x, y); cx.scale(k, k);
    cx.fillStyle = '#0b242b50'; cx.fillRect(-18, -11, 40, 27);
    cx.fillStyle = NACOES[e.o].cor; cx.beginPath(); cx.moveTo(-20, -13.500); cx.lineTo(20, -13.500); cx.lineTo(20, 13.500); if (e.o === S.eu) cx.lineTo(-20, 13.500); else { cx.lineTo(-20, 13.500); cx.lineTo(-15, 0); } cx.closePath(); cx.fill();
    cx.lineWidth = s ? 3.5 : 1.4; cx.strokeStyle = s ? '#ffb13b' : e.o === S.eu ? '#fff' : '#16343c'; cx.stroke();
    cx.save(); cx.translate(-14, -10.500); cx.scale(.56, .62); cx.fillStyle = '#fff'; cx.fill(P2[forte(e)], 'evenodd'); cx.restore();
    cx.fillStyle = '#fff'; cx.font = '700 13px Bahnschrift,"Arial Narrow",sans-serif'; cx.textAlign = 'center'; cx.fillText(qtd(e), 13, 3);
    const v = vida(e) / vidaMax(e); cx.fillStyle = '#0006'; cx.fillRect(-15, 8, 31, 3); cx.fillStyle = v > .6 ? '#c9f5b9' : v > .3 ? '#ffd35c' : '#ff8a70'; cx.fillRect(-15, 8, 31 * v, 3);
    if (M.cs[e.c].agua && e.k === 'terra') { cx.strokeStyle = '#16343c'; cx.lineWidth = 2; cx.beginPath(); cx.arc(0, 11, 20, .5, 2.64); cx.stroke(); }
    cx.restore();
  });
}
function pintaFx(dt) {
  const luta = {}; for (const f of fx) { if (!f.t) { if (vis.has(f.c)) toca('boom'); } f.t += dt; }
  for (let i = fx.length - 1; i >= 0; i--) if (fx[i].t > 1.4 || fx.length > 300) fx.splice(i, 1);
  for (const f of fx) {
    if (!vis.has(f.c)) continue; const q = M.cs[f.c], k = f.t / 1.4;
    if (f.tipo === 'luta') { if (luta[f.c]) continue; luta[f.c] = 1; for (let i = 0; i < 5; i++) { const a = i * 2.4 + Math.floor(f.t * 7), r = 16 + (i * 13 + Math.floor(f.t * 7) * 5) % 14; cx.fillStyle = i % 2 ? '#ffdf7a' : '#ff7a3c'; cx.beginPath(); cx.arc(q.x + Math.cos(a) * r, q.y + Math.sin(a) * r, 2 + (i + Math.floor(f.t * 9)) % 3, 0, 7); cx.fill(); } }
    else if (f.tipo === 'tiro') { const d = M.cs[f.de], u = Math.min(1, k * 1.6); cx.fillStyle = '#2b1c00'; cx.beginPath(); cx.arc(d.x + (q.x - d.x) * u, d.y + (q.y - d.y) * u - Math.sin(u * 3.14) * 26, 2.6, 0, 7); cx.fill(); if (u === 1) { cx.fillStyle = `rgba(255,140,60,${1 - k})`; cx.beginPath(); cx.arc(q.x, q.y, 13 * k, 0, 7); cx.fill(); } }
    else { cx.strokeStyle = `rgba(190,50,20,${1 - k})`; cx.lineWidth = 7 * (1 - k); cx.beginPath(); cx.arc(q.x, q.y, 52 * k * f.g + 3, 0, 7); cx.stroke(); cx.fillStyle = `rgba(255,190,80,${.8 * (1 - k)})`; cx.beginPath(); cx.arc(q.x, q.y, 24 * f.g * (1 - k), 0, 7); cx.fill(); }
  }
}
function pinta(dt) {
  if (S) { const k = Object.values(S.p).map(p => p.o + (p.sup ? 's' : 'n') + p.ed.def + p.ed.ind + p.ed.aer + p.ed.por).join('') + S.st.join() + vis.size + [...vis].reduce((a, b) => a + b * b, 0) + S.n.map(n => n.cap); if (k !== chaveDono) { chaveDono = k; sujo = true; } }
  if (sujo) { pintaBase(); sujo = false; }
  cx.setTransform(1, 0, 0, 1, 0, 0); cx.drawImage(base, 0, 0); if (!S) return; transf(cx); cx.lineJoin = 'round';
  if (selP !== null) { cx.strokeStyle = '#ffb13b'; cx.lineWidth = 3.5 / Math.sqrt(cam.z); cx.stroke(paths[selP]); }
  const a = sel.length === 1 && acha(sel[0]); if (a && (a.k === 'ar' || a.k === 'missil') && !a.voo) { const q = M.cs[a.c]; cx.beginPath(); cx.arc(q.x, q.y, UN[a.k === 'ar' ? 'air' : 'mis'].raio, 0, 7); cx.fillStyle = '#ffb13b1c'; cx.fill(); cx.strokeStyle = '#8a5200'; cx.lineWidth = 2 / cam.z; cx.setLineDash([10, 7]); cx.stroke(); cx.setLineDash([]); }
  pintaFichas(); pintaFx(dt);
}

/* ---------- painéis ---------- */
let prensa = false; addEventListener('pointerdown', () => { prensa = true; if (!ac) try { ac = new AudioContext(); } catch { /* sem áudio */ } }, true); for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, () => setTimeout(() => { prensa = false; }), true);
function poe(el, html) { if (el._h === html || (prensa && el._h && el.contains(document.activeElement))) return; const f = el.contains(document.activeElement) ? document.activeElement.dataset : null, k = f && [f.a, f.x]; el.innerHTML = el._h = html; if (k) for (const b of el.querySelectorAll('[data-a]')) if (b.dataset.a === k[0] && b.dataset.x === k[1]) { b.focus({ preventScroll: true }); break; } }
const avisa = (t => m => { const a = $('#aviso'); a.textContent = m; a.hidden = false; clearTimeout(t); t = setTimeout(() => { a.hidden = true; }, 2800); })();
const custoTxt = c => Object.entries(c).filter(x => x[1]).map(([k, v]) => `${num(v)} ${REC[k].toLowerCase()}`).join(', ');
const nac = o => `<span class="cor" style="background:${NACOES[o].cor}"></span>${NACOES[o].nome}`;
const ROT = ['Paz', 'Guerra', 'Aliança'];
function painel() {
  sel = sel.filter(i => { const e = acha(i); return e && visivel(e); }); const l = $('#lado');
  if (sel.length) { l.hidden = false; poe(l, painelExe(sel.map(acha))); } else if (selP !== null) { l.hidden = false; poe(l, painelProv(selP)); } else l.hidden = true;
  const n = S.n[S.eu]; poe($('#rec'), Object.keys(REC).map(k => `<div><small>${REC[k]}</small><b>${num(n.rec[k])}</b><i class="${n.ren[k] < 0 ? 'n' : ''}">${sinal(n.ren[k])}/h</i></div>`).join('') + `<div title="Vença com ${META * 100}%"><small>Influência</small><b>${(influencia(S.eu) * 100).toFixed(0)}%</b><i>de ${META * 100}%</i></div>`);
  $('#relogio').textContent = data(S.t); for (const b of $('#vel').children) b.classList.toggle('on', +b.dataset.v === vel);
  poe($('#nped'), S.ped.length ? `<span class="pt">${S.ped.length}</span>` : '');
  poe($('#feed'), S.log.slice(-6).map(x => `<button class="${x.tipo}" data-a="ir" data-x="${x.c}"><time>${data(x.t)}</time>${esc(x.txt)}</button>`).join(''));
}
function painelExe(es) {
  const e = es[0], meu = e.o === S.eu, q = M.cs[e.c], tot = {}; for (const x of es) for (const t in x.u) { const y = tot[t] || (tot[t] = { n: 0, hp: 0 }); y.n += x.u[t].n; y.hp += x.u[t].hp; }
  let est = e.voo ? 'Em voo' : e.eng ? 'Em combate' : e.path.length ? `Em marcha para ${esc(M.cs[e.path.at(-1)].nome)}` : 'Parado'; if (e.path.length) { let h = (1 - e.pr) * dist(q, M.cs[e.path[0]]) / velocidade(e, e.path[0]); for (let i = 1; i < e.path.length; i++) h += dist(M.cs[e.path[i - 1]], M.cs[e.path[i]]) / velocidade(e, e.path[i]); est += `, cerca de ${Math.ceil(h)}h`; }
  let h = `<div class="cab"><div><h2>${es.length > 1 ? es.length + ' exércitos' : { terra: 'Exército', mar: 'Esquadra', ar: 'Esquadrilha', missil: 'Mísseis' }[e.k]}</h2><div class="sub">${nac(e.o)}<br>${esc(q.nome)}. ${est}.</div></div><button data-a="fecha" aria-label="Fechar">×</button></div>`;
  if (meu && !abast(e)) h += '<p class="mot sub" style="color:#ffc9a0">Linha de suprimento cortada: metade do dano e perdas por desgaste. Reconecte à capital.</p>';
  if (meu && q.agua && e.k === 'terra') h += '<p class="sub">Embarcado: muito vulnerável a navios.</p>';
  h += '<h3>Tropas</h3>'; const um = es.length === 1 && meu && !e.voo && !e.path.length && qtd(e) > 1;
  for (const t in tot) { const v = tot[t].hp / (tot[t].n * UN[t].hp), r = repart ? repart[t] || 0 : 0; h += `<div class="item">${svg(t)}<b>${tot[t].n} × ${UN[t].nome}</b>${repart && um ? `<span class="qt" style="grid-column:-2/-1"><button data-a="q-" data-x="${t}" aria-label="Menos">−</button>${r}<button data-a="q+" data-x="${t}" aria-label="Mais">+</button></span>` : `<span class="sub">${Math.round(v * 100)}%</span>`}<div class="barra v" style="grid-column:2/-1"><i style="width:${v * 100}%"></i></div></div>`; }
  if (!meu) return h;
  if (repart && um) return h + `<div class="acoes"><button class="ac" data-a="destaca">Destacar</button><button data-a="cancdiv">Cancelar</button></div>`;
  h += `<div class="acoes"><button class="ac" data-a="ordem">${modo ? 'Clique no destino…' : e.k === 'ar' || e.k === 'missil' ? 'Atacar ou mudar de base' : 'Mover ou atacar'}</button>`;
  if (es.some(x => x.path.length)) h += '<button data-a="para">Parar</button>'; if (um) h += '<button data-a="divide">Dividir</button>';
  if (S.a.some(x => x !== e && x.o === e.o && x.c === e.c && x.k === e.k && !x.path.length && !x.voo) && !e.path.length && !e.voo) h += '<button data-a="une">Unir aqui</button>';
  return h + '</div><p class="sub">Botão direito no mapa também dá a ordem. Shift+clique seleciona vários.</p>';
}
function painelProv(c) {
  const q = M.cs[c], t = TERR[q.ter]; if (q.agua) return `<div class="cab"><div><h2>Mar aberto</h2><div class="sub">Tropas terrestres embarcam sozinhas ao cruzar.</div></div><button data-a="fecha" aria-label="Fechar">×</button></div>`;
  const p = S.p[c], meu = p.o === S.eu, v = vis.has(c);
  let h = `<div class="cab"><div><h2>${esc(q.nome)}</h2><div class="sub">${nac(p.o)}${meu ? '' : ` (${ROT[S.st[S.eu][p.o]].toLowerCase()})`}</div></div><button data-a="fecha" aria-label="Fechar">×</button></div><div class="kv"><span>Terreno</span><span>${t.nome}, defesa +${Math.round((t.def - 1) * 100)}%</span><span>Influência</span><span>${q.val}</span>`;
  if (v) h += `<span>Guarnição local</span><span>${Math.round(p.gar)} de ${garMax(q)}</span>`; 
  if (meu || amigo(S.eu, p.o)) { const r = producao(p); h += `<span>Moral</span><span>${Math.round(p.mor)}%</span><span>Produção por hora</span><span style="text-align:right">${Object.keys(r).map(k => `${Math.round(r[k])} ${REC[k].toLowerCase()}`).join('<br>')}</span>`; }
  const eds = Object.keys(ED).filter(b => p.ed[b]).map(b => ED[b].nome + (ED[b].max > 1 ? ' ' + p.ed[b] : '')).join(', '); if (eds && v) h += `<span>Instalações</span><span style="text-align:right">${eds}</span>`; h += '</div>';
  if (meu && !p.sup) h += '<p class="sub" style="color:#ffc9a0">Isolada da capital: produz só 25% e não treina tropas.</p>';
  if (!meu) { if (S.st[S.eu][p.o] === PAZ) h += `<div class="acoes"><button class="mal" data-a="guerra" data-x="${p.o}">Declarar guerra a ${NP(p.o)}</button></div>`; return h; }
  if (p.fila.length) { h += '<h3>Em treinamento</h3>'; p.fila.forEach((f, i) => { const tt = UN[f.t].h / (1 + .15 * p.ed.ind); h += `<div class="item">${svg(f.t)}<b>${UN[f.t].nome}</b><small>${i ? 'na fila' : Math.ceil(f.r) + 'h restantes'}</small><button data-a="canct" data-x="${i}" aria-label="Cancelar">×</button></div>${i ? '' : `<div class="barra"><i style="width:${Math.max(0, 100 - f.r / tt * 100)}%"></i></div>`}`; }); }
  if (p.obra) h += `<h3>Em obra</h3>${ED[p.obra.b].nome}, ${Math.ceil(p.obra.r)}h restantes<div class="barra"><i style="width:${100 - p.obra.r / ED[p.obra.b].h * 100}%"></i></div>`;
  h += '<h3>Treinar</h3>'; for (const u in UN) { const m = impedeUnidade(p, u); if (u === 'nav' && !q.costa) continue; h += `<div class="item" title="${UN[u].desc} Custo: ${custoTxt(UN[u].custo)}">${svg(u)}<b>${UN[u].nome}</b><small class="${m ? 'mot' : ''}">${m && m !== 'Recursos insuficientes' ? m : custoTxt(UN[u].custo)}</small><button data-a="treina" data-x="${u}" ${m ? 'disabled' : ''} aria-label="Treinar ${UN[u].nome}">+</button></div>`; }
  h += '<h3>Construir</h3>'; for (const b in ED) { if (ED[b].costa && !q.costa) continue; const m = impedeObra(p, b), mx = p.ed[b] >= ED[b].max; h += `<div class="item sv"><b>${ED[b].nome}${ED[b].max > 1 && !mx ? ` ${p.ed[b] + 1}` : ''}</b><small>${mx ? 'Completa' : `${ED[b].desc}. ${custoTxt(custoEd(p, b))}`}</small><button data-a="obra" data-x="${b}" ${m ? 'disabled' : ''}>Erguer</button></div>`; }
  return h;
}
function pintaJanela() {
  const j = $('#jan'); j.hidden = !janela; if (!janela) { j._h = ''; return; } const fecha = '<button data-a="fechaj" aria-label="Fechar">×</button>'; let h = '';
  const n = S.n[S.eu];
  if (janela.t === 'pesquisa') {
    h = `<div class="jan"><div class="cab"><div><h2>Pesquisa</h2><div class="sub">${n.pesq ? `Em andamento: ${TEC[n.pesq.t].nome}, ${Math.ceil(n.pesq.r)}h restantes` : 'O laboratório está livre. Uma pesquisa por vez.'}</div></div>${fecha}</div><div class="tecs">`;
    for (const t in TEC) { const d = TEC[t], m = impedePesquisa(S.eu, t), at = n.pesq && n.pesq.t === t; h += `<div class="tec ${n.tec[t] ? 'ok' : ''}"><b>${d.nome}</b><p>${d.desc}.</p>${n.tec[t] ? '<span>Concluída</span>' : at ? `<div class="barra"><i style="width:${100 - n.pesq.r / d.h * 100}%"></i></div>` : `<span class="sub">${num(d.custo)} dinheiro, ${d.h}h${m.startsWith('Requer') ? '<br>' + m : ''}</span><button data-a="pesq" data-x="${t}" ${m ? 'disabled' : ''}>Pesquisar</button>`}</div>`; } h += '</div></div>';
  } else if (janela.t === 'diplomacia') {
    h = `<div class="jan"><div class="cab"><div><h2>Diplomacia</h2><div class="sub">Vence quem controlar ${META * 100}% da influência mundial.</div></div>${fecha}</div>`;
    for (const p of S.ped) h += `<div class="item sv"><b>${nac(p.de)} ${p.tipo === 'paz' ? 'propõe paz' : 'oferece aliança'}</b><span class="qt" style="grid-column:-2/-1"><button class="ac" data-a="aceita" data-x="${p.de}">Aceitar</button><button data-a="recusa" data-x="${p.de}">Recusar</button></span></div>`;
    h += '<table><tr><th>Nação</th><th>Influência</th><th>Força</th><th>Opinião</th><th>Situação</th><th></th></tr>'; const pm = poderNacao(S.eu) + 1;
    for (const o of [...NACOES.keys()].sort((a, b) => influencia(b) - influencia(a))) {
      const v = S.n[o].vivo, eu = o === S.eu, st = S.st[S.eu][o], raz = poderNacao(o) / pm, gs = guerras(o).filter(x => x !== S.eu).map(NP);
      h += `<tr class="${v ? '' : 'morto'}"><td>${nac(o)}</td><td>${(influencia(o) * 100).toFixed(0)}%</td><td>${eu ? '' : v ? raz > 1.25 ? 'Maior' : raz < .8 ? 'Menor' : 'Parecida' : ''}</td><td>${eu || !v ? '' : Math.round(S.rel[o][S.eu])}</td><td>${eu ? 'Você' : v ? `<span class="st${st}">${ROT[st]}</span>` : 'Eliminada'}${v && !eu && gs.length ? `<br><span class="sub">em guerra com ${gs.join(', ')}</span>` : ''}</td><td><div class="acoes">${eu || !v ? '' : (st === PAZ ? `<button data-a="alia" data-x="${o}">Propor aliança</button><button class="mal" data-a="guerra" data-x="${o}">Guerra</button>` : st === GUERRA ? `<button data-a="paz" data-x="${o}">Propor paz</button>` : `<button data-a="rompe" data-x="${o}">Romper</button>`) + (st !== GUERRA ? `<button data-a="doa" data-x="${o}" ${n.rec.din < 1000 ? 'disabled' : ''}>Doar 1.000</button>` : '')}</div></td></tr>`;
    } h += '</table></div>';
  } else if (janela.t === 'mercado') {
    h = `<div class="jan p"><div class="cab"><div><h2>Mercado</h2><div class="sub">Lotes de ${num(MERCADO.lote)}. Vender rende pouco; serve para girar excedente.</div></div>${fecha}</div><table><tr><th>Recurso</th><th>Estoque</th><th></th></tr>`;
    for (const k in MERCADO.venda) { const v = MERCADO.lote * MERCADO.venda[k], c = MERCADO.lote * MERCADO.compra[k]; h += `<tr><td>${REC[k]}</td><td>${num(n.rec[k])}</td><td><div class="acoes"><button data-a="vende" data-x="${k}" ${n.rec[k] < MERCADO.lote ? 'disabled' : ''}>Vender por ${num(v)}</button><button data-a="compra" data-x="${k}" ${n.rec.din < c ? 'disabled' : ''}>Comprar por ${num(c)}</button></div></td></tr>`; }
    h += '</table></div>';
  } else if (janela.t === 'ajuda') {
    h = `<div class="jan"><div class="cab"><h2>Como jogar</h2>${fecha}</div><h3>Objetivo</h3>Controle ${META * 100}% da influência do mundo. Capitais valem 10, cidades 5, as demais províncias 1.<h3>Controles</h3><div class="kv" style="grid-template-columns:auto 1fr;gap:7px 16px"><span><kbd>Clique</kbd></span><span>Seleciona exército ou província. <kbd>Shift</kbd> junta vários.</span><span><kbd>Botão direito</kbd></span><span>Manda mover ou atacar</span><span><kbd>Arrastar</kbd> <kbd>Roda</kbd></span><span>Move e aproxima o mapa (ou <kbd>W A S D</kbd>)</span><span><kbd>Espaço</kbd> <kbd>1</kbd>–<kbd>4</kbd></span><span>Pausa e velocidade</span><span><kbd>H</kbd> <kbd>Esc</kbd></span><span>Vai à capital, cancela</span></div>
    <h3>Suprimento é tudo</h3>Cada província precisa de um caminho até a sua capital, por terra ou entre dois portos. Áreas riscadas no mapa estão isoladas: produzem 25% e suas tropas lutam pela metade. Cerque o inimigo em vez de bater de frente.<h3>Combate</h3>Infantaria defende bem, blindados atacam, artilharia e fragatas bombardeiam a província vizinha quando paradas. Montanha, cidade e fortificação protegem o defensor. Atacar vindo do mar custa 35% do dano. Acima de 10 unidades juntas, cada unidade extra rende metade.<h3>Diplomacia</h3>Declarar guerra irrita todo mundo, e os aliados do alvo entram na briga. Doações melhoram a opinião.<h3>Letras no mapa</h3>F fortificação, I indústria, A base aérea, P porto.</div>`;
  } else if (janela.t === 'menu') h = `<div class="jan p"><div class="cab"><div><h2>Menu</h2><div class="sub">O jogo salva sozinho a cada dia. Mundo nº ${S.semente}, ${DIFIC[S.dif].nome}.</div></div>${fecha}</div><div class="acoes" style="flex-direction:column"><button data-a="salva">Salvar agora</button><button data-a="exporta">Salvar em arquivo</button><button data-a="importa">Abrir arquivo salvo</button><button data-a="som">Som: ${som ? 'ligado' : 'desligado'}</button><button data-a="tela">Tela cheia</button><button class="mal" data-a="novo">Sair para a tela inicial</button></div></div>`;
  else if (janela.t === 'conf') h = `<div class="jan p"><h2>Declarar guerra a ${NACOES[janela.o].nome}?</h2><p>${NACOES.map((_, i) => i).filter(i => i !== S.eu && S.st[janela.o][i] === ALIANCA).map(NP).join(', ') ? 'Os aliados dela também entram: ' + NACOES.map((_, i) => i).filter(i => i !== S.eu && S.st[janela.o][i] === ALIANCA).map(NP).join(', ') + '.' : 'Ela não tem aliados no momento.'} A opinião das outras nações sobre você vai cair.</p><div class="acoes"><button class="mal" data-a="guerraok">Declarar guerra</button><button data-a="fechaj">Cancelar</button></div></div>`;
  else if (janela.t === 'fim') h = `<div class="jan p"><h2>${S.fim.venceu ? 'O mundo é seu' : S.fim.quem < 0 ? 'Sua nação caiu' : `${NP(S.fim.quem)} venceu`}</h2><p>${S.fim.venceu ? `${NACOES[S.eu].nome} controla metade da influência mundial.` : S.fim.quem < 0 ? 'Não restou nenhuma província sob seu comando.' : 'Outra nação chegou antes a metade da influência mundial.'}</p><div class="kv"><span>Duração</span><span>${Math.ceil(S.t / 24)} dias</span><span>Unidades inimigas destruídas</span><span>${n.mortes}</span><span>Unidades perdidas</span><span>${n.perdas}</span></div><div class="acoes"><button class="ac" data-a="novo">Jogar de novo</button><button data-a="fechaj">Ver o mapa</button></div></div>`;
  poe(j, h);
}
function pintaInicio() {
  $('#ini').hidden = false; const tem = guarda.le(SALVO);
  poe($('#ini'), `<div class="jan"><h1>Meridiano<br>Partido</h1><p>Seis nações, um arquipélago em disputa. Produza, pesquise, negocie e corte o suprimento inimigo até dominar metade do mundo.</p>${tem ? '<div class="acoes" style="margin-bottom:16px"><button class="ac" data-a="continua">Continuar partida</button></div>' : ''}<label>Sua nação</label><div class="nac">${NACOES.map((x, i) => `<button data-a="nac" data-x="${i}" class="${ini.eu === i ? 'on' : ''}">${nac(i)}</button>`).join('')}</div><label>Dificuldade</label><div class="dif">${Object.keys(DIFIC).map(d => `<button data-a="dif" data-x="${d}" class="${ini.dif === d ? 'on' : ''}">${DIFIC[d].nome}</button>`).join('')}</div><label>Mundo nº<input type="number" id="sem" min="1" max="999999" value="${ini.semente}"></label><button data-a="sorteia">Sortear outro</button><div class="acoes"><button class="${tem ? '' : 'ac'}" data-a="comeca">Começar partida</button><button data-a="importa">Abrir arquivo</button></div></div>`);
}
function abreInicio() { S = null; rodando = false; janela = null; sel = []; selP = null; $('#topo').hidden = $('#lado').hidden = $('#dica').hidden = true; $('#jan').hidden = true; poe($('#feed'), ''); chaveDono = ''; M = geraMundo(ini.semente); preparaMapa(); cam.z = 0; cam.x = LARG / 2 - 260 / Math.max(.5, LW / LARG); cam.y = ALT / 2; limita(); pintaInicio(); }
function entra() { rodando = true; vel = 0; ult = 1; janela = null; sel = []; selP = null; logVisto = S.log.length ? S.log.at(-1) : null; $('#ini').hidden = true; $('#topo').hidden = false; chaveDono = ''; preparaMapa(); foco(S.n[S.eu].vivo ? S.n[S.eu].cap : 0, 1.3); passoDica(); if (S.fim) janela = { t: 'fim' }; }
const DICAS = [
  ['Você começa pausado', 'Clique na sua capital (a estrela) para ver o que ela produz.', () => selP !== null && S.p[selP] && S.p[selP].o === S.eu],
  ['Treine tropas', 'Use o + ao lado de uma unidade. Infantaria é um bom começo.', () => doDono(S.eu).some(p => p.fila.length)],
  ['Comece uma pesquisa', 'Abra Pesquisa no topo e escolha algo. “Economia de guerra” se paga rápido.', () => S.n[S.eu].pesq || Object.keys(S.n[S.eu].tec).length],
  ['Mova um exército', 'Selecione uma ficha de contorno branco e clique com o botão direito numa província sua.', () => S.a.some(e => e.o === S.eu && e.path.length)],
  ['Solte o relógio', 'Espaço inicia e pausa. Nos primeiros dias, fortaleça a fronteira: a paz não dura.', () => vel > 0],
];
let dica = 0; function passoDica() { dica = S.t > 7 ? 99 : 0; }
function pintaDica() { while (DICAS[dica] && DICAS[dica][2]()) dica++; const d = DICAS[dica]; $('#dica').hidden = !d; if (d) poe($('#dica'), `<h3>${d[0]}</h3><p>${d[1]}</p><button data-a="semdica">Dispensar dicas</button>`); }

/* ---------- ações ---------- */
let logVisto = null, ordemGuerra = null;
const fala = r => { if (r && r.erro) avisa(r.erro); else if (r && r.ok) toca('ordem'); };
function ordena(c) {
  const es = sel.map(acha).filter(e => e && e.o === S.eu); if (!es.length) return; modo = false; cv.classList.remove('ordem');
  for (const e of es) { const r = mover(e, c); if (r.guerra !== undefined) { ordemGuerra = { ids: es.map(x => x.id), c }; janela = { t: 'conf', o: r.guerra }; break; } fala(r); } painel(); pintaJanela();
}
function salva(quieto) { const ok = guarda.poe(SALVO, salvar()); if (!quieto || !ok) avisa(ok ? 'Partida salva.' : 'O navegador não deixou salvar. Use “Salvar em arquivo”.'); }
function poeVel(v) { if (S.fim) v = 0; if (v) ult = v; vel = v; }
const ACAO = {
  fecha() { sel = []; selP = null; repart = null; }, fechaj() { janela = null; ordemGuerra = null; }, ir(x) { foco(+x, Math.max(cam.z, 1.2)); selP = +x; sel = []; },
  pesquisa() { janela = { t: 'pesquisa' }; }, diplomacia() { janela = { t: 'diplomacia' }; }, ajuda() { janela = { t: 'ajuda' }; }, mercado() { janela = { t: 'mercado' }; }, vende(x) { fala(negocia(S.eu, x, -1)); }, compra(x) { fala(negocia(S.eu, x, 1)); }, menu() { janela = { t: 'menu' }; },
  treina(x) { fala(treina(S.p[selP], x)); }, canct(x) { cancelaTreino(S.p[selP], +x); }, obra(x) { fala(constroi(S.p[selP], x)); }, pesq(x) { fala(pesquisa(S.eu, x)); },
  ordem() { modo = !modo; cv.classList.toggle('ordem', modo); }, para() { for (const e of sel.map(acha)) if (e && !e.voo) { e.path = []; e.pr = 0; junta(e); } }, une() { const e = acha(sel[0]); if (e) unir(e); },
  divide() { const e = acha(sel[0]); repart = {}; for (const t in e.u) repart[t] = Math.floor(e.u[t].n / 2); }, cancdiv() { repart = null; },
  'q-'(x) { repart[x] = Math.max(0, (repart[x] || 0) - 1); }, 'q+'(x) { repart[x] = Math.min(acha(sel[0]).u[x].n, (repart[x] || 0) + 1); },
  destaca() { const n = dividir(acha(sel[0]), repart); if (n) { sel = [n.id]; repart = null; } else avisa('Deixe ao menos uma unidade em cada lado.'); },
  guerra(x) { janela = { t: 'conf', o: +x }; }, guerraok() { declaraGuerra(S.eu, janela.o); toca('perigo'); janela = null; const o = ordemGuerra; ordemGuerra = null; if (o) { sel = o.ids.filter(acha); ordena(o.c); } },
  paz(x) { x = +x; if (aceitaPaz(x, S.eu)) fazPaz(S.eu, x); else avisa(`${NP(x)} recusou a paz por enquanto.`); },
  alia(x) { x = +x; if (!aceitaAlianca(x, S.eu)) avisa(`${NP(x)} recusou. Melhore a opinião dela sobre você.`); else if (guerras(S.eu).some(g => S.st[g][x] === ALIANCA)) avisa('Ela é aliada de um inimigo seu.'); else fazAlianca(S.eu, x); },
  rompe(x) { rompeAlianca(S.eu, +x); }, doa(x) { if (presente(S.eu, +x)) toca('bom'); },
  aceita(x) { x = +x; const p = S.ped.find(p => p.de === x); S.ped = S.ped.filter(q => q !== p); if (p.tipo === 'paz' && S.st[S.eu][x] === GUERRA) fazPaz(S.eu, x); else if (p.tipo === 'alianca' && S.st[S.eu][x] === PAZ) { if (guerras(S.eu).some(g => S.st[g][x] === ALIANCA)) avisa('Ela é aliada de um inimigo seu.'); else fazAlianca(S.eu, x); } }, recusa(x) { S.ped = S.ped.filter(q => q.de !== +x); },
  salva() { salva(); }, exporta() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([salvar()], { type: 'application/json' })); a.download = `meridiano-dia-${Math.ceil(S.t / 24)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }, importa() { $('#arq').click(); },
  som() { som = !som; guarda.poe(SALVO + '-som', som ? '1' : '0'); }, tela() { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => avisa('Use F11 para tela cheia.')); },
  novo() { if (!S.fim) salva(true); abreInicio(); }, semdica() { dica = 99; },
  nac(x) { ini.eu = +x; }, dif(x) { ini.dif = x; }, sorteia() { ini.semente = 1 + Math.floor(Math.random() * 9999); M = geraMundo(ini.semente); preparaMapa(); },
  comeca() { novoJogo(ini); entra(); }, continua() { try { carregar(guarda.le(SALVO)); entra(); } catch { avisa('A partida salva está corrompida. Comece outra.'); abreInicio(); } },
};
document.addEventListener('click', ev => { const b = ev.target.closest('[data-a],[data-v]'); if (!b) { if (ev.target.id === 'jan' && janela) { ACAO.fechaj(); pintaJanela(); } return; } prensa = false; if (b.dataset.v !== undefined) poeVel(+b.dataset.v); else ACAO[b.dataset.a](b.dataset.x); atualiza(); });
document.addEventListener('change', ev => { if (ev.target.id === 'sem') { ini.semente = Math.max(1, Math.min(999999, Math.floor(+ev.target.value) || 1)); M = geraMundo(ini.semente); preparaMapa(); pintaInicio(); } });
$('#arq').addEventListener('change', async ev => { const f = ev.target.files[0]; ev.target.value = ''; if (!f) return; try { carregar(await f.text()); entra(); atualiza(); } catch { avisa('Esse arquivo não é uma partida válida.'); } });
function atualiza() { if (S && rodando) { painel(); pintaJanela(); pintaDica(); } else if (!$('#ini').hidden) pintaInicio(); }

/* ---------- ponteiro e teclado ---------- */
const dedos = new Map(); let moveu = 0, pinca = 0;
function provEm(x, y) { const w = mundo(x, y); cx.setTransform(1, 0, 0, 1, 0, 0); const l = M.cs.map(c => [Math.hypot(c.x - w.x, c.y - w.y), c.id]).sort((a, b) => a[0] - b[0]).slice(0, 7); const a = l.find(q => cx.isPointInPath(paths[q[1]], w.x, w.y)); return a ? a[1] : null; }
function fichaEm(x, y) { const w = mundo(x, y); return fichas.filter(f => Math.abs(f.x - w.x) < f.w / 2 && Math.abs(f.y - w.y) < f.h / 2).at(-1); }
cv.addEventListener('pointerdown', ev => { cv.setPointerCapture(ev.pointerId); dedos.set(ev.pointerId, [ev.clientX, ev.clientY]); if (dedos.size === 1) moveu = 0; pinca = 0; });
cv.addEventListener('pointermove', ev => {
  const d = dedos.get(ev.pointerId); if (!d) return; const dx = ev.clientX - d[0], dy = ev.clientY - d[1]; moveu += Math.abs(dx) + Math.abs(dy); dedos.set(ev.pointerId, [ev.clientX, ev.clientY]);
  if (dedos.size === 2) { const [a, b] = [...dedos.values()], q = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinca) zoom((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, q / pinca); pinca = q; return; }
  if (moveu > 5) { cv.classList.add('arr'); cam.x -= dx / cam.z; cam.y -= dy / cam.z; limita(); sujo = true; }
});
const solta = ev => { if (!dedos.delete(ev.pointerId)) return; cv.classList.remove('arr'); if (ev.type === 'pointercancel' || moveu > 5 || !S || !rodando || dedos.size) return;
  const c = provEm(ev.clientX, ev.clientY); if (c === null) return;
  if (ev.button === 2 || modo) { ordena(c); return; }
  repart = null; const f = fichaEm(ev.clientX, ev.clientY);
  if (f) { if (ev.shiftKey && f.e.o === S.eu && sel.every(i => acha(i) && acha(i).o === S.eu)) sel = sel.includes(f.e.id) ? sel.filter(i => i !== f.e.id) : [...sel, f.e.id]; else if (sel.length === 1 && sel[0] === f.e.id) { sel = []; selP = f.e.c; } else { sel = [f.e.id]; selP = null; } } else { sel = []; selP = c; }
  atualiza();
};
cv.addEventListener('pointerup', solta); cv.addEventListener('pointercancel', solta); cv.addEventListener('contextmenu', ev => ev.preventDefault());
function zoom(x, y, f) { const a = mundo(x, y); cam.z *= f; cam.z = Math.max(zMin(), Math.min(4, cam.z)); const b = mundo(x, y); cam.x += a.x - b.x; cam.y += a.y - b.y; limita(); sujo = true; }
cv.addEventListener('wheel', ev => { ev.preventDefault(); zoom(ev.clientX, ev.clientY, Math.exp(-ev.deltaY * (ev.deltaMode ? .05 : .0014))); }, { passive: false });
const teclas = new Set();
addEventListener('keydown', ev => { if (!S || !rodando || ev.target.tagName === 'INPUT' || ev.ctrlKey || ev.metaKey) return; const k = ev.key.toLowerCase();
  if (k === ' ') { ev.preventDefault(); if (!ev.repeat) poeVel(vel ? 0 : ult); } else if ('1234'.includes(k)) poeVel([1, 2, 5, 10][k - 1]); else if (k === 'h') { foco(S.n[S.eu].cap, 1.3); } else if (k === 'escape') { if (janela) ACAO.fechaj(); else if (modo) ACAO.ordem(); else ACAO.fecha(); } else { teclas.add(k); return; } atualiza(); });
addEventListener('keyup', ev => { teclas.delete(ev.key.toLowerCase()); if (ev.key === ' ' && S && rodando) ev.preventDefault(); }); addEventListener('blur', () => teclas.clear());
addEventListener('resize', tamanho);

/* ---------- laço principal ---------- */
let tAnt = performance.now(), tUi = 0, diaSalvo = 0;
const SEG_HORA = 2; // segundos reais por hora de jogo em 1×
function quadro(t) {
  const dt = Math.min(.1, (t - tAnt) / 1000); tAnt = t;
  const mv = 620 * dt / cam.z, tx = (teclas.has('d') || teclas.has('arrowright')) - (teclas.has('a') || teclas.has('arrowleft')), ty = (teclas.has('s') || teclas.has('arrowdown')) - (teclas.has('w') || teclas.has('arrowup')); if (tx || ty) { cam.x += tx * mv; cam.y += ty * mv; limita(); sujo = true; }
  if (S && rodando) {
    if (vel && !janela && !S.fim) passo(dt * vel / SEG_HORA);
    const i = S.log.indexOf(logVisto), novos = S.log.slice(i + 1); if (novos.length) { logVisto = S.log.at(-1); if (novos.some(x => x.tipo === 'perigo')) toca('perigo'); else if (novos.some(x => x.tipo === 'bom')) toca('bom'); }
    if (S.fim && vel) { vel = 0; janela = { t: 'fim' }; toca(S.fim.venceu ? 'bom' : 'perigo'); atualiza(); }
    const d = Math.floor(S.t / 24); if (d !== diaSalvo) { diaSalvo = d; if (vel && !S.fim) salva(true); }
    if (t - tUi > 250) { tUi = t; atualiza(); }
  }
  pinta(dt); requestAnimationFrame(quadro);
}
tamanho(); abreInicio(); requestAnimationFrame(quadro);
