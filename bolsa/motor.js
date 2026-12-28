// Motor de ranking: funções puras, sem rede. Usado igual no ranking de hoje e no backtest.
// Pesos fixados com base em fatores conhecidos na literatura, não otimizados no backtest.
export const PERFIS = {
  equilibrado: { estabilidade: 0.5, mom12m: 0.3, topo52: 0.2 },
  agressivo: { mom3m: 0.3, tendencia: 0.2, mom1m: 0.15, topo52: 0.15, volume: 0.1, estabilidade: 0.1 },
};
export const HORIZONTE = 10; // pregões entre as trocas da carteira simulada (~2 semanas)
export const CUSTO = 0.002; // comprar e vender: emolumentos e spread estimados, sobre a parte trocada da carteira
// Ação que oscila menos de 1% ao dia está travada, quase sempre por oferta de compra (OPA): sem potencial de alta.
export const ATR_TRAVADA = 0.01;
const MIN_BARRAS = 253;

const media = (v) => v.reduce((a, b) => a + b, 0) / v.length;
const mediana = (v) => { const s = [...v].sort((a, b) => a - b); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const desvio = (v) => { const m = media(v); return Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / (v.length - 1)); };
const limitar = (x, a, b) => Math.min(b, Math.max(a, x));

export function rsi(fechamentos, n = 14) {
  let g = 0, p = 0;
  const ini = Math.max(1, fechamentos.length - 150);
  for (let i = ini; i < fechamentos.length; i++) {
    const d = fechamentos[i] - fechamentos[i - 1], k = i - ini;
    if (k < n) { g += Math.max(d, 0) / n; p += Math.max(-d, 0) / n; }
    else { g = (g * (n - 1) + Math.max(d, 0)) / n; p = (p * (n - 1) + Math.max(-d, 0)) / n; }
  }
  if (g + p === 0) return 50;
  return 100 * g / (g + p);
}

// barras: [{d:'AAAA-MM-DD', o,h,l,c (preço real), a (fechamento ajustado), v}], em ordem. Usa só barras[0..fim].
export function indicadores(barras, fim = barras.length - 1) {
  if (fim + 1 < MIN_BARRAS) return null;
  const b = barras.slice(Math.max(0, fim - 252), fim + 1);
  const a = b.map((x) => x.a), n = a.length, ult = a[n - 1];
  const ret = (k, pular = 0) => a[n - 1 - pular] / a[n - 1 - pular - k] - 1;
  const mm = (k) => media(a.slice(-k));
  const mm20 = mm(20), mm50 = mm(50), mm200 = mm(200);
  const diarios = a.slice(-61).map((x, i, s) => (i ? x / s[i - 1] - 1 : 0)).slice(1);
  const fin = b.map((x) => x.c * x.v);
  const tr = b.slice(-15).map((x, i, s) => (i ? (() => {
    const f = x.a / x.c, ant = s[i - 1].a;
    return Math.max(x.h * f - x.l * f, Math.abs(x.h * f - ant), Math.abs(x.l * f - ant));
  })() : 0)).slice(1);
  return {
    data: b[n - 1].d, preco: b[n - 1].c,
    r1: ret(1), r5: ret(5), r21: ret(21), r63: ret(63), r126: ret(126), r252: ret(252),
    mom3m: ret(63, 5), mom1m: ret(21), mom12m: ret(231, 21),
    acima50: ult > mm50, acima200: ult > mm200,
    tendencia: (ult > mm20) + (ult > mm50) + (ult > mm200) + (mm20 > mm50) + limitar(mm50 / mm200 - 1, -0.5, 0.5),
    topo52: ult / Math.max(...a.slice(-252)) - 1,
    volume: media(fin.slice(-10)) / Math.max(1, media(fin.slice(-60))),
    vol: desvio(diarios) * Math.sqrt(252), estabilidade: -desvio(diarios),
    atr: media(tr) / ult, rsi: rsi(a),
    liquidez: mediana(fin.slice(-20)),
  };
}

function percentis(lista, campo) {
  const ord = lista.map((x) => x[campo]).sort((a, b) => a - b);
  return lista.map((x) => {
    if (ord.length < 2) return 50;
    const lo = ord.findIndex((y) => y >= x[campo]);
    let hi = lo; while (hi + 1 < ord.length && ord[hi + 1] === x[campo]) hi++;
    return 100 * ((lo + hi) / 2) / (ord.length - 1);
  });
}

// itens: [{t, ind}] → pontuados e ordenados do melhor para o pior
export function pontuar(itens, pesos) {
  const p = Object.fromEntries(Object.keys(pesos).map((k) => [k, percentis(itens.map((x) => x.ind), k)]));
  return itens.map((x, i) => ({
    ...x,
    partes: Object.fromEntries(Object.keys(pesos).map((k) => [k, Math.round(p[k][i])])),
    nota: Math.round(10 * Object.entries(pesos).reduce((s, [k, w]) => s + w * p[k][i], 0)) / 10,
  })).sort((a, b) => b.nota - a.nota || b.ind.liquidez - a.ind.liquidez);
}

// Situação técnica do gráfico, independente da nota.
export function situacao(i) {
  if (i.rsi > 75) return 'esticada';
  if (i.acima50 && i.acima200) return 'alta';
  return i.acima50 || i.acima200 ? 'mista' : 'baixa';
}

export function indiceAte(barras, data) {
  let lo = 0, hi = barras.length - 1, r = -1;
  while (lo <= hi) { const m = (lo + hi) >> 1; if (barras[m].d <= data) { r = m; lo = m + 1; } else hi = m - 1; }
  return r;
}

// Ranking como teria sido visto no fechamento de `data`, sem olhar o futuro.
export function rankingEm(series, data, dataRecente, liquidezMin, pesos, atrMin = 0) {
  const itens = [];
  for (const s of series) {
    const fim = indiceAte(s.barras, data);
    if (fim < 0 || s.barras[fim].d < dataRecente) continue; // sem negócio recente
    const ind = indicadores(s.barras, fim);
    if (ind && ind.liquidez >= liquidezMin && ind.atr >= atrMin) itens.push({ t: s.t, ind });
  }
  return pontuar(itens, pesos);
}

// A cada HORIZONTE pregões: ranqueia no fechamento D, compra no fechamento D+1 e segura até a próxima troca.
// refs: { nome: barras } para comparar (Ibovespa, Tesouro Selic). Todas começam na mesma data.
export function backtest(series, ibov, refs, liquidezMin, pesos) {
  const datas = ibov.map((x) => x.d), pts = [], por = new Map(series.map((s) => [s.t, s.barras]));
  const retorno = (b, d0, d1) => { const i = indiceAte(b, d0), j = indiceAte(b, d1); return i < 0 ? null : b[j].a / b[i].a - 1; };
  const media0 = (l, e, s) => media(l.map((x) => retorno(por.get(x.t), e, s)).filter((x) => x !== null));
  const minimo = Math.max(MIN_BARRAS, ...Object.values(refs).map((b) => datas.findIndex((d) => d >= b[0].d)));
  let antes = { top10: new Set(), top30: new Set() }, inicio;
  for (let i = minimo + ((datas.length - 2 - HORIZONTE - minimo) % HORIZONTE); i + 1 + HORIZONTE < datas.length; i += HORIZONTE) {
    const r = rankingEm(series, datas[i], datas[i - 5], liquidezMin, pesos, ATR_TRAVADA);
    if (r.length < 40) continue;
    const e = datas[i + 1], s = datas[i + 1 + HORIZONTE], p = { d: s, todas: media0(r, e, s) };
    inicio ??= e;
    for (const [k, n] of [['top10', 10], ['top30', 30]]) {
      const l = r.slice(0, n), troca = l.filter((x) => !antes[k].has(x.t)).length / n;
      p[k] = media0(l, e, s) - CUSTO * troca; antes[k] = new Set(l.map((x) => x.t));
    }
    for (const [k, b] of Object.entries(refs)) p[k] = retorno(b, e, s);
    pts.push(p);
  }
  if (!pts.length) return null;
  const curva = {}, resumo = {};
  for (const k of ['top10', 'top30', 'todas', ...Object.keys(refs)]) {
    let v = 100, pico = 100, dd = 0; curva[k] = [100];
    for (const p of pts) { v *= 1 + p[k]; pico = Math.max(pico, v); dd = Math.min(dd, v / pico - 1); curva[k].push(+v.toFixed(2)); }
    const rs = pts.map((p) => p[k]);
    resumo[k] = { total: v / 100 - 1, positivos: rs.filter((x) => x > 0).length / rs.length, melhor: Math.max(...rs), pior: Math.min(...rs), queda: dd };
  }
  const dif = pts.map((p) => p.top30 - p.todas); // estatística t: |t| < 2 não se distingue de sorte
  return { n: pts.length, inicio, datas: [inicio, ...pts.map((p) => p.d)], curva, resumo, t: media(dif) / (desvio(dif) / Math.sqrt(dif.length)) };
}
