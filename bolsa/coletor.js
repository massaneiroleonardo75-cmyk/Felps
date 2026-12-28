// Baixa a lista de ativos (brapi.dev) e o histórico diário (Yahoo Finance). Sem chave de API.
const UA = { 'User-Agent': 'Mozilla/5.0' };
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

async function json(url, tentativas = 4) {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(20000) });
      if (r.status === 404) return null;
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.json();
    } catch (e) {
      if (i >= tentativas) throw new Error(`${new URL(url).host}: ${e.message}`);
      await dormir(700 * 2 ** i);
    }
  }
}

export const TIPOS = {
  acao: { nome: 'Ações', max: 170, liquidez: 5e6 },
  fii: { nome: 'Fundos imobiliários', max: 70, liquidez: 1e6 },
  etf: { nome: 'ETFs', max: 60, liquidez: 1e6 },
  bdr: { nome: 'BDRs', max: 70, liquidez: 1e6 },
};

const SETORES = { 'Retail Trade': 'Varejo', 'Energy Minerals': 'Petróleo e gás', 'Health Services': 'Saúde', 'Health Technology': 'Saúde', Utilities: 'Energia e saneamento', Finance: 'Financeiro', 'Consumer Services': 'Serviços ao consumidor', 'Consumer Non-Durables': 'Alimentos e consumo', 'Consumer Durables': 'Bens duráveis e imóveis', 'Non-Energy Minerals': 'Mineração e siderurgia', 'Commercial Services': 'Serviços e educação', 'Distribution Services': 'Distribuição', Transportation: 'Transporte', 'Technology Services': 'Tecnologia', 'Electronic Technology': 'Tecnologia', 'Process Industries': 'Agro, papel e química', Communications: 'Telecom', 'Producer Manufacturing': 'Indústria', 'Industrial Services': 'Construção e serviços' };

export function classificar(s) {
  if (s.type === 'stock') return /^[A-Z][A-Z0-9]{3}(3|4|5|6|11)$/.test(s.stock) ? 'acao' : null;
  if (s.type === 'bdr') return 'bdr';
  if (s.type === 'fund') return { fii: 'fii', etf: 'etf' }[s.subType] ?? null;
  return null;
}

export async function listarAtivos() {
  const r = await json('https://brapi.dev/api/quote/list?sortBy=volume&sortOrder=desc&limit=3000');
  if (!r?.stocks?.length) throw new Error('brapi.dev: lista de ativos vazia');
  const grupos = {}, vistos = new Set();
  const ord = r.stocks.filter((s) => s.close > 0 && s.volume > 0).sort((a, b) => b.close * b.volume - a.close * a.volume);
  for (const s of ord) {
    const tipo = classificar(s);
    // Uma classe por empresa (a mais negociada): PETR4 e PETR3 não ocupam duas vagas.
    const chave = tipo + s.stock.slice(0, 4);
    if (!tipo || vistos.has(chave) || (grupos[tipo]?.length ?? 0) >= TIPOS[tipo].max) continue;
    vistos.add(chave);
    (grupos[tipo] ??= []).push({ t: s.stock, nome: s.name, tipo, setor: tipo === 'acao' ? SETORES[s.sector] ?? 'Outros' : TIPOS[tipo].nome });
  }
  return Object.values(grupos).flat();
}

const dataSP = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' });
const horaSP = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit' });

// Converte a resposta do Yahoo em barras; descarta buracos e o pregão de hoje se ainda não fechou.
export function lerBarras(r, agora = new Date()) {
  const res = r?.chart?.result?.[0], q = res?.indicators?.quote?.[0], adj = res?.indicators?.adjclose?.[0]?.adjclose;
  if (!res?.timestamp || !q) return [];
  const hoje = dataSP.format(agora), aberto = horaSP.format(agora) < '18:30', mapa = new Map();
  res.timestamp.forEach((ts, i) => {
    const d = dataSP.format(new Date(ts * 1000)), c = q.close[i];
    if (!(c > 0) || !(q.high[i] > 0) || !(q.low[i] > 0) || (d === hoje && aberto)) return;
    mapa.set(d, { d, o: q.open[i] ?? c, h: Math.max(q.high[i], c), l: Math.min(q.low[i], c), c, a: adj?.[i] > 0 ? adj[i] : c, v: q.volume[i] ?? 0 });
  });
  return [...mapa.values()].sort((a, b) => (a.d < b.d ? -1 : 1));
}

export async function historico(simbolo) {
  return lerBarras(await json(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(simbolo)}?range=5y&interval=1d&events=div,splits`));
}

export async function emParalelo(itens, n, fn) {
  const fila = [...itens.entries()], out = Array(itens.length);
  await Promise.all(Array.from({ length: n }, async () => {
    for (let x; (x = fila.shift());) { try { out[x[0]] = await fn(x[1]); } catch (e) { out[x[0]] = { erro: e.message }; } }
  }));
  return out;
}
