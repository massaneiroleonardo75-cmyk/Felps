import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const fonte = readFileSync(new URL('../web/licenca.js', import.meta.url), 'utf8');
const b64u = (b) => Buffer.from(b).toString('base64url');
const par = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
const publica = JSON.stringify(await crypto.subtle.exportKey('jwk', par.publicKey));
const diaMais = (n) => new Date(Date.now() + n * 864e5).toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' });

async function codigo(dados, chave = par.privateKey) {
  const corpo = b64u(JSON.stringify(dados));
  return `${corpo}.${b64u(new Uint8Array(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, chave, Buffer.from(corpo))))}`;
}
function abrir({ hash = '', search = '', guardado = {} } = {}) {
  const ctx = {
    URLSearchParams, TextEncoder, TextDecoder, crypto, atob, Uint8Array, Date, JSON, Math, String, decodeURIComponent,
    location: { hash, search, pathname: '/app/' }, history: { replaceState() {} },
    localStorage: { getItem: (k) => guardado[k] ?? null, setItem: (k, v) => (guardado[k] = v) },
  };
  ctx.window = ctx;
  vm.runInNewContext(fonte.replace('__CHAVE_PUBLICA__', publica), ctx);
  return ctx.__PROSPEC;
}
const loja = (mais = {}) => ({ id: 'a1', loja: 'Loja São João', dono: 'Zé', cor: '#112233', plano: 'loja', notas: 150, em: 100, ate: diaMais(30), ...mais });

test('link válido ativa, guarda e traz a chave da leitura', async () => {
  const guardado = {};
  const p = abrir({ hash: `#ativar-${await codigo(loja())}~AQ.abc-1`, guardado });
  assert.deepEqual({ ...(await p.iniciar()) }, { ok: true, chave: 'AQ.abc-1' });
  assert.equal(p.dados.loja, 'Loja São João');
  assert.equal(p.estado, 'ok');
  const q = abrir({ guardado });
  await q.iniciar();
  assert.equal(q.estado, 'ok');
});
test('código alterado ou assinado por outra chave é recusado', async () => {
  const bom = await codigo(loja());
  const falso = b64u(JSON.stringify(loja({ ate: '2099-01-01' }))) + '.' + bom.split('.')[1];
  const outra = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
  for (const c of [falso, await codigo(loja(), outra.privateKey), 'abc.def']) {
    const p = abrir({ hash: `#ativar-${c}~chave` });
    assert.deepEqual({ ...(await p.iniciar()) }, { ok: false, chave: '' });
    assert.equal(p.estado, 'sem');
  }
});
test('vencimento: dia final vale, 5 dias de tolerância, depois bloqueia', async () => {
  for (const [d, e] of [[0, 'ok'], [-1, 'tolerancia'], [-5, 'tolerancia'], [-6, 'vencida']]) {
    const p = abrir({ hash: `#ativar-${await codigo(loja({ ate: diaMais(d) }))}` });
    await p.iniciar();
    assert.equal(p.estado, e, `dia ${d}`);
  }
});
test('mesma loja: vale o último código emitido; outra loja só entra pelo link', async () => {
  const p = abrir({ hash: `#ativar-${await codigo(loja())}` });
  await p.iniciar();
  assert.equal(await p.usar(await codigo(loja({ em: 50, ate: diaMais(90) }))), false);
  assert.equal(await p.usar(await codigo(loja({ id: 'b2', em: 200 }))), false);
  assert.equal(await p.usar(await codigo(loja({ em: 200, ate: diaMais(60) }))), true);
  assert.equal(p.diasRestantes, 60);
  assert.equal(await p.usar(await codigo(loja({ em: 100 })), { trocar: true }), true); // link antigo aberto de novo
  assert.equal(p.diasRestantes, 60);
});
test('demonstração não precisa de licença', async () => {
  const p = abrir({ search: '?demo' });
  await p.iniciar();
  assert.equal(p.estado, 'ok');
  assert.equal(p.DEMO, true);
});
