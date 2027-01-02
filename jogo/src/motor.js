'use strict';
/* Meridiano Partido — motor do jogo (sem dependência de tela). Tempo em horas de jogo. */
const LARG = 2000, ALT = 1240, COLS = 22, LINS = 15;
const PAZ = 0, GUERRA = 1, ALIANCA = 2;

const NACOES = [
  { nome: 'Liga Tarvena', curto: 'Tarvena', cor: '#c4523f', perfil: 1.25 },
  { nome: 'República de Calmera', curto: 'Calmera', cor: '#3c78ad', perfil: 0.8 },
  { nome: 'Consórcio Ibrant', curto: 'Ibrant', cor: '#759a45', perfil: 0.95 },
  { nome: 'Coroa de Sarreth', curto: 'Sarreth', cor: '#d6a03a', perfil: 1.1 },
  { nome: 'Diretório de Nhoval', curto: 'Nhoval', cor: '#87589c', perfil: 1.3 },
  { nome: 'Federação Quelim', curto: 'Quelim', cor: '#5b7377', perfil: 0.85 },
];

const REC = { din: 'Dinheiro', sup: 'Materiais', comb: 'Combustível', efe: 'Efetivo' };

// atk: contra s=leve, h=blindado, a=aéreo, m=naval
const UN = {
  inf: { nome: 'Infantaria', k: 'terra', cls: 's', hp: 20, atk: { s: 4, h: 2, a: .5, m: 1 }, def: 1.5, vel: 10, custo: { din: 300, sup: 100, comb: 0, efe: 150 }, h: 6, man: { din: 1.2, comb: 0 }, desc: 'Barata e firme na defesa.' },
  arm: { nome: 'Blindado', k: 'terra', cls: 'h', hp: 40, atk: { s: 7, h: 6, a: .5, m: 1 }, def: 1, vel: 15, custo: { din: 700, sup: 350, comb: 150, efe: 100 }, h: 12, man: { din: 2.4, comb: .8 }, pred: ['ind', 1], desc: 'Rápido, rompe linhas.' },
  art: { nome: 'Artilharia', k: 'terra', cls: 's', hp: 16, atk: { s: 6, h: 4, a: 0, m: 4 }, def: .5, vel: 9, custo: { din: 600, sup: 300, comb: 50, efe: 80 }, h: 10, man: { din: 2, comb: .2 }, alc: 1, desc: 'Parada, bombardeia a província vizinha.' },
  aa: { nome: 'Antiaérea', k: 'terra', cls: 's', hp: 18, atk: { s: 2, h: 1, a: 10, m: 0 }, def: 1, vel: 11, custo: { din: 450, sup: 220, comb: 20, efe: 80 }, h: 8, man: { din: 1.6, comb: .2 }, desc: 'Abate aviões e intercepta mísseis.' },
  air: { nome: 'Caça-bombardeiro', k: 'ar', cls: 'a', hp: 24, atk: { s: 9, h: 10, a: 5, m: 10 }, def: 1, vel: 90, raio: 360, custo: { din: 1100, sup: 450, comb: 350, efe: 60 }, h: 16, man: { din: 3.5, comb: 1.2 }, pred: ['aer', 1], tec: 'aviacao', desc: 'Ataca dentro do raio e volta à base.' },
  nav: { nome: 'Fragata', k: 'mar', cls: 'm', hp: 60, atk: { s: 5, h: 4, a: 4, m: 8 }, def: 1, vel: 22, custo: { din: 1200, sup: 600, comb: 300, efe: 120 }, h: 18, man: { din: 3.5, comb: 1.2 }, pred: ['por', 1], tec: 'marinha', alc: 1, desc: 'Domina o mar e bombardeia a costa.' },
  mis: { nome: 'Míssil', k: 'missil', cls: 'a', hp: 10, atk: { s: 55, h: 45, a: 0, m: 45 }, def: 1, vel: 190, raio: 560, custo: { din: 900, sup: 500, comb: 400, efe: 20 }, h: 14, man: { din: 1, comb: 0 }, pred: ['aer', 1], tec: 'misseis', desc: 'Uso único. Antiaérea pode interceptar.' },
};

const ED = {
  ind: { nome: 'Indústria', max: 3, custo: { din: 900, sup: 500 }, h: 20, desc: '+35% de produção e tropas 15% mais rápidas por nível' },
  def: { nome: 'Fortificação', max: 3, custo: { din: 500, sup: 400 }, h: 14, desc: '−18% de dano recebido na defesa por nível' },
  aer: { nome: 'Base aérea', max: 1, custo: { din: 1000, sup: 500 }, h: 18, desc: 'Permite aviões e mísseis' },
  por: { nome: 'Porto', max: 1, custo: { din: 800, sup: 400 }, h: 16, desc: 'Permite fragatas e leva suprimento pelo mar', costa: true },
};

const TEC = {
  inf1: { nome: 'Infantaria mecanizada', un: 'inf', custo: 1200, h: 30, desc: 'Infantaria +20% ataque, +15% resistência' },
  inf2: { nome: 'Equipamento de visão noturna', un: 'inf', req: ['inf1'], custo: 2600, h: 60, desc: 'Infantaria: mais um nível' },
  arm1: { nome: 'Blindagem composta', un: 'arm', custo: 1600, h: 36, desc: 'Blindados +20% ataque, +15% resistência' },
  arm2: { nome: 'Proteção ativa', un: 'arm', req: ['arm1'], custo: 3200, h: 66, desc: 'Blindados: mais um nível' },
  art1: { nome: 'Munição guiada', un: 'art', custo: 1500, h: 34, desc: 'Artilharia +20% ataque, +15% resistência' },
  aa1: { nome: 'Radar de varredura', un: 'aa', custo: 1300, h: 30, desc: 'Antiaérea +20% ataque, intercepta mais' },
  aviacao: { nome: 'Força aérea', custo: 1600, h: 32, desc: 'Libera caças-bombardeiros' },
  air1: { nome: 'Aviônica furtiva', un: 'air', req: ['aviacao'], custo: 3000, h: 60, desc: 'Aviões +20% ataque, +15% resistência' },
  marinha: { nome: 'Estaleiros militares', custo: 1500, h: 30, desc: 'Libera fragatas' },
  nav1: { nome: 'Sonar integrado', un: 'nav', req: ['marinha'], custo: 2800, h: 56, desc: 'Fragatas +20% ataque, +15% resistência' },
  misseis: { nome: 'Programa de mísseis', req: ['aviacao', 'art1'], custo: 3400, h: 70, desc: 'Libera mísseis de longo alcance' },
  logist: { nome: 'Logística ferroviária', custo: 1400, h: 30, desc: 'Tropas terrestres 25% mais rápidas' },
  econ1: { nome: 'Economia de guerra', custo: 1500, h: 34, desc: '+15% em toda a produção' },
  econ2: { nome: 'Automação industrial', req: ['econ1'], custo: 3200, h: 66, desc: '+15% em toda a produção' },
  intel: { nome: 'Satélites de reconhecimento', custo: 1800, h: 40, desc: 'Visão alcança uma província a mais' },
};
const TERR = {
  plano: { nome: 'Planície', def: 1, vel: 1 }, mata: { nome: 'Floresta', def: 1.15, vel: .8 },
  morro: { nome: 'Montanha', def: 1.35, vel: .65 }, urb: { nome: 'Cidade', def: 1.25, vel: 1 }, mar: { nome: 'Mar', def: 1, vel: 1 },
};
const DIFIC = { facil: { nome: 'Recruta', prod: .75, agr: .6 }, normal: { nome: 'Comandante', prod: 1, agr: 1 }, dificil: { nome: 'Marechal', prod: 1.3, agr: 1.4 } };
const META = .5; // fração da influência mundial para vencer

/* ---------- aleatório ---------- */
function sorteio(semente) {
  let a = semente >>> 0;
  const f = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f.estado = () => a; f.por = v => { a = v; };
  return f;
}
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

/* ---------- mundo ---------- */
function ruido(r) {
  const g = Array.from({ length: 1024 }, () => r());
  const v = (x, y) => g[((x * 73 + y * 179) % 1024 + 1024) % 1024];
  const s = t => t * t * (3 - 2 * t);
  const n = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = s(x - i), w = s(y - j); return (v(i, j) * (1 - u) + v(i + 1, j) * u) * (1 - w) + (v(i, j + 1) * (1 - u) + v(i + 1, j + 1) * u) * w; };
  return (x, y) => n(x, y) * .6 + n(x * 2.1 + 9, y * 2.1 + 4) * .28 + n(x * 4.3 + 3, y * 4.3 + 7) * .12;
}
function voronoi(r) {
  const cs = [], dx = LARG / COLS, dy = ALT / LINS;
  for (let j = 0; j < LINS; j++) for (let i = 0; i < COLS; i++)
    cs.push({ id: cs.length, i, j, x: (i + .5 + (j % 2 ? .22 : -.22) + (r() - .5) * .55) * dx, y: (j + .5 + (r() - .5) * .6) * dy, viz: [], arestas: [] });
  for (const c of cs) {
    let pol = [[0, 0, -1], [LARG, 0, -1], [LARG, ALT, -1], [0, ALT, -1]]; // [x, y, vizinho da aresta que sai do vértice]
    for (const o of cs) {
      if (o === c || Math.abs(o.i - c.i) > 3 || Math.abs(o.j - c.j) > 3) continue;
      const mx = (c.x + o.x) / 2, my = (c.y + o.y) / 2, nx = o.x - c.x, ny = o.y - c.y;
      const lado = p => (p[0] - mx) * nx + (p[1] - my) * ny, novo = [];
      for (let k = 0; k < pol.length; k++) {
        const a = pol[k], b = pol[(k + 1) % pol.length], la = lado(a), lb = lado(b);
        if (la <= 0) novo.push(a);
        if ((la <= 0) !== (lb <= 0)) { const t = la / (la - lb); novo.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, la <= 0 ? o.id : a[2]]); }
      }
      pol = novo;
    }
    for (let k = 0; k < pol.length; k++) {
      const a = pol[k], b = pol[(k + 1) % pol.length];
      c.arestas.push({ a: [a[0], a[1]], b: [b[0], b[1]], v: a[2] });
      if (a[2] >= 0 && Math.hypot(a[0] - b[0], a[1] - b[1]) > 9) c.viz.push(a[2]);
    }
  }
  for (const c of cs) c.viz = c.viz.filter(v => cs[v].viz.includes(c.id));
  return cs;
}
// bordas irregulares, idênticas dos dois lados
function aspera(a, b, chave) {
  const inv = a[0] > b[0] || (a[0] === b[0] && a[1] > b[1]); if (inv) [a, b] = [b, a];
  const r = sorteio(chave), pts = [a];
  const sub = (p, q, n) => {
    const d = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (!n || d < 7) { pts.push(q); return; }
    const k = (r() - .5) * .34, m = [(p[0] + q[0]) / 2 - (q[1] - p[1]) * k, (p[1] + q[1]) / 2 + (q[0] - p[0]) * k];
    sub(p, m, n - 1); sub(m, q, n - 1);
  };
  sub(a, b, 4);
  return inv ? pts.reverse() : pts;
}
function componentes(cs, filtro) {
  const visto = new Set(), out = [];
  for (const c of cs) if (filtro(c) && !visto.has(c.id)) {
    const g = [c.id]; visto.add(c.id);
    for (let i = 0; i < g.length; i++) for (const v of cs[g[i]].viz) if (!visto.has(v) && filtro(cs[v])) { visto.add(v); g.push(v); }
    out.push(g);
  }
  return out;
}
const SIL_A = ['Var', 'Cal', 'Tor', 'Nes', 'Bri', 'Ol', 'Mar', 'Sel', 'Dra', 'Pel', 'Or', 'Lun', 'Gar', 'Tes', 'Cor', 'Al', 'Ven', 'Rus', 'Fel', 'Zan', 'Ith', 'Mon', 'Qua', 'Es'];
const SIL_B = ['ta', 'ri', 'me', 'do', 'la', 'ne', 'vi', 'so', 'ga', 'lu', 'be', 'ro'];
const SIL_C = ['ra', 'na', 'lis', 'dor', 'ven', 'mo', 'nia', 'th', 'res', 'go', 'val', 'ma', 'tis', 'ques'];

function geraMundo(semente) {
  let melhor = null;
  for (let t = 0; t < 40; t++) {
    const r = sorteio(semente * 1009 + t * 7919), cs = voronoi(r), ru = ruido(r), nN = NACOES.length;
    for (const c of cs) {
      const bx = Math.min(c.x, LARG - c.x) / LARG, by = Math.min(c.y, ALT - c.y) / ALT;
      c.alt = ru(c.x / 430, c.y / 430) + Math.min(0, (Math.min(bx * 1.3, by) - .11) * 3.2);
      c.agua = true;
    }
    [...cs].sort((a, b) => b.alt - a.alt).slice(0, 128).forEach(c => { if (c.i && c.j && c.i < COLS - 1 && c.j < LINS - 1) c.agua = false; });
    const mar = componentes(cs, c => c.agua).sort((a, b) => b.length - a.length);
    for (const g of mar.slice(1)) for (const i of g) cs[i].agua = false; // sem lagos fechados
    const terra = cs.filter(c => !c.agua), comps = componentes(cs, c => !c.agua).filter(g => g.length >= 9);
    const cand = comps.flat().map(i => cs[i]); if (cand.length < 60) continue;
    const caps = [cand[Math.floor(r() * cand.length)]];
    while (caps.length < nN) caps.push(cand.reduce((m, c) => { const d = Math.min(...caps.map(k => dist(k, c))); return d > m[0] ? [d, c] : m; }, [-1])[1]);
    const dono = {}, tam = caps.map(() => 1); caps.forEach((c, n) => { dono[c.id] = n; });
    for (const ativos = new Set(caps.keys()); ativos.size;) {
      const n = [...ativos].reduce((m, k) => tam[k] < tam[m] ? k : m);
      let alvo = null, md = 1e9;
      for (const c of terra) if (dono[c.id] === n) for (const v of c.viz) if (!cs[v].agua && dono[v] === undefined) { const d = dist(cs[v], caps[n]); if (d < md) { md = d; alvo = v; } }
      if (alvo === null) ativos.delete(n); else { dono[alvo] = n; tam[n]++; }
    }
    for (const c of terra) if (dono[c.id] === undefined) {
      const n = caps.map((k, q) => [dist(k, c) + tam[q] * 25, q]).sort((a, b) => a[0] - b[0])[0][1]; dono[c.id] = n; tam[n]++;
    }
    const nota = Math.max(...tam) - Math.min(...tam);
    if (!melhor || nota < melhor.nota) melhor = { nota, cs, dono, caps, r, ru, tam };
    if (nota <= 5) break;
  }
  const { cs, dono, caps, r, ru } = melhor, nomes = new Set();
  const nome = () => { for (;;) { const s = SIL_A[Math.floor(r() * SIL_A.length)] + (r() < .55 ? SIL_B[Math.floor(r() * SIL_B.length)] : 'a') + SIL_C[Math.floor(r() * SIL_C.length)]; if (!nomes.has(s)) { nomes.add(s); return s; } } };
  for (const c of cs) {
    c.costa = !c.agua && c.viz.some(v => cs[v].agua);
    const q = ru(c.x / 170 + 40, c.y / 170 + 40);
    c.ter = c.agua ? 'mar' : q > .6 ? 'morro' : q < .43 ? 'mata' : 'plano';
    c.val = 1; c.nome = c.agua ? 'Mar aberto' : nome(); c.dono0 = c.agua ? -1 : dono[c.id];
    c.esp = ['din', 'sup', 'comb', 'efe'][Math.floor(r() * 4)];
    c.contorno = []; for (const e of c.arestas) { e.pts = aspera(e.a, e.b, Math.min(c.id, e.v) * 1000 + Math.max(c.id, e.v) + semente); c.contorno.push(...e.pts.slice(0, -1)); }
  }
  caps.forEach((cap, n) => {
    cap.val = 10; cap.ter = 'urb'; cap.esp = 'din';
    const meus = cs.filter(c => c.dono0 === n && c !== cap), cid = [cap], esp = ['sup', 'comb', 'efe'];
    for (const e of esp) {
      const livres = meus.filter(c => c.val === 1); if (!livres.length) break;
      const m = livres.reduce((a, c) => { const d = Math.min(...cid.map(k => dist(k, c))) * (.75 + r() * .25) + (c.costa ? 25 : 0); return d > a[0] ? [d, c] : a; }, [-1])[1];
      m.val = 5; m.ter = 'urb'; m.esp = e; cid.push(m);
    }
  });
  return { semente, cs, caps: caps.map(c => c.id) };
}

/* ---------- estado ---------- */
let M = null, S = null, R = null;
let aoJuntar = null; // a tela registra aqui para a seleção acompanhar fusões
const fx = []; // efeitos visuais, consumidos pela tela
const nivel = (o, t) => Object.keys(TEC).filter(k => TEC[k].un === t && S.n[o].tec[k]).length;
const rel = (a, b) => a === b ? ALIANCA : S.st[a][b];
const emGuerra = (a, b) => a !== b && a >= 0 && b >= 0 && S.st[a][b] === GUERRA;
const amigo = (a, b) => a === b || (a >= 0 && b >= 0 && S.st[a][b] === ALIANCA);
const prov = id => S.p[id];
const doDono = o => Object.values(S.p).filter(p => p.o === o);
const NP = (o) => NACOES[o].curto;

function novoJogo({ semente, eu, dif }) {
  M = geraMundo(semente); R = sorteio(semente + 77);
  const N = NACOES.length;
  S = {
    v: 1, semente, eu, dif, t: 6, rnd: 0, prox: 1, fim: null, log: [], a: [],
    n: NACOES.map((_, i) => ({ rec: { din: 3000, sup: 1600, comb: 900, efe: 1500 }, tec: {}, pesq: null, cap: M.caps[i], vivo: true, ren: {}, perdas: 0, mortes: 0 })),
    st: Array.from({ length: N }, () => Array(N).fill(PAZ)), rel: Array.from({ length: N }, () => Array(N).fill(0)),
    desde: Array.from({ length: N }, () => Array(N).fill(0)), p: {}, ped: [],
  };
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) S.rel[i][j] = S.rel[j][i] = Math.round(R() * 60 - 35);
  for (const c of M.cs) if (!c.agua) S.p[c.id] = { id: c.id, o: c.dono0, mor: 80, gar: garMax(c), ed: { ind: c.val >= 5 ? 1 : 0, def: 0, aer: c.val === 10 ? 1 : 0, por: 0 }, fila: [], obra: null, sup: true };
  for (let n = 0; n < N; n++) {
    for (const g of componentes(M.cs, c => c.dono0 === n)) { // um porto por pedaço de território
      const c = g.map(i => M.cs[i]).filter(c => c.costa).sort((a, b) => b.val - a.val)[0]; if (c) S.p[c.id].ed.por = 1;
    }
    const meus = M.cs.filter(c => c.dono0 === n).sort((a, b) => b.val - a.val);
    cria(n, 'terra', meus[0].id, { inf: 4, arm: 2, art: 1, aa: 1 });
    for (const c of meus.slice(1, 4)) cria(n, 'terra', c.id, { inf: 3, arm: 1 });
  }
  suprimento(); renda(); visao();
  registra('Você assumiu o comando. Ninguém está em guerra, por ora.', S.n[eu].cap, 'info');
  return S;
}
const garMax = c => c.val === 10 ? 200 : c.val === 5 ? 110 : 40;
function salvar() { S.rnd = R.estado(); return JSON.stringify(S); }
function carregar(txt) {
  const d = JSON.parse(txt); if (!d || d.v !== 1 || !d.p || !Array.isArray(d.a)) throw new Error('Arquivo de jogo inválido');
  M = geraMundo(d.semente); S = d; R = sorteio(0); R.por(d.rnd); fx.length = 0; visao(); return S;
}
function registra(txt, c, tipo = 'info') { S.log.push({ t: S.t, txt, c, tipo }); if (S.log.length > 120) S.log.shift(); }

/* ---------- exércitos ---------- */
function cria(o, k, c, comp) {
  const u = {}; for (const t in comp) if (comp[t] > 0) u[t] = { n: comp[t], hp: comp[t] * UN[t].hp };
  const e = { id: S.prox++, o, k, u, c, path: [], pr: 0, de: c, eng: false }; S.a.push(e); return e;
}
const qtd = e => Object.values(e.u).reduce((s, x) => s + x.n, 0);
const vida = e => Object.values(e.u).reduce((s, x) => s + x.hp, 0);
const vidaMax = e => Object.entries(e.u).reduce((s, [t, x]) => s + x.n * UN[t].hp, 0);
const naCelula = c => S.a.filter(e => e.c === c && !e.voo);
const acha = id => S.a.find(e => e.id === id);
function poder(e, defende) {
  let a = 0, h = 0;
  for (const t in e.u) { const x = e.u[t], d = UN[t], l = nivel(e.o, t); a += x.hp / d.hp * (d.atk.s + d.atk.h + (d.k === 'mar' ? d.atk.m : 0)) / 2 * (1 + .2 * l) * (defende ? d.def : 1); h += x.hp * (1 + .15 * l); }
  return Math.sqrt(a * h);
}
function poderDefesa(c) {
  const q = M.cs[c]; let s = 0;
  for (const e of naCelula(c)) if (e.k === q.ter || e.k === 'terra' || e.k === 'mar') s += poder(e, true);
  if (q.agua) return s;
  return (s + S.p[c].gar * .5) * TERR[q.ter].def * (1 + .18 * S.p[c].ed.def);
}
const poderNacao = o => S.a.filter(e => e.o === o).reduce((s, e) => s + poder(e), 0);
function junta(e) {
  if (e.path.length || e.voo || e.eng || e.gua) return;
  for (const o of [...S.a]) if (o !== e && o.o === e.o && o.k === e.k && o.c === e.c && !o.path.length && !o.voo && !o.sep && !e.sep && !o.gua) {
    for (const t in o.u) { const x = e.u[t] || (e.u[t] = { n: 0, hp: 0 }); x.n += o.u[t].n; x.hp += o.u[t].hp; }
    S.a.splice(S.a.indexOf(o), 1); if (aoJuntar) aoJuntar(o.id, e.id);
  }
}
function unir(e) { for (const o of S.a) if (o.c === e.c && o.o === e.o && o.k === e.k) { o.sep = false; if (!o.path.length) o.gua = false; } junta(e); }
function dividir(e, comp) {
  const sai = {}; let tot = 0;
  for (const t in comp) { const k = Math.min(comp[t] | 0, e.u[t] ? e.u[t].n : 0); if (k > 0) { sai[t] = k; tot += k; } }
  if (!tot || tot >= qtd(e) || e.voo || e.path.length) return null;
  const n = cria(e.o, e.k, e.c, sai); n.de = e.de; n.eng = e.eng;
  for (const t in sai) { const x = e.u[t], f = sai[t] / x.n; n.u[t].hp = x.hp * f; x.hp *= 1 - f; x.n -= sai[t]; if (!x.n) delete e.u[t]; }
  n.sep = e.sep = true; return n;
}
function velocidade(e, para) {
  const q = M.cs[para], n = S.n[e.o]; let v = Infinity;
  for (const t in e.u) v = Math.min(v, UN[t].vel * (n.rec.comb <= 0 && UN[t].man.comb > .5 ? .5 : 1));
  if (e.k === 'terra') { if (q.agua || M.cs[e.c].agua) v = 14; else v *= TERR[q.ter].vel * (n.tec.logist ? 1.25 : 1); }
  return v;
}
// caminho mais rápido; territórios em paz são bloqueados
function rotas(e, origem) {
  const d = new Float64Array(M.cs.length).fill(Infinity), ant = new Int32Array(M.cs.length).fill(-1), feito = new Uint8Array(M.cs.length), fila = [origem];
  d[origem] = 0;
  while (fila.length) {
    let b = 0; for (let i = 1; i < fila.length; i++) if (d[fila[i]] < d[fila[b]]) b = i;
    const c = fila[b]; fila[b] = fila[fila.length - 1]; fila.pop(); if (feito[c]) continue; feito[c] = 1;
    for (const v of M.cs[c].viz) {
      const q = M.cs[v]; if (feito[v]) continue;
      if (e.k === 'mar' ? !q.agua : (!q.agua && !amigo(e.o, S.p[v].o) && !emGuerra(e.o, S.p[v].o))) continue;
      let k = dist(M.cs[c], q) / (e.k === 'terra' ? (q.agua || M.cs[c].agua ? 14 : 11 * TERR[q.ter].vel) : 22);
      if (e.k === 'terra') { if (q.agua !== M.cs[c].agua) k += 5; if (!q.agua && !amigo(e.o, S.p[v].o)) k += 5; }
      if (d[c] + k < d[v]) { d[v] = d[c] + k; ant[v] = c; fila.push(v); }
    }
  }
  return { d, ate(x) { if (d[x] === Infinity) return null; const p = []; while (x !== origem) { p.unshift(x); x = ant[x]; } return p; } };
}
function mover(e, destino) {
  if (e.k === 'ar' || e.k === 'missil') return voar(e, destino);
  const q = M.cs[destino];
  if (e.k === 'mar' && !q.agua) return { erro: 'Navios só navegam no mar. Pare ao lado da costa para bombardear.' };
  if (!q.agua && !amigo(e.o, S.p[destino].o) && !emGuerra(e.o, S.p[destino].o)) return { guerra: S.p[destino].o };
  if (destino === e.c) { if (e.path.length) { e.path = []; e.pr = 0; } return { ok: true }; }
  const p = rotas(e, e.c).ate(destino); if (!p) return { erro: 'Não há caminho até lá.' };
  if (e.path[0] !== p[0]) e.pr = 0;
  e.path = p; e.sep = false; e.gua = false; return { ok: true };
}
const posExe = e => { if (e.voo) return e.voo; const a = M.cs[e.c]; if (!e.path.length || !e.pr) return a; const b = M.cs[e.path[0]]; return { x: a.x + (b.x - a.x) * e.pr, y: a.y + (b.y - a.y) * e.pr }; };
function voar(e, destino) {
  const q = M.cs[destino], t = e.k === 'ar' ? 'air' : 'mis';
  if (e.voo) return { erro: 'Já está em voo.' };
  if (destino === e.c) return { ok: true };
  if (dist(M.cs[e.c], q) > UN[t].raio) return { erro: 'Alvo fora do raio de ação.' };
  if (S.n[e.o].rec.comb <= 0) return { erro: 'Sem combustível para decolar.' };
  const meu = !q.agua && S.p[destino].o === e.o;
  if (meu && !naCelula(destino).some(x => emGuerra(x.o, e.o))) {
    if (!S.p[destino].ed.aer) return { erro: 'Essa província não tem base aérea.' };
    e.mis = { t: destino, fase: 'muda' };
  } else {
    if (!q.agua && !meu && !emGuerra(e.o, S.p[destino].o) && !naCelula(destino).some(x => emGuerra(x.o, e.o))) return amigo(e.o, S.p[destino].o) ? { erro: 'Território aliado, sem alvo inimigo.' } : { guerra: S.p[destino].o };
    if (q.agua && !naCelula(destino).some(x => emGuerra(x.o, e.o))) return { erro: 'Nenhum alvo inimigo nesse ponto do mar.' };
    e.mis = { t: destino, fase: 'ida', base: e.c };
  }
  e.sep = false; e.voo = { x: M.cs[e.c].x, y: M.cs[e.c].y }; return { ok: true };
}
function baseProxima(e, pos) {
  const b = doDono(e.o).filter(p => p.ed.aer).sort((a, b) => dist(M.cs[a.id], pos) - dist(M.cs[b.id], pos))[0]; return b ? b.id : -1;
}
function remove(e) { const i = S.a.indexOf(e); if (i >= 0) S.a.splice(i, 1); }

/* ---------- combate ---------- */
function soma(ds, e, mult) { // dano por classe
  const n = qtd(e), ef = n <= 10 ? 1 : (10 + (n - 10) * .5) / n;
  for (const t in e.u) { const d = UN[t], f = e.u[t].hp / d.hp * (1 + .2 * nivel(e.o, t)) * ef * mult(t); for (const k in d.atk) ds[k] += d.atk[k] * f; }
}
function aplica(ds, alvos, gar, escala, autor) { // gar: província cuja guarnição também é alvo
  const tot = alvos.reduce((s, e) => s + vida(e), 0) + (gar ? gar.gar : 0); if (tot <= 0) return 0;
  let feito = 0; const G = gar ? gar.gar : 0;
  for (const e of alvos) for (const t in e.u) {
    const x = e.u[t], d = UN[t], antes = x.n, k = Math.min(x.hp, ds[d.cls] * escala * x.hp / tot / (1 + .15 * nivel(e.o, t)));
    x.hp -= k; feito += k; x.n = Math.ceil(x.hp / d.hp - 1e-6); if (x.hp < .5) x.n = 0;
    if (antes > x.n) { S.n[e.o].perdas += antes - x.n; if (autor >= 0) S.n[autor].mortes += antes - x.n; }
    if (!x.n) delete e.u[t];
  }
  if (gar) { const k = Math.min(G, ds.s * escala * G / tot); gar.gar = gar.gar - k < .5 ? 0 : gar.gar - k; feito += k; }
  for (const e of alvos) if (!Object.keys(e.u).length) remove(e);
  return feito;
}
const zero = () => ({ s: 0, h: 0, a: 0, m: 0 });
const penal = o => S.n[o].rec.din <= 0 ? .75 : 1;
const abast = e => M.cs[e.c].agua || !S.p[e.c] ? true : amigo(e.o, S.p[e.c].o) ? S.p[e.c].sup : e.corte !== true;
function batalhas() {
  const porC = new Map();
  for (const e of S.a) { e.eng = false; if (!e.voo && e.k !== 'missil' && !(e.path.length && e.pr > .3)) { const l = porC.get(e.c); l ? l.push(e) : porC.set(e.c, [e]); } }
  S.bat = [];
  for (const [c, l] of porC) {
    const q = M.cs[c], p = q.agua ? null : S.p[c], donos = [...new Set(l.map(e => e.o))];
    const def = p ? p.o : l[0].o;
    const atac = donos.filter(o => emGuerra(o, def) || donos.some(k => emGuerra(o, k)));
    if (!atac.some(o => emGuerra(o, def))) { if (!atac.length) continue; }
    const danos = [];
    for (const o of new Set([...atac, ...(p ? [def] : [])])) {
      const ds = zero(), local = p && amigo(o, def);
      for (const e of l) if (e.o === o) {
        const emb = q.agua && e.k === 'terra' ? .2 : 1, desemb = !q.agua && M.cs[e.de].agua && !local ? .65 : 1;
        soma(ds, e, t => (local ? UN[t].def : 1) * emb * desemb * (abast(e) ? 1 : .5) * penal(o));
      }
      if (o === def && p) { ds.s += p.gar / 20 * 4; ds.h += p.gar / 20 * 2.4; }
      const alvos = l.filter(e => emGuerra(o, e.o)), g = p && emGuerra(o, def) && p.gar > 0 ? p : null;
      if (!alvos.length && !g) continue;
      const cob = p && !local ? 1 / (TERR[q.ter].def * (1 + .18 * p.ed.def)) : 1;
      danos.push([ds, alvos, g, .27 * cob, o]);
    }
    if (!danos.length) continue;
    for (const d of danos) { for (const e of d[1]) e.eng = true; for (const e of l) if (e.o === d[4]) e.eng = true; }
    for (const d of danos) aplica(...d);
    S.bat.push(c); fx.push({ tipo: 'luta', c, t: 0 });
    if (p && def === S.eu && !p.avis) { p.avis = true; registra(`${q.nome} está sob ataque de ${donos.filter(o => emGuerra(o, def)).map(NP).join(', ') || 'inimigos'}!`, c, 'perigo'); }
  }
  for (const id in S.p) if (S.p[id].avis && !S.bat.includes(+id)) S.p[id].avis = false;
}
function bombardeios() {
  for (const e of [...S.a]) {
    if (e.eng || e.path.length || e.voo || !S.a.includes(e)) continue;
    const ts = Object.keys(e.u).filter(t => UN[t].alc); if (!ts.length || (M.cs[e.c].agua && e.k === 'terra')) continue;
    let alvo = -1, mv = 0;
    for (const v of M.cs[e.c].viz) {
      let s = naCelula(v).filter(x => emGuerra(x.o, e.o)).reduce((a, x) => a + vida(x), 0); if (!M.cs[v].agua && emGuerra(S.p[v].o, e.o)) s += S.p[v].gar * .5;
      if (s > mv) { mv = s; alvo = v; }
    }
    if (alvo < 0) continue;
    const ds = zero(); for (const t of ts) for (const k in ds) ds[k] += UN[t].atk[k] * e.u[t].hp / UN[t].hp * (1 + .2 * nivel(e.o, t));
    const p = S.p[alvo], cob = p ? 1 / (1 + .18 * p.ed.def) : 1;
    aplica(ds, naCelula(alvo).filter(x => emGuerra(x.o, e.o)), p && emGuerra(p.o, e.o) ? p : null, .16 * cob * (abast(e) ? 1 : .5), e.o);
    fx.push({ tipo: 'tiro', de: e.c, c: alvo, t: 0 });
  }
}
function impacto(e) {
  const c = e.mis.t, alvos = naCelula(c).filter(x => emGuerra(x.o, e.o)), p = S.p[c], g = p && emGuerra(p.o, e.o) ? p : null;
  const aaN = alvos.reduce((s, x) => s + (x.u.aa ? x.u.aa.n * (1 + .5 * nivel(x.o, 'aa')) : 0), 0);
  if (e.k === 'missil') {
    const n = e.u.mis.n; let passou = 0; for (let i = 0; i < n; i++) if (R() > Math.min(.75, aaN * .2)) passou++;
    fx.push({ tipo: 'boom', c, t: 0, g: 1 }); remove(e);
    if (passou) { const ds = zero(); for (const k in ds) ds[k] = UN.mis.atk[k] * passou; aplica(ds, alvos, g, 1, e.o); if (g) { g.mor = Math.max(5, g.mor - 12 * passou); for (const b of ['def', 'ind']) if (g.ed[b] && R() < .4) g.ed[b]--; } }
    if (e.o === S.eu || (g && g.o === S.eu)) registra(passou ? `${passou} de ${n} míssil(eis) atingiram ${M.cs[c].nome}.` : `Míssil interceptado sobre ${M.cs[c].nome}.`, c, g && g.o === S.eu ? 'perigo' : 'info');
    return;
  }
  const volta = zero(); for (const x of alvos) soma(volta, x, () => 1);
  const ds = zero(); soma(ds, e, () => penal(e.o));
  aplica(ds, alvos, g, 1.1 / (p ? 1 + .1 * p.ed.def : 1), e.o); fx.push({ tipo: 'boom', c, t: 0, g: .6 });
  aplica({ s: 0, h: 0, a: volta.a, m: 0 }, [e], null, .5, g ? g.o : alvos[0] ? alvos[0].o : -1);
  if (S.a.includes(e)) e.mis.fase = 'volta'; else if (e.o === S.eu) registra(`Esquadrilha perdida sobre ${M.cs[c].nome}.`, c, 'perigo');
}

/* ---------- conquista e política ---------- */
function conquista(e) {
  const p = S.p[e.c], ant = p.o; if (ant === e.o) return;
  // território de aliado recuperado volta ao aliado apenas se ele ainda estiver vivo e for o dono original
  const orig = M.cs[e.c].dono0, novo = orig !== e.o && amigo(orig, e.o) && S.n[orig].vivo ? orig : e.o;
  p.o = novo; p.mor = orig === novo ? 60 : 30; p.fila = []; p.obra = null; p.gar = garMax(M.cs[e.c]) * .15; p.avis = false;
  for (const b in p.ed) if (p.ed[b] && b !== 'por' && b !== 'aer') p.ed[b]--;
  for (const x of naCelula(e.c)) if ((x.k === 'ar' || x.k === 'missil') && !amigo(x.o, novo)) { const b = x.k === 'ar' ? baseProxima(x, M.cs[e.c]) : -1; if (b >= 0) { x.voo = { x: M.cs[x.c].x, y: M.cs[x.c].y }; x.mis = { t: b, fase: 'muda' }; } else remove(x); }
  const q = M.cs[e.c];
  if (novo === S.eu) registra(`${q.nome} conquistada.`, e.c, 'bom'); else if (ant === S.eu) registra(`Perdemos ${q.nome} para ${NP(novo)}.`, e.c, 'perigo');
  const N = S.n[ant];
  if (N.cap === e.c) {
    const saque = Math.round(N.rec.din * .5); N.rec.din -= saque; S.n[novo].rec.din += saque;
    const nova = doDono(ant).sort((a, b) => M.cs[b.id].val - M.cs[a.id].val)[0]; if (nova) N.cap = nova.id;
    registra(`A capital de ${NP(ant)} caiu nas mãos de ${NP(novo)}!`, e.c, ant === S.eu ? 'perigo' : 'info');
  }
  if (!doDono(ant).length) {
    N.vivo = false; S.a = S.a.filter(x => x.o !== ant); registra(`${NACOES[ant].nome} deixou de existir.`, e.c, 'info');
    for (let i = 0; i < NACOES.length; i++) S.st[ant][i] = S.st[i][ant] = PAZ;
  }
  suprimento(); renda(); visao(); fimDeJogo();
}
const influencia = o => { let t = 0, m = 0; for (const id in S.p) { const v = M.cs[id].val; t += v; if (S.p[id].o === o) m += v; } return m / t; };
function fimDeJogo() {
  if (S.fim) return;
  if (!S.n[S.eu].vivo) S.fim = { venceu: false, quem: -1 };
  else for (let o = 0; o < NACOES.length; o++) if (influencia(o) >= META) S.fim = { venceu: o === S.eu, quem: o };
}
function opina(a, b, d) { S.rel[a][b] = S.rel[b][a] = Math.max(-100, Math.min(100, S.rel[a][b] + d)); }
function declaraGuerra(a, b, cadeia) {
  if (a === b || S.st[a][b] === GUERRA || !S.n[a].vivo || !S.n[b].vivo) return;
  const traicao = S.st[a][b] === ALIANCA;
  S.st[a][b] = S.st[b][a] = GUERRA; S.desde[a][b] = S.desde[b][a] = S.t; opina(a, b, -60);
  registra(`${NACOES[a].nome} declarou guerra a ${NACOES[b].nome}.`, S.n[a].cap, b === S.eu ? 'perigo' : 'info');
  if (!cadeia) {
    for (let i = 0; i < NACOES.length; i++) if (i !== a && i !== b && S.n[i].vivo) {
      opina(a, i, traicao ? -25 : -8);
      if (S.st[i][b] === ALIANCA && S.st[i][a] !== ALIANCA) declaraGuerra(i, a, true);
      else if (S.st[i][b] === ALIANCA) { S.st[i][a] = S.st[a][i] = PAZ; }
    }
  }
  S.ped = S.ped.filter(x => !(x.de === a && b === S.eu)); repatria(); suprimento(); visao();
}
function fazPaz(a, b) {
  S.st[a][b] = S.st[b][a] = PAZ; S.desde[a][b] = S.desde[b][a] = S.t; opina(a, b, 20); repatria(); suprimento(); visao();
  registra(`${NACOES[a].nome} e ${NACOES[b].nome} assinaram a paz.`, S.n[a].cap, 'info');
}
function fazAlianca(a, b) { S.st[a][b] = S.st[b][a] = ALIANCA; S.desde[a][b] = S.desde[b][a] = S.t; opina(a, b, 15); registra(`${NACOES[a].nome} e ${NACOES[b].nome} agora são aliados.`, S.n[a].cap, 'info'); suprimento(); visao(); }
function rompeAlianca(a, b) { S.st[a][b] = S.st[b][a] = PAZ; S.desde[a][b] = S.desde[b][a] = S.t; opina(a, b, -25); registra(`A aliança entre ${NP(a)} e ${NP(b)} acabou.`, S.n[a].cap, 'info'); repatria(); suprimento(); visao(); }
function repatria() { // tropas em território onde não podem mais estar voltam para casa
  for (const e of [...S.a]) if (e.k === 'terra') {
    const p = S.p[e.c];
    if (p && !amigo(e.o, p.o) && !emGuerra(e.o, p.o)) { const c = doDono(e.o).sort((a, b) => dist(M.cs[a.id], M.cs[e.c]) - dist(M.cs[b.id], M.cs[e.c]))[0]; if (!c) { remove(e); continue; } e.c = e.de = c.id; e.path = []; e.pr = 0; e.eng = false; }
    else if (e.path.some(c => S.p[c] && !amigo(e.o, S.p[c].o) && !emGuerra(e.o, S.p[c].o))) { e.path = []; e.pr = 0; }
  } else if (e.mis && e.mis.fase === 'ida' && S.p[e.mis.t] && !emGuerra(e.o, S.p[e.mis.t].o)) { if (e.k === 'missil') remove(e); else e.mis.fase = 'volta'; }
}
// respostas da IA às propostas do jogador
function aceitaPaz(ia, outro) {
  const dias = (S.t - S.desde[ia][outro]) / 24, raz = poderNacao(ia) / (poderNacao(outro) + 1);
  return dias >= 2 && dias * .12 + (1.1 - raz) + guerras(ia).length * .15 - .25 > 0;
}
function aceitaAlianca(ia, outro) { return S.rel[ia][outro] >= 55 || (S.rel[ia][outro] >= 30 && guerras(ia).some(g => emGuerra(g, outro))); }
const guerras = o => NACOES.map((_, i) => i).filter(i => i !== o && S.st[o][i] === GUERRA);
function presente(de, para) { const r = S.n[de].rec; if (r.din < 1000) return false; r.din -= 1000; S.n[para].rec.din += 1000; opina(de, para, 14); return true; }

/* ---------- economia ---------- */
function suprimento() {
  for (let o = 0; o < NACOES.length; o++) {
    if (!S.n[o].vivo) continue;
    const ok = new Set([S.n[o].cap]), fila = [S.n[o].cap]; let mar = false;
    const expande = () => { while (fila.length) { const c = fila.pop(); if (S.p[c].ed.por) mar = true; for (const v of M.cs[c].viz) if (S.p[v] && !ok.has(v) && amigo(o, S.p[v].o)) { ok.add(v); fila.push(v); } } };
    expande();
    if (mar) { for (const p of doDono(o)) if (p.ed.por && !ok.has(p.id)) { ok.add(p.id); fila.push(p.id); } expande(); }
    for (const p of doDono(o)) p.sup = ok.has(p.id);
    // tropa em solo inimigo: abastecida se encostar em província própria ligada à capital (ou no mar)
    for (const e of S.a) if (e.o === o && S.p[e.c] && !amigo(o, S.p[e.c].o)) e.corte = !M.cs[e.c].viz.some(v => M.cs[v].agua || (ok.has(v)));
  }
}
function producao(p) {
  const c = M.cs[p.id], n = S.n[p.o], f = (.3 + .7 * p.mor / 100) * (1 + .35 * p.ed.ind) * (1 + (n.tec.econ1 ? .15 : 0) + (n.tec.econ2 ? .15 : 0)) * (p.sup ? 1 : .25) * (c.val >= 5 ? 2.2 : 1) * (p.o === S.eu ? 1 : DIFIC[S.dif].prod);
  const r = { din: 5 * f, sup: 1.2 * f, comb: .8 * f, efe: 1.5 * f }; r[c.esp] += { din: 8, sup: 7, comb: 5, efe: 6 }[c.esp] * f; return r;
}
function renda() {
  S.n.forEach((n, o) => {
    const g = { din: 0, sup: 0, comb: 0, efe: 0 }; for (const p of doDono(o)) { const r = producao(p); for (const k in g) g[k] += r[k]; }
    const m = { din: 0, comb: 0 }; for (const e of S.a) if (e.o === o) for (const t in e.u) { m.din += UN[t].man.din * e.u[t].n; m.comb += UN[t].man.comb * e.u[t].n; }
    n.ren = { ...g, din: g.din - m.din, comb: g.comb - m.comb }; n.bruto = g.din; n.man = m.din;
  });
}
const pode = (o, custo) => Object.keys(custo).every(k => S.n[o].rec[k] >= custo[k]);
const paga = (o, custo, s = 1) => { for (const k in custo) S.n[o].rec[k] -= custo[k] * s; };
function impedeUnidade(p, t) {
  const d = UN[t], n = S.n[p.o];
  if (d.tec && !n.tec[d.tec]) return `Pesquise “${TEC[d.tec].nome}”`;
  if (d.pred && p.ed[d.pred[0]] < d.pred[1]) return `Requer ${ED[d.pred[0]].nome}`;
  if (!p.sup) return 'Província sem suprimento';
  if (p.fila.length >= 5) return 'Fila cheia';
  if (!pode(p.o, d.custo)) return 'Recursos insuficientes';
  return '';
}
function treina(p, t) { const m = impedeUnidade(p, t); if (m) return { erro: m }; paga(p.o, UN[t].custo); p.fila.push({ t, r: UN[t].h / (1 + .15 * p.ed.ind) }); return { ok: true }; }
function cancelaTreino(p, i) { const f = p.fila[i]; if (!f) return; p.fila.splice(i, 1); paga(p.o, UN[f.t].custo, -1); }
const custoEd = (p, b) => { const k = p.ed[b] + 1, o = {}; for (const r in ED[b].custo) o[r] = Math.round(ED[b].custo[r] * (1 + .6 * (k - 1))); return o; };
function impedeObra(p, b) {
  if (ED[b].costa && !M.cs[p.id].costa) return 'Só no litoral'; if (p.ed[b] >= ED[b].max) return 'Nível máximo';
  if (p.obra) return 'Já há uma obra em andamento'; if (!p.sup) return 'Província sem suprimento'; if (!pode(p.o, custoEd(p, b))) return 'Recursos insuficientes'; return '';
}
function constroi(p, b) { const m = impedeObra(p, b); if (m) return { erro: m }; paga(p.o, custoEd(p, b)); p.obra = { b, r: ED[b].h }; return { ok: true }; }
const MERCADO = { lote: 500, venda: { sup: .3, comb: .4, efe: .15 }, compra: { sup: 1, comb: 1.3, efe: .8 } };
function negocia(o, k, sentido) { // sentido: 1 compra, -1 vende um lote
  const r = S.n[o].rec, v = MERCADO.lote * MERCADO[sentido > 0 ? 'compra' : 'venda'][k];
  if (sentido > 0 ? r.din < v : r[k] < MERCADO.lote) return { erro: 'Recursos insuficientes' };
  r.din -= sentido * v; r[k] += sentido * MERCADO.lote; return { ok: true };
}
function impedePesquisa(o, t) {
  const n = S.n[o], d = TEC[t]; if (n.tec[t]) return 'Concluída'; if (n.pesq) return 'Laboratório ocupado';
  const f = (d.req || []).filter(r => !n.tec[r]); if (f.length) return 'Requer ' + f.map(r => TEC[r].nome).join(' e '); if (n.rec.din < d.custo) return 'Dinheiro insuficiente'; return '';
}
function pesquisa(o, t) { const m = impedePesquisa(o, t); if (m) return { erro: m }; S.n[o].rec.din -= TEC[t].custo; S.n[o].pesq = { t, r: TEC[t].h }; return { ok: true }; }

/* ---------- visão ---------- */
let vis = new Set();
function visao() {
  vis = new Set(); const fora = S.n[S.eu].tec.intel ? 2 : 1;
  const abre = c => { let f = [c]; vis.add(c); for (let i = 0; i < fora; i++) { const g = []; for (const x of f) for (const v of M.cs[x].viz) { vis.add(v); g.push(v); } f = g; } };
  for (const id in S.p) if (amigo(S.eu, S.p[id].o)) abre(+id);
  for (const e of S.a) if (amigo(S.eu, e.o) && !e.voo) abre(e.c);
}
const visivel = e => amigo(S.eu, e.o) || (e.voo ? emGuerra(S.eu, e.o) && e.mis && vis.has(e.mis.t) : vis.has(e.c));

/* ---------- passo do tempo ---------- */
function chega(e) {
  const ant = e.c; e.c = e.path.shift(); e.de = ant; e.pr = 0;
  const p = S.p[e.c]; if (p && emGuerra(p.o, e.o)) e.corte = !M.cs[e.c].viz.some(v => M.cs[v].agua || (S.p[v] && amigo(e.o, S.p[v].o) && S.p[v].sup));
  if (temInimigo(e)) e.eng = true; else if (p && emGuerra(p.o, e.o)) conquista(e);
  if (amigo(S.eu, e.o)) visao();
  if (!e.path.length) junta(e);
}
const temInimigo = e => naCelula(e.c).some(x => x.k !== 'ar' && x.k !== 'missil' && emGuerra(x.o, e.o)) || (S.p[e.c] && emGuerra(S.p[e.c].o, e.o) && S.p[e.c].gar > 0);
function anda(dt) {
  for (const e of [...S.a]) {
    if (!S.a.includes(e)) continue;
    if (e.voo) {
      const volta = e.mis.fase === 'volta';
      if (volta && !(S.p[e.mis.base] && S.p[e.mis.base].o === e.o)) { const b = baseProxima(e, e.voo); if (b < 0) { remove(e); continue; } e.mis.base = b; }
      const al = M.cs[volta ? e.mis.base : e.mis.t], d = dist(e.voo, al), v = UN[e.k === 'ar' ? 'air' : 'mis'].vel * dt;
      if (d > v) { e.voo.x += (al.x - e.voo.x) * v / d; e.voo.y += (al.y - e.voo.y) * v / d; continue; }
      if (e.mis.fase === 'ida') { e.voo.x = al.x; e.voo.y = al.y; impacto(e); continue; }
      if (S.p[al.id].o !== e.o) { const b = baseProxima(e, e.voo); if (b < 0) remove(e); else { e.mis.fase = 'volta'; e.mis.base = b; } continue; }
      const m = e.mis; e.c = e.de = al.id; e.voo = null; e.mis = null; junta(e);
      if (m.fase === 'volta' && S.a.includes(e) && vida(e) > vidaMax(e) * .5) { // repete a missão enquanto houver tropa inimiga no alvo
        if (naCelula(m.t).some(x => emGuerra(x.o, e.o)) && (e.o !== S.eu || vis.has(m.t))) voar(e, m.t);
      }
      continue;
    }
    if (!e.path.length) { if (S.p[e.c] && emGuerra(S.p[e.c].o, e.o) && e.k === 'terra' && !temInimigo(e)) { conquista(e); if (S.a.includes(e)) junta(e); } continue; }
    const prox = e.path[0], q = S.p[prox];
    if (q && !amigo(e.o, q.o) && !emGuerra(e.o, q.o)) { e.path = []; e.pr = 0; continue; }
    if (temInimigo(e) && e.k === 'terra' && q && !amigo(e.o, q.o)) { e.pr = 0; continue; } // engajado: só recua para terreno amigo
    if (!e.pr && S.p[e.c] && emGuerra(S.p[e.c].o, e.o) && e.k === 'terra' && !temInimigo(e)) conquista(e);
    e.pr += velocidade(e, prox) * dt / dist(M.cs[e.c], M.cs[prox]);
    for (const x of S.a) if (x.path[0] === e.c && x.c === prox && emGuerra(x.o, e.o) && x.k === e.k && x.pr + e.pr >= 1) { const r = x.pr < e.pr ? x : e; r.path = []; r.pr = 0; }
    if (e.path.length && e.pr >= 1) chega(e);
  }
}
function saidaMar(p) { return M.cs[p.id].viz.filter(v => M.cs[v].agua).sort((a, b) => naCelula(a).some(x => emGuerra(x.o, p.o)) - naCelula(b).some(x => emGuerra(x.o, p.o)))[0]; }
function hora() {
  batalhas(); bombardeios(); suprimento(); renda();
  S.n.forEach((n, o) => {
    if (!n.vivo) return;
    for (const k in n.rec) n.rec[k] = Math.max(0, n.rec[k] + n.ren[k]);
    if (n.pesq && --n.pesq.r <= 0) { n.tec[n.pesq.t] = true; if (o === S.eu) registra(`Pesquisa concluída: ${TEC[n.pesq.t].nome}.`, n.cap, 'bom'); n.pesq = null; }
  });
  for (const id in S.p) {
    const p = S.p[id], c = M.cs[id], luta = S.bat.includes(+id);
    const alvo = (p.sup ? 85 : 40) - (S.n[p.o].rec.din <= 0 ? 25 : 0) - (luta ? 20 : 0); p.mor += Math.sign(alvo - p.mor) * Math.min(.6, Math.abs(alvo - p.mor));
    if (!luta) p.gar = Math.min(garMax(c), p.gar + garMax(c) * .02);
    if (luta) continue;
    if (p.obra && --p.obra.r <= 0) { p.ed[p.obra.b]++; if (p.o === S.eu) registra(`Obra concluída em ${c.nome}: ${ED[p.obra.b].nome}.`, +id, 'bom'); p.obra = null; }
    if (p.fila.length && p.sup && --p.fila[0].r <= 0) {
      const t = p.fila.shift().t, k = UN[t].k, e = cria(p.o, k, k === 'mar' ? saidaMar(p) : +id, { [t]: 1 });
      const o = S.a.find(x => x !== e && x.o === e.o && x.k === k && x.c === e.c && !x.path.length && !x.voo && !x.gua && !x.eng);
      if (o) { const sep = o.sep; o.sep = false; junta(o); if (sep && S.a.includes(o)) o.sep = true; }
      if (p.o === S.eu) registra(`Nova unidade em ${c.nome}: ${UN[t].nome}.`, +id, 'bom');
    }
  }
  for (const e of S.a) if (!e.eng && !e.voo && (M.cs[e.c].agua ? e.k === 'mar' : amigo(e.o, S.p[e.c].o) && S.p[e.c].sup)) for (const t in e.u) { const x = e.u[t]; x.hp = Math.min(x.n * UN[t].hp, x.hp + x.n * UN[t].hp * (e.path.length ? .004 : .015)); }
  for (const e of S.a) if (S.p[e.c] && !amigo(e.o, S.p[e.c].o) && e.corte && !e.voo) for (const t in e.u) { const x = e.u[t]; x.hp = Math.max(x.n * UN[t].hp * .35, x.hp * .99); }
  if (S.t % 24 < 1) for (let i = 0; i < NACOES.length; i++) for (let j = i + 1; j < NACOES.length; j++) if (S.n[i].vivo && S.n[j].vivo) {
    let d = S.st[i][j] === ALIANCA ? 1.5 : -Math.sign(S.rel[i][j]) * .5; if (S.st[i][j] !== GUERRA && guerras(i).some(g => emGuerra(g, j))) d += 3; opina(i, j, d);
  }
  if (typeof iaHora === 'function') iaHora();
  visao(); fimDeJogo();
}
function passo(dt) { // dt em horas
  while (dt > 1e-9 && !S.fim) { const atehora = Math.floor(S.t + 1e-9) + 1 - S.t, d = Math.min(dt, .1, atehora); anda(d); S.t += d; dt -= d; if (atehora - d < 1e-9) { S.t = Math.round(S.t); hora(); } }
}
