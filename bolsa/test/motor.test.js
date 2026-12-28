import test from 'node:test';
import assert from 'node:assert/strict';
import { indicadores, pontuar, rankingEm, backtest, rsi, situacao, PERFIS } from '../motor.js';
import { lerBarras } from '../coletor.js';

const dia = (i) => new Date(Date.UTC(2024, 0, 1) + i * 864e5).toISOString().slice(0, 10);
const serie = (taxa, n = 400, fase = 0) => Array.from({ length: n }, (_, i) => {
  const c = 20 * Math.exp(taxa * i) * (1 + 0.01 * Math.sin(i + fase));
  return { d: dia(i), o: c, h: c * 1.01, l: c * 0.99, c, a: c, v: 1e6 };
});
const mercado = Array.from({ length: 50 }, (_, i) => ({ t: 'A' + i, barras: serie((i - 25) / 20000, 400, i) }));

const AG = PERFIS.agressivo;
test('pesos de cada perfil somam 1', () => { for (const p of Object.values(PERFIS)) assert.ok(Math.abs(Object.values(p).reduce((a, b) => a + b) - 1) < 1e-9); });
test('histórico curto fica de fora', () => assert.equal(indicadores(serie(0.001, 100)), null));
test('RSI nos extremos', () => {
  assert.equal(rsi([...Array(60).keys()].map((x) => x + 1)), 100);
  assert.equal(rsi(Array(60).fill(5)), 50);
});
test('quem sobe fica na frente de quem cai', () => {
  const r = pontuar(mercado.map((s) => ({ t: s.t, ind: indicadores(s.barras) })), AG);
  assert.ok(+r[0].t.slice(1) > 35); assert.ok(+r.at(-1).t.slice(1) < 15);
  assert.equal(situacao(r.at(-1).ind), 'baixa');
});
test('ranking numa data não muda com dados futuros', () => {
  const ate = mercado.map((s) => ({ ...s, barras: s.barras.slice(0, 301) }));
  assert.deepEqual(rankingEm(mercado, dia(300), dia(295), 0, AG), rankingEm(ate, dia(300), dia(295), 0, AG));
});
test('liquidez baixa é filtrada', () => assert.equal(rankingEm(mercado, dia(399), dia(395), 1e12, AG).length, 0));
test('ação travada por oferta de compra é filtrada', () => {
  const travada = { t: 'OPA3', barras: serie(0).map((b) => ({ ...b, o: 10, h: 10.02, l: 9.99, c: 10, a: 10 })) };
  const r = (min) => rankingEm([...mercado, travada], dia(399), dia(395), 0, AG, min).some((x) => x.t === 'OPA3');
  assert.equal(r(0), true); assert.equal(r(0.01), false);
});
test('backtest: top 10 bate a média quando a tendência persiste, e a curva termina no último pregão', () => {
  const b = backtest(mercado, serie(0), { ibov: serie(0) }, 0, AG);
  assert.equal(b.curva.top10.length, b.n + 1);
  assert.equal(b.datas.length, b.n + 1);
  assert.ok(b.resumo.top10.total > b.resumo.todas.total && b.t > 0);
  assert.equal(b.datas.at(-1), dia(399));
});
test('pregão de hoje só entra depois do fechamento', () => {
  const ts = Date.UTC(2026, 11, 23, 13) / 1000, um = [10];
  const r = { chart: { result: [{ timestamp: [ts], indicators: { quote: [{ open: um, high: um, low: um, close: um, volume: um }] } }] } };
  assert.equal(lerBarras(r, new Date('2026-12-23T15:00:00-03:00')).length, 0);
  assert.equal(lerBarras(r, new Date('2026-12-23T19:00:00-03:00')).length, 1);
});
