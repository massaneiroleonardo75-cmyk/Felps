// PROSPEC Notas — licença de cada loja (só na versão vendida, docs/app).
// O painel do dono assina um código com a chave-mestra; aqui só existe a chave pública, que confere a assinatura.
// Sem servidor: o cliente toca no link #ativar-<código> e a loja abre com o nome, a cor e a validade dela.
(() => {
  const PUBLICA = __CHAVE_PUBLICA__;
  const DEMO = new URLSearchParams(location.search).has('demo');
  const CHAVE = 'prospec-notas:licenca';
  const TOLERANCIA_DIAS = 5; // depois do vencimento ainda funciona, com aviso
  const deB64u = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (s.length % 4)) % 4)), (c) => c.charCodeAt(0));
  const ler = () => { try { return localStorage.getItem(CHAVE) || ''; } catch { return ''; } };
  const hoje = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' });
  const dias = (ate) => Math.round((Date.parse(ate) - Date.parse(hoje())) / 864e5);

  async function conferir(codigo) {
    try {
      const [corpo, assinatura] = String(codigo).split('.');
      const chave = await crypto.subtle.importKey('jwk', PUBLICA, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
      const ok = await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, chave, deB64u(assinatura), new TextEncoder().encode(corpo));
      if (!ok) return null;
      const d = JSON.parse(new TextDecoder().decode(deB64u(corpo)));
      return d && d.id && d.loja && /^\d{4}-\d{2}-\d{2}$/.test(d.ate) ? d : null;
    } catch { return null; }
  }

  let atual = null;
  let codigoAtual = '';
  const api = {
    DEMO,
    get dados() { return atual; },
    get codigo() { return codigoAtual; },
    get estado() {
      if (DEMO) return 'ok';
      if (!atual) return 'sem';
      const d = dias(atual.ate);
      return d >= 0 ? 'ok' : d >= -TOLERANCIA_DIAS ? 'tolerancia' : 'vencida';
    },
    get diasRestantes() { return atual ? dias(atual.ate) : null; },
    get diasDeTolerancia() { return atual ? TOLERANCIA_DIAS + dias(atual.ate) : 0; },
    // Guarda um código novo. De outra loja só entra pelo link (trocar = true); da mesma loja, só se foi emitido depois.
    async usar(codigo, { trocar = false } = {}) {
      const d = await conferir(codigo);
      if (!d) return false;
      if (atual && d.id !== atual.id && !trocar) return false;
      // mesma loja: vale sempre o último código emitido (tocar de novo num link antigo não desfaz a renovação)
      if (atual && d.id === atual.id && (d.em || 0) <= (atual.em || 0)) return trocar;
      atual = d; codigoAtual = codigo;
      try { localStorage.setItem(CHAVE, codigo); } catch {}
      return true;
    },
    // #ativar-<código> ou #ativar-<código>~<chave da leitura de fotos>
    async iniciar() {
      if (DEMO) {
        atual = { id: 'demo', loja: 'Loja Exemplo', dono: '', cor: '#1240e0', ate: '2099-12-31', notas: 0 };
        return null;
      }
      const m = location.hash.match(/^#ativar-([\w-]+\.[\w-]+)(?:~(.+))?$/);
      const salvo = ler();
      if (salvo) await api.usar(salvo);
      if (!m) return null;
      history.replaceState(null, '', location.pathname + '#inicio');
      const ok = await api.usar(m[1], { trocar: true });
      return { ok, chave: ok && m[2] ? decodeURIComponent(m[2]) : '' };
    },
  };
  window.__PROSPEC = api;
})();
