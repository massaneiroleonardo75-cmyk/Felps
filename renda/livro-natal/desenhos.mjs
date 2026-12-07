// Ilustrações em SVG, geradas por código. O personagem principal muda de cor de pele,
// cabelo, penteado, roupa e óculos conforme a criança, sem custo nenhum por livro.

export const PELES = {
  clara: '#f6d5b8', media: '#e0ac7e', morena: '#b9794d', negra: '#7a4a2a', 'bem clara': '#fbe3cf',
};
export const CABELOS = {
  preto: '#1f1a17', castanho: '#5a3820', 'castanho claro': '#8a5a32', loiro: '#e2b95a',
  ruivo: '#b8501f', cinza: '#9a9a9a',
};
export const ROUPAS = {
  vermelho: '#d23b3b', azul: '#3b6fd2', verde: '#2f9b5a', roxo: '#8a4fc9', rosa: '#e46aa5', amarelo: '#f0b72f', laranja: '#ee7d2b',
};

const cor = (mapa, v, padrao) => mapa[(v || '').toLowerCase()] || (String(v || '').startsWith('#') ? v : padrao);

// Criança desenhada num quadro de 200 x 300, com os pés em y=300.
export function crianca(o = {}, { acenando = false, lanterna = false } = {}) {
  const pele = cor(PELES, o.pele, PELES.media);
  const cab = cor(CABELOS, o.cabelo, CABELOS.castanho);
  const roupa = cor(ROUPAS, o.roupa, ROUPAS.vermelho);
  const estilo = (o.penteado || 'curto').toLowerCase();

  const cabeloAtras = {
    longo: `<path d="M52 92 Q48 190 70 205 L130 205 Q152 190 148 92 Z" fill="${cab}"/>`,
    'rabo de cavalo': `<path d="M140 80 Q185 95 172 170 Q165 140 145 120 Z" fill="${cab}"/>`,
    tranças: `<path d="M58 110 q-14 40 0 80 q8 8 14 0 q-10-40 0-80Z M142 110 q14 40 0 80 q-8 8-14 0 q10-40 0-80Z" fill="${cab}"/>`,
    cacheado: `<g fill="${cab}">${[[60,70],[80,52],[100,46],[120,52],[140,70],[150,95],[50,95],[55,120],[145,120]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="20"/>`).join('')}</g>`,
    'black power': `<circle cx="100" cy="92" r="66" fill="${cab}"/>`,
  }[estilo] || '';

  const cabeloFrente = {
    careca: '',
    cacheado: `<g fill="${cab}">${[[70,62],[90,54],[110,54],[130,62]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="16"/>`).join('')}</g>`,
    'black power': '',
  }[estilo] ?? `<path d="M56 100 Q56 46 100 44 Q146 46 144 100 Q132 70 100 72 Q76 70 56 100Z" fill="${cab}"/>`;

  const bracoDir = acenando
    ? `<path d="M140 190 Q170 160 172 128" stroke="${roupa}" stroke-width="20" stroke-linecap="round" fill="none"/><circle cx="172" cy="122" r="11" fill="${pele}"/>`
    : `<path d="M140 190 Q156 220 152 245" stroke="${roupa}" stroke-width="20" stroke-linecap="round" fill="none"/><circle cx="152" cy="250" r="11" fill="${pele}"/>`;
  const objeto = lanterna
    ? `<g transform="translate(36 250)"><line x1="0" y1="-12" x2="0" y2="0" stroke="#444" stroke-width="3"/><rect x="-11" y="0" width="22" height="26" rx="5" fill="#ffe27a" stroke="#444" stroke-width="3"/><circle cx="0" cy="13" r="40" fill="#ffe27a" opacity=".25"/></g>`
    : '';

  return `<g class="crianca">
    ${cabeloAtras}
    <rect x="64" y="235" width="26" height="58" rx="10" fill="#334"/>
    <rect x="110" y="235" width="26" height="58" rx="10" fill="#334"/>
    <ellipse cx="76" cy="296" rx="18" ry="8" fill="#5b3b2a"/><ellipse cx="124" cy="296" rx="18" ry="8" fill="#5b3b2a"/>
    <path d="M58 175 Q100 160 142 175 L148 250 L52 250 Z" fill="${roupa}"/>
    <path d="M60 190 Q44 220 48 245" stroke="${roupa}" stroke-width="20" stroke-linecap="round" fill="none"/>
    <circle cx="48" cy="250" r="11" fill="${pele}"/>
    ${bracoDir}
    <rect x="90" y="150" width="20" height="22" fill="${pele}"/>
    <circle cx="100" cy="105" r="46" fill="${pele}"/>
    <circle cx="55" cy="108" r="9" fill="${pele}"/><circle cx="145" cy="108" r="9" fill="${pele}"/>
    ${cabeloFrente}
    <circle cx="84" cy="110" r="5" fill="#222"/><circle cx="116" cy="110" r="5" fill="#222"/>
    <circle cx="86" cy="108" r="1.6" fill="#fff"/><circle cx="118" cy="108" r="1.6" fill="#fff"/>
    <circle cx="74" cy="126" r="7" fill="#f08a8a" opacity=".45"/><circle cx="126" cy="126" r="7" fill="#f08a8a" opacity=".45"/>
    <path d="M88 130 Q100 141 112 130" stroke="#6b2b2b" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${o.oculos ? `<g fill="none" stroke="#222" stroke-width="3"><circle cx="84" cy="110" r="12"/><circle cx="116" cy="110" r="12"/><line x1="96" y1="110" x2="104" y2="110"/></g>` : ''}
    <path d="M60 172 Q100 188 140 172 L140 180 Q100 196 60 180Z" fill="#fff" opacity=".9"/>
    ${objeto}
  </g>`;
}

export function noel({ preocupado = false } = {}) {
  return `<g class="noel">
    <rect x="70" y="250" width="26" height="45" rx="8" fill="#222"/><rect x="104" y="250" width="26" height="45" rx="8" fill="#222"/>
    <ellipse cx="100" cy="205" rx="68" ry="70" fill="#c62828"/>
    <rect x="34" y="200" width="132" height="16" fill="#222"/><rect x="88" y="198" width="24" height="20" fill="#e2b95a"/>
    <circle cx="100" cy="100" r="42" fill="#f3c6a5"/>
    <path d="M56 104 Q60 190 100 196 Q140 190 144 104 Q130 140 100 140 Q70 140 56 104Z" fill="#fff"/>
    <path d="M60 84 Q100 20 146 80 L160 110 Z" fill="#c62828"/><circle cx="162" cy="112" r="12" fill="#fff"/>
    <rect x="54" y="74" width="94" height="16" rx="8" fill="#fff"/>
    <circle cx="86" cy="104" r="4.5" fill="#222"/><circle cx="114" cy="104" r="4.5" fill="#222"/>
    ${preocupado ? `<path d="M78 94 l14 4 M122 94 l-14 4" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` : ''}
    <circle cx="100" cy="118" r="7" fill="#e88"/>
    <path d="M86 132 Q100 ${preocupado ? 124 : 142} 114 132" stroke="#a33" stroke-width="3" fill="none"/>
  </g>`;
}

export function rena({ nariz = '#e53935' } = {}) {
  return `<g class="rena">
    <ellipse cx="110" cy="200" rx="70" ry="40" fill="#8d5a3b"/>
    ${[60,85,135,160].map(x=>`<rect x="${x-6}" y="225" width="12" height="60" rx="5" fill="#6d4329"/>`).join('')}
    <path d="M55 185 Q40 140 50 110" stroke="#8d5a3b" stroke-width="26" stroke-linecap="round" fill="none"/>
    <ellipse cx="46" cy="104" rx="30" ry="24" fill="#8d5a3b"/>
    <path d="M40 86 l-12-40 m6 18 l-16-6 M56 86 l10-40 m-4 18 l16-8" stroke="#6d4329" stroke-width="6" stroke-linecap="round" fill="none"/>
    <circle cx="38" cy="100" r="4" fill="#222"/>
    <circle cx="18" cy="110" r="9" fill="${nariz}"/>
  </g>`;
}

export function elfo() {
  return `<g class="elfo">
    <rect x="80" y="240" width="16" height="50" rx="6" fill="#2f9b5a"/><rect x="104" y="240" width="16" height="50" rx="6" fill="#2f9b5a"/>
    <path d="M70 170 L130 170 L140 250 L60 250Z" fill="#2f9b5a"/>
    <rect x="62" y="232" width="76" height="10" fill="#c62828"/>
    <circle cx="100" cy="130" r="38" fill="#f3c6a5"/>
    <path d="M60 128 L44 112 L64 118Z M140 128 L156 112 L136 118Z" fill="#f3c6a5"/>
    <path d="M62 116 Q100 30 160 60 Q120 70 138 116Z" fill="#c62828"/><circle cx="160" cy="60" r="9" fill="#fff"/>
    <circle cx="88" cy="132" r="4" fill="#222"/><circle cx="112" cy="132" r="4" fill="#222"/>
    <path d="M90 148 Q100 156 110 148" stroke="#a33" stroke-width="3" fill="none"/>
  </g>`;
}

export function pet(tipo = 'cachorro', corPelo = '#c98a4b') {
  if ((tipo || '').toLowerCase().startsWith('gat')) {
    return `<g class="pet">
      <ellipse cx="100" cy="250" rx="46" ry="34" fill="${corPelo}"/>
      <path d="M140 250 Q190 230 170 190" stroke="${corPelo}" stroke-width="12" stroke-linecap="round" fill="none"/>
      <circle cx="80" cy="200" r="32" fill="${corPelo}"/>
      <path d="M54 186 L58 152 L78 174Z M106 186 L102 152 L82 174Z" fill="${corPelo}"/>
      <circle cx="70" cy="198" r="4" fill="#222"/><circle cx="90" cy="198" r="4" fill="#222"/>
      <path d="M76 210 l4 4 l4-4" stroke="#222" stroke-width="2" fill="none"/>
    </g>`;
  }
  return `<g class="pet">
    <ellipse cx="110" cy="250" rx="52" ry="32" fill="${corPelo}"/>
    ${[78,100,128,146].map(x=>`<rect x="${x-6}" y="262" width="12" height="30" rx="5" fill="${corPelo}"/>`).join('')}
    <path d="M160 240 Q185 220 178 200" stroke="${corPelo}" stroke-width="10" stroke-linecap="round" fill="none"/>
    <circle cx="70" cy="210" r="32" fill="${corPelo}"/>
    <ellipse cx="44" cy="206" rx="12" ry="22" fill="#7a4a2a"/><ellipse cx="96" cy="206" rx="12" ry="22" fill="#7a4a2a"/>
    <circle cx="60" cy="206" r="4" fill="#222"/><circle cx="80" cy="206" r="4" fill="#222"/>
    <ellipse cx="70" cy="222" rx="8" ry="6" fill="#222"/>
    <path d="M64 232 Q70 238 76 232" stroke="#222" stroke-width="2" fill="none"/>
  </g>`;
}

// ---- cenários (quadro 800 x 480) ----
const estrelas = (n = 40, seed = 7) => {
  let s = seed, out = '';
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < n; i++) out += `<circle cx="${(r() * 800).toFixed(0)}" cy="${(r() * 260).toFixed(0)}" r="${(r() * 2 + 0.8).toFixed(1)}" fill="#fff" opacity="${(r() * .6 + .4).toFixed(2)}"/>`;
  return out;
};
const neve = (n = 60, seed = 3) => {
  let s = seed, out = '';
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < n; i++) out += `<circle cx="${(r() * 800).toFixed(0)}" cy="${(r() * 480).toFixed(0)}" r="${(r() * 3 + 1.5).toFixed(1)}" fill="#fff" opacity=".85"/>`;
  return out;
};
const ceuNoite = `<defs><linearGradient id="noite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1a3d"/><stop offset="1" stop-color="#2b3f7a"/></linearGradient></defs><rect width="800" height="480" fill="url(#noite)"/>`;
const lua = `<circle cx="680" cy="80" r="42" fill="#fff6d0"/><circle cx="700" cy="70" r="42" fill="#0f2048"/>`;
const chao = `<path d="M0 400 Q200 370 400 395 T800 390 V480 H0Z" fill="#eef4ff"/>`;
const casas = (yBase = 400) => [[40, 90], [150, 70], [250, 100], [520, 80], [620, 110], [720, 75]].map(([x, h], i) =>
  `<g><rect x="${x}" y="${yBase - h}" width="80" height="${h}" fill="${['#7b4b3a', '#4a5d8a', '#8a6a3a', '#5a7a4a', '#7a4a6a', '#3a6a7a'][i]}"/>
   <path d="M${x - 8} ${yBase - h} L${x + 40} ${yBase - h - 38} L${x + 88} ${yBase - h}Z" fill="#fff"/>
   <rect x="${x + 28}" y="${yBase - h + 22}" width="22" height="22" fill="#ffd96a"/></g>`).join('');
const arvore = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-12" y="0" width="24" height="34" fill="#6d4329"/>
  <path d="M-80 0 L0 -90 L80 0Z M-64 -60 L0 -140 L64 -60Z M-46 -116 L0 -180 L46 -116Z" fill="#2f7d4a"/>
  ${[[-40, -20, '#e53935'], [30, -30, '#f0b72f'], [-20, -80, '#3b6fd2'], [24, -100, '#e46aa5'], [0, -140, '#e53935'], [-50, -10, '#f0b72f']].map(([cx, cy, c]) => `<circle cx="${cx}" cy="${cy}" r="8" fill="${c}"/>`).join('')}
  <path d="M0 -196 l6 14 h15 l-12 9 l5 15 l-14-9 l-14 9 l5-15 l-12-9 h15Z" fill="#ffd54a"/></g>`;
const presente = (x, y, c = '#d23b3b', w = 60) => `<g transform="translate(${x} ${y})"><rect x="0" y="0" width="${w}" height="${w * .8}" fill="${c}"/><rect x="${w / 2 - 6}" y="0" width="12" height="${w * .8}" fill="#ffd54a"/><rect x="0" y="${w * .3}" width="${w}" height="10" fill="#ffd54a"/><path d="M${w / 2} 0 q-20-24-26-4 q6 10 26 4 q20-24 26-4 q-6 10-26 4" fill="#ffd54a"/></g>`;
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const at = (x, y, s, svg) => `<g transform="translate(${x} ${y}) scale(${s})">${svg}</g>`;

export function cena(nome, c, extra = {}) {
  const kid = (x, y, s, opts) => at(x, y, s, crianca(c, opts));
  const bicho = (x, y, s) => (c.pet ? at(x, y, s, pet(c.petTipo, c.petCor)) : '');
  const cenas = {
    capa: `${ceuNoite}${estrelas(60)}${lua}${neve(40)}${chao}${arvore(640, 380, 1)}${kid(300, 110, 0.95, { acenando: true })}${bicho(470, 260, 0.6)}${presente(120, 352, '#d23b3b')}${presente(190, 362, '#3b6fd2', 44)}`,
    janela: `<rect width="800" height="480" fill="#3a2f5a"/>
      <rect x="430" y="50" width="300" height="260" rx="10" fill="#0f2048"/>${'<g clip-path="url(#jan)">'}<clipPath id="jan"><rect x="430" y="50" width="300" height="260"/></clipPath>
      ${estrelas(30, 11).replace(/cx="(\d+)"/g, (m, x) => `cx="${430 + (+x * 300 / 800).toFixed(0)}"`).replace(/cy="(\d+)"/g, (m, y) => `cy="${50 + (+y * 0.9).toFixed(0)}"`)}
      <path d="M520 150 l8 0" stroke="#ffd54a" stroke-width="5" stroke-linecap="round"/><circle cx="600" cy="120" r="10" fill="#ffd54a"/><path d="M610 120 l60 -30" stroke="#ffd54a" stroke-width="3" stroke-dasharray="6 6"/></g>
      <rect x="430" y="50" width="300" height="260" rx="10" fill="none" stroke="#c9a36a" stroke-width="14"/><line x1="580" y1="50" x2="580" y2="310" stroke="#c9a36a" stroke-width="10"/>
      <rect x="0" y="400" width="800" height="80" fill="#6b4a33"/><rect x="40" y="300" width="200" height="110" rx="12" fill="#e9d7f5"/><rect x="40" y="280" width="70" height="40" rx="10" fill="#fff"/>
      ${kid(270, 100, 1)}${bicho(120, 230, 0.6)}`,
    elfo: `<rect width="800" height="480" fill="#3a2f5a"/><rect x="0" y="400" width="800" height="80" fill="#6b4a33"/>
      ${Array.from({ length: 14 }, (_, i) => `<circle cx="${380 + i * 10}" cy="${200 + Math.sin(i) * 30}" r="3" fill="#ffd54a"/>`).join('')}
      ${kid(170, 100, 1)}${at(470, 160, 0.8, elfo())}${bicho(40, 250, 0.55)}`,
    oficina: `<rect width="800" height="480" fill="#7a3b2b"/><rect x="0" y="0" width="800" height="40" fill="#5a2a1d"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${i * 120} 40 q60 40 120 0" stroke="#2f9b5a" stroke-width="8" fill="none"/>`).join('')}
      <rect x="0" y="400" width="800" height="80" fill="#4a2a1d"/>
      ${presente(560, 330, '#3b6fd2')}${presente(630, 340, '#2f9b5a', 50)}${presente(600, 280, '#e46aa5', 44)}
      ${at(330, 110, 0.95, noel({ preocupado: true }))}${kid(90, 100, 1)}${bicho(560, 160, 0.45)}`,
    renas: `${ceuNoite}${estrelas(50, 5)}${neve(50, 9)}${chao}
      ${at(420, 140, 0.95, rena({ nariz: '#ffd54a' }))}${at(580, 160, 0.85, rena())}
      ${kid(130, 100, 1, { lanterna: true })}${bicho(30, 260, 0.5)}`,
    treno: `${ceuNoite}${estrelas(60, 13)}${lua}${neve(30, 21)}${casas(480)}
      <g transform="translate(150 70)">
        ${at(330, 30, 0.45, rena())}${at(430, 20, 0.45, rena({ nariz: '#ffd54a' }))}
        <path d="M330 110 L250 150 M430 100 L250 150" stroke="#c9a36a" stroke-width="3"/>
        <path d="M30 210 Q20 250 60 250 L260 250 Q290 250 290 220" stroke="#e2b95a" stroke-width="8" fill="none"/>
        <path d="M40 120 L260 120 L250 210 L60 210 Q30 170 40 120Z" fill="#c62828"/>
        ${at(140, 0, 0.55, noel())}${at(50, 20, 0.5, crianca(c, { acenando: true }))}
      </g>
      <text x="400" y="78" text-anchor="middle" font-size="24" font-weight="bold" fill="#ffd54a" font-family="sans-serif">✨ ${esc(extra.cidade)} ✨</text>`,
    telhado: `${ceuNoite}${estrelas(50, 17)}${lua}${neve(40, 23)}
      <path d="M0 330 L400 200 L800 330 V480 H0Z" fill="#8a4a3a"/><rect x="520" y="170" width="70" height="110" fill="#7a3b2b"/><rect x="510" y="160" width="90" height="22" fill="#eee"/>
      ${presente(420, 230, '#2f9b5a', 50)}${kid(240, 70, 0.9)}${at(560, 60, 0.6, elfo())}`,
    manha: `<rect width="800" height="480" fill="#fdf2dc"/><rect x="0" y="400" width="800" height="80" fill="#c98a4b"/>
      <rect x="60" y="60" width="160" height="200" rx="8" fill="#bfe3ff"/><circle cx="160" cy="110" r="30" fill="#ffe27a"/>
      ${arvore(600, 400, 1.3)}${presente(470, 352, '#d23b3b')}${presente(690, 360, '#3b6fd2', 46)}
      <g transform="translate(470 336)"><rect x="0" y="0" width="70" height="22" rx="4" fill="#fff" stroke="#c9a36a"/><text x="35" y="16" font-size="13" text-anchor="middle" font-family="sans-serif" fill="#333">${esc(extra.nome)}</text></g>
      ${kid(240, 100, 1, { acenando: true })}${bicho(80, 250, 0.6)}`,
  };
  return `<svg viewBox="0 0 800 480" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${nome}">${cenas[nome]}</svg>`;
}
