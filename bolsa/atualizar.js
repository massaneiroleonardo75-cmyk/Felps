// Gera bolsa/saida/index.html com o ranking do dia. Uso: npm run bolsa
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { listarAtivos, historico, emParalelo, TIPOS } from './coletor.js';
import { rankingEm, backtest, indiceAte, situacao, PERFIS, ATR_TRAVADA, HORIZONTE, CUSTO } from './motor.js';

const aqui = (p) => new URL(p, import.meta.url);
const n4 = (x) => +x.toFixed(4);

// LFTS11 é um ETF de Tesouro Selic: serve de comparação com a renda fixa.
const [ativos, ibov, selic] = await Promise.all([listarAtivos(), historico('^BVSP'), historico('LFTS11.SA')]);
if (ibov.length < 300 || selic.length < 300) throw new Error('Ibovespa ou LFTS11 sem histórico suficiente; nada foi publicado');
const baixados = await emParalelo(ativos, 10, (a) => historico(a.t + '.SA'));
const falhas = ativos.filter((_, i) => !Array.isArray(baixados[i])).map((a) => a.t);
if (falhas.length > ativos.length * 0.15) throw new Error(`${falhas.length} de ${ativos.length} downloads falharam; nada foi publicado`);
const series = ativos.map((a, i) => ({ ...a, barras: Array.isArray(baixados[i]) ? baixados[i] : [] })).filter((s) => s.barras.length);

// Data de referência: último pregão que a maioria das ações já tem (o índice às vezes chega antes).
const acoes = series.filter((s) => s.tipo === 'acao');
let k = ibov.length - 1;
while (k > 0 && acoes.filter((s) => s.barras.at(-1).d >= ibov[k].d).length < acoes.length * 0.7) k--;
const data = ibov[k].d, ontem = ibov[k - 1].d;
if (Date.now() - Date.parse(data) > 8 * 864e5) throw new Error(`Cotações paradas em ${data}; nada foi publicado`);

const itens = [], travadas = [];
for (const [tipo, cfg] of Object.entries(TIPOS)) {
  const grupo = series.filter((s) => s.tipo === tipo), info = new Map(grupo.map((s) => [s.t, s]));
  const atrMin = tipo === 'acao' ? ATR_TRAVADA : 0;
  if (atrMin) travadas.push(...rankingEm(grupo, data, ibov[k - 3].d, cfg.liquidez, PERFIS.equilibrado).filter((x) => x.ind.atr < atrMin).map((x) => x.t));
  const ver = (dia, recente, p) => rankingEm(grupo, dia, recente, cfg.liquidez, PERFIS[p], atrMin).map((x, i) => [x.t, { ...x, pos: i + 1 }]);
  const hoje = {}, antes = {};
  for (const p in PERFIS) { hoje[p] = new Map(ver(data, ibov[k - 3].d, p)); antes[p] = new Map(ver(ontem, ibov[k - 4].d, p)); }
  for (const [t, x] of hoje.equilibrado) {
    const s = info.get(t), d = x.ind, fim = indiceAte(s.barras, data);
    itens.push({
      t, nome: s.nome, tipo, setor: s.setor, sit: situacao(d),
      perfis: Object.fromEntries(Object.keys(PERFIS).map((p) => { const y = hoje[p].get(t); return [p, { pos: y.pos, antes: antes[p].get(t)?.pos ?? null, nota: y.nota, partes: y.partes }]; })),
      preco: +d.preco.toFixed(2), r1: n4(d.r1), r5: n4(d.r5), r21: n4(d.r21), r63: n4(d.r63), r126: n4(d.r126), m12: n4(d.r252), rsi: Math.round(d.rsi), vol: n4(d.vol), atr: n4(d.atr),
      topo52: n4(d.topo52), volume: n4(d.volume), liquidez: Math.round(d.liquidez), acima50: d.acima50, acima200: d.acima200,
      hist: s.barras.slice(Math.max(0, fim - 125), fim + 1).map((b) => +(b.a * d.preco / s.barras[fim].a).toPrecision(5)),
    });
  }
}
const nAcoes = itens.filter((x) => x.tipo === 'acao').length;
if (nAcoes < 30) throw new Error(`Só ${nAcoes} ações pontuadas; nada foi publicado`);

const fech = ibov.slice(0, k + 1).map((b) => b.a), media = (n) => fech.slice(-n).reduce((a, b) => a + b, 0) / n;
const dados = {
  data, gerado: new Date().toISOString(), horizonte: HORIZONTE, custo: CUSTO, perfis: PERFIS, tipos: Object.fromEntries(Object.entries(TIPOS).map(([a, b]) => [a, b.nome])),
  ibov: { pontos: Math.round(fech.at(-1)), r1: n4(fech.at(-1) / fech.at(-2) - 1), r21: n4(fech.at(-1) / fech.at(-22) - 1), acima50: fech.at(-1) > media(50), acima200: fech.at(-1) > media(200) },
  amplitude: n4(itens.filter((x) => x.tipo === 'acao' && x.acima50).length / nAcoes), travadas,
  itens,
  backtest: Object.fromEntries(Object.entries(PERFIS).map(([p, w]) => [p, backtest(acoes, ibov.slice(0, k + 1), { ibov, selic }, TIPOS.acao.liquidez, w)])),
};
await mkdir(aqui('saida/'), { recursive: true });
await writeFile(aqui('saida/dados.json'), JSON.stringify(dados));
try {
  const html = await readFile(aqui('modelo.html'), 'utf8');
  await writeFile(aqui('saida/index.html'), html.replace('/*DADOS*/null', () => JSON.stringify(dados).replaceAll('<', '\\u003c')));
} catch (e) { if (e.code !== 'ENOENT') throw e; }

const pct = (x) => (x * 100).toFixed(1) + '%';
console.log(`Pregão ${data} · ${itens.length} ativos (${nAcoes} ações) · ${falhas.length} falhas ${falhas.join(' ')} · travadas: ${travadas.join(' ') || 'nenhuma'}`);
for (const p in PERFIS) {
  const l = itens.filter((x) => x.tipo === 'acao').sort((a, b) => a.perfis[p].pos - b.perfis[p].pos).slice(0, 10), b = dados.backtest[p];
  console.log(`\n${p}:`, l.map((x) => `${x.t} ${x.perfis[p].nota}`).join(', '));
  if (b) console.log(`  simulação desde ${b.inicio} (${b.n} trocas, t=${b.t.toFixed(2)}):`, Object.entries(b.resumo).map(([k, v]) => `${k} ${pct(v.total)} (queda máx. ${pct(v.queda)})`).join(' | '));
}
