const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const src = ['motor.js', 'ia.js'].map(f => fs.readFileSync(path.join(__dirname, '../src', f), 'utf8')).join('\n');
const novo = (semente = 7, eu = 1) => { const g = new Function(src + ';return { novoJogo, passo, salvar, carregar, mover, dividir, junta, cria, rotas, declaraGuerra, fazPaz, treina, negocia, suprimento, influencia, doDono, amigo, conquista, qtd, naCelula, NACOES, UN, get S() { return S }, get M() { return M } }')(); g.novoJogo({ semente, eu, dif: 'normal' }); return g; };
const limpa = g => { g.S.a.length = 0; };
const par = g => { for (const c of g.M.cs) if (!c.agua) for (const v of c.viz) if (g.S.p[v] && g.S.p[v].o !== g.S.p[c.id].o) return [c.id, v]; };

test('mundo é determinístico e equilibrado', () => {
  for (const s of [1, 7, 42, 999]) { const a = novo(s), b = novo(s); assert.deepEqual(a.M.cs.map(c => c.nome + c.dono0), b.M.cs.map(c => c.nome + c.dono0)); const t = a.NACOES.map((_, o) => a.doDono(o).length); assert.ok(Math.max(...t) - Math.min(...t) <= 8, t.join()); assert.ok(a.doDono(0).every(p => p.sup)); }
});
test('não entra em território em paz; com guerra, conquista', () => {
  const g = novo(); limpa(g); const [a, b] = par(g), o = g.S.p[a].o, d = g.S.p[b].o, e = g.cria(o, 'terra', a, { inf: 8, arm: 8 });
  assert.equal(g.mover(e, b).guerra, d); g.declaraGuerra(o, d); assert.ok(g.mover(e, b).ok);
  for (let i = 0; i < 60 && g.S.p[b].o === d; i++) { for (const x of [...g.S.a]) if (x !== e) g.S.a.splice(g.S.a.indexOf(x), 1); g.passo(1); } assert.equal(g.S.p[b].o, o);
});
test('província cercada perde suprimento', () => {
  const g = novo(), c = g.M.cs.find(c => !c.agua && !c.costa && c.val === 1 && c.viz.every(v => g.S.p[v])), o = g.S.p[c.id].o; for (const v of c.viz) g.S.p[v].o = (o + 1) % 6;
  g.suprimento(); assert.equal(g.S.p[c.id].sup, false); assert.ok(g.treina(g.S.p[c.id], 'inf').erro);
});
test('dividir e juntar conservam unidades e vida', () => {
  const g = novo(); limpa(g); const e = g.cria(1, 'terra', g.S.n[1].cap, { inf: 5, arm: 3 }); e.u.inf.hp = 61; const n = g.dividir(e, { inf: 2 });
  assert.equal(g.qtd(e) + g.qtd(n), 8); e.sep = n.sep = false; g.junta(e); assert.equal(g.S.a.length, 1); assert.equal(g.qtd(e), 8); assert.ok(Math.abs(e.u.inf.hp - 61) < 1e-6);
});
test('paz devolve tropas para casa', () => {
  const g = novo(); limpa(g); const [a, b] = par(g), o = g.S.p[a].o, d = g.S.p[b].o; g.declaraGuerra(o, d); const e = g.cria(o, 'terra', b, { inf: 1 }); g.fazPaz(o, d); assert.equal(g.S.p[e.c].o, o);
});
test('mercado cobra e entrega', () => { const g = novo(), r = g.S.n[1].rec; r.din = 1000; r.sup = 500; assert.ok(g.negocia(1, 'sup', -1).ok); assert.equal(r.din, 1150); assert.equal(r.sup, 0); assert.ok(g.negocia(1, 'sup', -1).erro); });
test('partida salva continua idêntica', () => {
  const g = novo(3); g.S.auto = true; g.passo(24 * 6); const txt = g.salvar(), h = novo(1); h.carregar(txt); g.passo(48); h.passo(48); assert.equal(g.salvar(), h.salvar()); assert.throws(() => h.carregar('{"v":9}'));
});
test('simulação longa mantém estado válido', () => {
  const g = novo(5); g.S.auto = true; while (!g.S.fim && g.S.t < 24 * 50) { g.passo(12); for (const e of g.S.a) for (const t in e.u) assert.ok(e.u[t].n > 0 && e.u[t].hp > 0 && e.u[t].hp <= e.u[t].n * g.UN[t].hp + 1e-6); for (const n of g.S.n) for (const k in n.rec) assert.ok(n.rec[k] >= 0); }
});
