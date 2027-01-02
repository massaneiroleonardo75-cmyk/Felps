'use strict';
/* IA das nações adversárias. Cada nação pensa a cada 4 horas, em horários diferentes. */
function iaHora() {
  for (let o = 0; o < NACOES.length; o++) {
    if (!S.n[o].vivo || (o === S.eu && !S.auto)) continue;
    const h = Math.round(S.t); if ((h + o) % 4 === 0) { iaEconomia(o); iaTropas(o); }
    if ((h + o * 5) % 24 === 0) iaDiplomacia(o);
  }
}
const sorteia = l => l[Math.floor(R() * l.length)];
function iaEconomia(o) {
  const n = S.n[o], ps = doDono(o).filter(p => p.sup), g = guerras(o), reserva = g.length ? 200 : 700;
  for (const k of ['sup', 'comb', 'efe']) if (n.rec[k] > 3000) negocia(o, k, -1);
  if (!n.pesq) {
    const pref = ['econ1', 'inf1', 'logist', 'aviacao', 'arm1', 'marinha', 'art1', 'aa1', 'inf2', 'arm2', 'econ2', 'air1', 'misseis', 'nav1'];
    const ok = pref.filter(t => !impedePesquisa(o, t)).slice(0, 4); if (ok.length && n.rec.din > TEC[ok[0]].custo + reserva) pesquisa(o, sorteia(ok));
  }
  const obras = ps.filter(p => p.obra).length;
  if (obras < 2 && n.rec.din > 1400 + reserva) {
    const cid = ps.filter(p => M.cs[p.id].val >= 5 && !impedeObra(p, 'ind')), fro = ps.filter(p => fronteira(p.id, o) && M.cs[p.id].val >= 5 && !impedeObra(p, 'def'));
    if (cid.length) constroi(sorteia(cid), 'ind'); else if (fro.length) constroi(sorteia(fro), 'def');
  }
  let filas = ps.reduce((s, p) => s + p.fila.length, 0);
  const teto = n.bruto * (g.length ? .7 : .48);
  for (let i = 0; i < 4 && filas < 8 && n.man + filas * 2 < teto; i++) {
    const t = iaEscolhe(o), cand = ps.filter(p => p.fila.length < 2 && !S.bat.includes(p.id) && !impedeUnidade(p, t)); if (!cand.length || n.rec.din < UN[t].custo.din + reserva * .5) continue;
    cand.sort((a, b) => (M.cs[b.id].val + 3 * b.ed.ind) - (M.cs[a.id].val + 3 * a.ed.ind)); treina(cand[Math.floor(R() * Math.min(3, cand.length))], t); filas++;
  }
}
function iaEscolhe(o) {
  const tem = {}; for (const e of S.a) if (e.o === o) for (const t in e.u) tem[t] = (tem[t] || 0) + e.u[t].n;
  const inimAr = guerras(o).some(g => S.n[g].tec.aviacao), tec = S.n[o].tec;
  const quer = { inf: 10, arm: 6, art: 3, aa: inimAr ? 3 : 1, air: tec.aviacao ? 3 : 0, nav: tec.marinha ? 2 : 0, mis: tec.misseis ? 1 : 0 };
  return Object.keys(quer).filter(t => quer[t]).map(t => [(tem[t] || 0) / quer[t] + R() * .4, t]).sort((a, b) => a[0] - b[0])[0][1];
}
const fronteira = (c, o) => M.cs[c].viz.some(v => S.p[v] && !amigo(o, S.p[v].o));
function ameaca(c, o) { let s = 0; for (const v of M.cs[c].viz) for (const e of naCelula(v)) if (emGuerra(e.o, o)) s += poder(e); return s; }
function iaTropas(o) {
  const g = guerras(o), cap = S.n[o].cap, meus = S.a.filter(e => e.o === o), ps = doDono(o);
  for (const e of meus) {
    if (!S.a.includes(e) || e.gua || e.voo) continue;
    if (e.k === 'ar' || e.k === 'missil') { iaVoo(e, g); continue; }
    if (e.k === 'mar') { if (!e.path.length) iaMar(e, g, cap); continue; }
    if (e.eng) { // recua se a luta estiver perdida
      if (S.p[e.c] && S.p[e.c].o !== o && !e.path.length && poderDefesa(e.c) - poder(e, true) > poder(e) * 2.6) { const v = M.cs[e.c].viz.find(x => S.p[x] && amigo(o, S.p[x].o)); if (v !== undefined) mover(e, v); }
      continue;
    }
    if (e.path.length) continue;
    if (e.c === cap && !S.a.some(x => x.o === o && x.gua && x.c === cap) && e.u.inf && e.u.inf.n > 2) { const d = dividir(e, { inf: 2 }); if (d) { d.gua = true; d.sep = e.sep = false; } }
    const rt = rotas(e, e.c);
    if (g.length) {
      if (vida(e) < vidaMax(e) * .55 && S.p[e.c] && S.p[e.c].o === o && !ameaca(e.c, o)) continue; // recompõe
      let melhor = null, mn = 0; const pw = poder(e);
      for (const id in S.p) {
        const c = +id, q = S.p[id]; if (!emGuerra(q.o, o) || rt.d[c] === Infinity) continue;
        const reforco = meus.reduce((s, x) => x !== e && x.k === 'terra' && (x.path.at(-1) === c || x.c === c) ? s + poder(x) : s, 0);
        const d = poderDefesa(c) + 4, raz = (pw + reforco) / d; if (raz < 1.3) continue;
        const nota = (M.cs[c].val + 3 + (M.cs[c].dono0 === o ? 4 : 0)) * Math.min(2, raz) / (rt.d[c] + 10) / (1 + reforco / (d * 2)); if (nota > mn) { mn = nota; melhor = c; }
      }
      if (melhor !== null) { mover(e, melhor); continue; }
    }
    let m = null, mn = -1e9; // posição defensiva
    for (const p of ps) {
      if (rt.d[p.id] === Infinity || (!fronteira(p.id, o) && p.id !== cap)) continue;
      const la = meus.reduce((s, x) => x !== e && x.k === 'terra' && (x.path.at(-1) ?? x.c) === p.id ? s + poder(x) : s, 0), am = ameaca(p.id, o);
      const hostil = M.cs[p.id].viz.some(v => S.p[v] && emGuerra(S.p[v].o, o));
      const nota = am * .4 + M.cs[p.id].val * 3 + (hostil ? 25 : 0) - rt.d[p.id] * .6 - (g.length ? Math.max(0, la - am) * .1 : la * .6); if (nota > mn) { mn = nota; m = p.id; }
    }
    if (m !== null && m !== e.c) mover(e, m);
  }
}
function iaVoo(e, g) {
  if (!g.length) return; const raio = UN[e.k === 'ar' ? 'air' : 'mis'].raio; if (e.k === 'ar' && vida(e) < vidaMax(e) * .7) return;
  let m = null, mn = e.k === 'ar' ? 15 : 90;
  for (const x of S.a) if (!x.voo && emGuerra(x.o, e.o) && x.k !== 'ar' && x.k !== 'missil' && dist(M.cs[x.c], M.cs[e.c]) < raio) { const aa = x.u.aa ? x.u.aa.n : 0, s = vida(x) / (1 + aa * (e.k === 'ar' ? .8 : .3)) * (x.eng ? 1.5 : 1); if (s > mn) { mn = s; m = x.c; } }
  if (m !== null) mover(e, m);
}
function iaMar(e, g, cap) {
  const rt = rotas(e, e.c); let m = null, mn = 0;
  for (const c of M.cs) if (c.agua && rt.d[c.id] < 120) {
    let s = 0; const ini = naCelula(c.id).filter(x => emGuerra(x.o, e.o)).reduce((a, x) => a + poder(x), 0);
    if (ini > poder(e) * 1.1) continue; if (ini) s += 30;
    for (const v of c.viz) if (S.p[v] && emGuerra(S.p[v].o, e.o)) s += 2 + M.cs[v].val + naCelula(v).length * 4;
    s /= rt.d[c.id] + 15; if (s > mn) { mn = s; m = c.id; }
  }
  if (m !== null && m !== e.c) mover(e, m);
}
function iaDiplomacia(o) {
  const ag = NACOES[o].perfil * DIFIC[S.dif].agr, pw = poderNacao(o), g = guerras(o), dia = S.t / 24;
  for (const x of g) { // busca paz
    if (!aceitaPaz(o, x) || R() > .35) continue;
    if (x === S.eu && !S.auto) { if (!S.ped.some(p => p.de === o)) { S.ped.push({ de: o, tipo: 'paz', t: S.t }); registra(`${NACOES[o].nome} propõe paz. Responda em Diplomacia.`, S.n[o].cap, 'info'); } } else if (aceitaPaz(x, o)) fazPaz(o, x);
  }
  for (let x = 0; x < NACOES.length; x++) {
    if (x === o || !S.n[x].vivo || S.st[o][x] !== PAZ) continue;
    if (x !== S.eu && aceitaAlianca(o, x) && aceitaAlianca(x, o) && !guerras(o).some(k => S.st[k][x] === ALIANCA) && S.st[o].filter(k => k === ALIANCA).length < 1 && S.st[x].filter(k => k === ALIANCA).length < 1) { fazAlianca(o, x); return; }
    if (x === S.eu && aceitaAlianca(o, x) && R() < .2 && !S.ped.some(p => p.de === o)) { S.ped.push({ de: o, tipo: 'alianca', t: S.t }); registra(`${NACOES[o].nome} oferece uma aliança.`, S.n[o].cap, 'info'); }
  }
  for (const x of NACOES.keys()) if (S.st[o][x] === ALIANCA && S.rel[o][x] < 10) rompeAlianca(o, x);
  if (g.length >= 2 || dia < 4) return;
  const viz = new Set(); for (const p of doDono(o)) for (const v of M.cs[p.id].viz) if (S.p[v] && S.p[v].o !== o) viz.add(S.p[v].o);
  let m = null, mn = .7;
  for (let x = 0; x < NACOES.length; x++) {
    if (x === o || !S.n[x].vivo || S.st[o][x] !== PAZ || S.t - S.desde[o][x] < 96) continue;
    const raz = pw / (poderNacao(x) + 1), lider = Math.max(0, influencia(x) - .25) * 3;
    const nota = (raz - .8) * .6 * ag - S.rel[o][x] / 120 + (viz.has(x) ? .25 : -.2) + lider + Math.min(.35, dia * .008) - g.length * .35 - guerras(x).length * (.6 / DIFIC[S.dif].agr) + R() * .3; if (nota > mn && raz > .75) { mn = nota; m = x; }
  }
  if (m !== null) declaraGuerra(o, m);
}
