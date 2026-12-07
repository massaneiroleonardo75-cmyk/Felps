// Roteiros da semana 07–13/12/2026 — Felp's Tech
// Cada cena: type + dur (s). *texto* = cor de destaque.
const P = {
  i11: { color: '#2e2e33', cam: 'vert', label: '11' },
  i13: { color: '#2b3140', cam: 'diag', label: '13' },
  i15: { color: '#8fa8bd', cam: 'diag', label: '15' },
  i16p: { color: '#b49c86', cam: 'tri', label: '16 Pro' },
  i17: { color: '#a99bc9', cam: 'pill', label: '17' },
};

const LIST = [
{
  id: 'd1-iphone13-vs-15', tag: 'COMPARATIVO', accent: '#0a84ff',
  cover: { kicker: 'COMPARATIVO', lines: ['iPhone 13', 'ou *15*?'], phones: [P.i13, P.i15], badge: 'A diferença real' },
  scenes: [
    { type: 'hook', dur: 3.2, instant: true, kicker: 'SEMINOVO', lines: ['iPhone 13 ou 15?', 'A diferença *NÃO*', 'é a bateria.'], punch: 1, y: 520, phones: [P.i13, P.i15] },
    { type: 'versus', dur: 3.0, title: 'Mesmo tamanho: tela de *6,1"*', left: { name: 'iPhone 13', sub: 'A15 Bionic · 2021', phone: P.i13 }, right: { name: 'iPhone 15', sub: 'A16 Bionic · 2023', phone: P.i15 } },
    { type: 'bars', dur: 4.6, title: 'Bateria (vídeo)', source: 'Dados oficiais da Apple', unit: 'h', max: 24, left: { name: 'iPhone 13', val: 19 }, right: { name: 'iPhone 15', val: 20, win: true }, note: 'Só *1 hora* de diferença' },
    { type: 'bars', dur: 4.6, title: 'Câmera principal', source: 'Resolução do sensor', unit: ' MP', max: 52, left: { name: 'iPhone 13', val: 12 }, right: { name: 'iPhone 15', val: 48, win: true }, note: '*4x* mais resolução no 15', accent: '#30d158' },
    { type: 'spec', dur: 5.6, title: 'O que *muda* no dia a dia', cols: ['13', '15'], rowH: 150, stagger: .6, rows: [
      ['Chip', 'A15', 'A16', 1], ['Conector', 'Lightning', 'USB-C', 1], ['Dynamic Island', '✕', '✓', 1], ['Recebe iOS 27', '✓', '✓'], ['Apple Intelligence', '✕', '✕'] ] },
    { type: 'verdict', dur: 6.2, kicker: 'VEREDITO FELP\'S TECH', cols: [
      { head: 'Vá de *iPhone 15* se:', items: ['Você fotografa muito', 'Quer USB-C (um cabo pra tudo)', 'Quer ficar mais anos com ele'] },
      { head: 'Fique no iPhone 13 se:', items: ['Preço é a prioridade', 'Usa mais WhatsApp e redes', 'A bateria está acima de 85%'] } ] },
    { type: 'cta', dur: 5.0, top: 'Comenta qual você escolhe:', keyword: '13 ou 15', lines: ['Te ajudamos a escolher', 'o seu sem erro.'], foot1: 'Originais, com garantia e *pagamento na entrega*', foot2: 'WhatsApp no link da bio · @felps.jgs' },
  ],
},
{
  id: 'd2-limite-80-bateria', tag: 'DICA DE iOS', accent: '#30d158',
  cover: { kicker: 'DICA DE BATERIA', lines: ['Ative isso', 'no seu *iPhone*'], icon: 'battery', badge: 'Leva 10 segundos' },
  scenes: [
    { type: 'hook', dur: 3.2, instant: true, kicker: 'SALVA ESSE VÍDEO', lines: ['Seu iPhone vive', 'em *100%*?', 'Ativa isso agora.'], punch: 1, y: 560, icon: 'battery' },
    { type: 'stat', dur: 4.2, kicker: 'O que mais desgasta a bateria', big: 'Calor + 100%', bigSize: 150, lines: ['carga cheia por horas', 'e o aparelho quente'], note: 'Segundo a *Apple*, limitar a carga ajuda a bateria', source: 'Fonte: suporte da Apple' },
    { type: 'path', dur: 5.6, title: 'iPhone *15 ou mais novo*', sub: 'Abre o app Ajustes e vai em:', stagger: .8, steps: [
      { label: 'Ajustes', glyph: '⚙', color: '#636366' }, { label: 'Bateria', glyph: '▮', color: '#30d158' }, { label: 'Carregamento', glyph: '⚡', color: '#30d158' }, { label: 'Limite de carga', value: '80%' } ],
      note: 'Dá pra escolher 80, 85, 90, 95 ou 100%', note2: 'Recomendado: *80%*' },
    { type: 'path', dur: 5.4, title: 'iPhone *14 ou anterior*', sub: 'Em iOS mais antigo: Saúde e Carregamento', stagger: .8, steps: [
      { label: 'Ajustes', glyph: '⚙', color: '#636366' }, { label: 'Bateria', glyph: '▮', color: '#30d158' }, { label: 'Carregamento', glyph: '⚡', color: '#30d158' }, { label: 'Carregamento Otimizado', toggle: true } ],
      note: 'Ele aprende sua rotina e segura em 80%', note2: 'até a hora que você costuma tirar da tomada' },
    { type: 'list', dur: 5.4, title: 'Bônus: confira a *saúde*', sub: 'Ajustes > Bateria > Saúde da Bateria', items: [
      { t: '*80% ou mais*: tudo certo', icon: 'check' }, { t: 'Abaixo de 80%: hora de trocar', icon: 'warn' }, { t: 'De vez em quando vai a 100%?', sub: 'Normal: é a calibração do sistema', icon: 'check' } ] },
    { type: 'cta', dur: 5.0, top: 'Comenta a saúde da sua bateria:', keyword: 'XX%', lines: ['A gente te diz se', 'ainda vale a pena.'], foot1: 'Felp\'s Tech · iPhones com *garantia*', foot2: 'WhatsApp no link da bio · @felps.jgs', accent: '#30d158' },
  ],
},
{
  id: 'd3-iphone-ja-foi-aberto', tag: 'COMPRA SEGURA', accent: '#ff9f0a',
  cover: { kicker: 'ANTES DE PAGAR', lines: ['Esse iPhone', 'já foi *aberto*?'], icon: 'warn', kickerColor: '#ff9f0a', badge: 'O próprio iPhone conta' },
  scenes: [
    { type: 'hook', dur: 3.2, instant: true, kicker: 'ANTES DE PAGAR', kickerColor: '#ff9f0a', lines: ['Esse iPhone', 'já foi *aberto*?', 'Ele mesmo te conta.'], punch: 1, y: 600, icon: 'warn' },
    { type: 'path', dur: 5.2, title: 'Checagem *1*: peças', sub: 'Ajustes > Geral > Sobre', stagger: .8, steps: [
      { label: 'Ajustes', glyph: '⚙', color: '#636366' }, { label: 'Geral', glyph: '⚙', color: '#8e8e93' }, { label: 'Sobre', glyph: 'i', color: '#0a84ff' }, { label: 'Histórico de Peças e Serviço', glyph: '⚒' } ],
      note: 'Esse item só aparece se alguma peça', note2: 'foi *trocada* ou tem problema' },
    { type: 'badges', dur: 5.6, title: 'O que cada aviso significa', items: [
      { icon: 'check', t: 'Peça Genuína da Apple', sub: 'Reparo com peça original' },
      { icon: 'warn', t: 'Peça Usada', sub: 'Original, mas veio de outro iPhone' },
      { icon: 'cross', t: 'Peça Desconhecida', sub: 'Pode não ser original: pergunte!' } ] },
    { type: 'list', dur: 6.0, title: 'Mais *3 checagens* rápidas', stagger: .9, items: [
      { t: 'Disque *#06#', sub: 'O IMEI tem que bater com a caixa e o Ajustes', icon: 'num' },
      { t: 'Saúde da bateria', sub: 'Ajustes > Bateria: ideal 80% ou mais', icon: 'num' },
      { t: 'Conta Apple desconectada', sub: 'Buscar iPhone desligado antes de pagar', icon: 'num' } ] },
    { type: 'stat', dur: 4.0, kicker: 'Resumindo', big: 'Peça trocada', bigSize: 150, lines: ['nem sempre é problema.', 'Problema é *esconder*.'] },
    { type: 'cta', dur: 5.2, top: 'Vai comprar seminovo? Comenta:', keyword: 'CHECK', lines: ['Que a gente te manda', 'o checklist completo.'], foot1: 'Felp\'s Tech: originais, *com garantia*', foot2: 'e pagamento na entrega · link da bio' },
  ],
},
{
  id: 'd4-16pro-seminovo-vs-17', tag: 'COMPARATIVO', accent: '#bf5af2',
  cover: { kicker: 'CUSTO-BENEFÍCIO', lines: ['16 Pro seminovo', 'ou *17 lacrado*?'], phones: [P.i16p, P.i17], size: 110, badge: 'Qual vale mais hoje' },
  scenes: [
    { type: 'hook', dur: 3.4, instant: true, kicker: 'CUSTO-BENEFÍCIO', lines: ['16 Pro seminovo', 'ou *17 lacrado*?', 'Depende de 1 coisa.'], punch: 1, y: 520, size: 96, phones: [P.i16p, P.i17] },
    { type: 'versus', dur: 3.0, title: 'Os dois com tela de *6,3" a 120 Hz*', left: { name: 'iPhone 16 Pro', sub: 'A18 Pro · titânio', phone: P.i16p }, right: { name: 'iPhone 17', sub: 'A19 · alumínio', phone: P.i17 } },
    { type: 'bars', dur: 4.6, title: 'Bateria (vídeo)', source: 'Dados oficiais da Apple', unit: 'h', max: 33, left: { name: '16 Pro', val: 27 }, right: { name: '17', val: 30, win: true }, note: '*+3 horas* pro iPhone 17' },
    { type: 'bars', dur: 4.6, title: 'Zoom óptico', source: 'Teleobjetiva vs. recorte do sensor', unit: 'x', max: 5.5, left: { name: '16 Pro', val: 5, win: true }, right: { name: '17', val: 2 }, note: 'O *16 Pro* aproxima muito mais', accent: '#ff9f0a' },
    { type: 'spec', dur: 5.6, title: 'Ponto a ponto', cols: ['16 Pro', '17'], rowH: 150, stagger: .6, rows: [
      ['Câmera frontal', '12 MP', '18 MP', 1], ['Armaz. inicial', '128 GB', '256 GB', 1], ['Teleobjetiva', '✓', '✕', 0], ['Apple Intelligence', '✓', '✓'], ['Estado', 'Seminovo', 'Lacrado', 1] ] },
    { type: 'verdict', dur: 6.2, kicker: 'VEREDITO FELP\'S TECH', cols: [
      { head: 'Vá de *16 Pro* se:', items: ['Você usa muito o zoom', 'Filma shows, viagens, filhos', 'Quer acabamento em titânio'] },
      { head: 'Vá de *17* se:', items: ['Bateria é prioridade', 'Faz muita selfie e chamada', 'Quer o aparelho zero, na caixa'] } ] },
    { type: 'cta', dur: 5.0, top: 'Comenta o seu time:', keyword: 'PRO ou 17', lines: ['E chama no WhatsApp', 'pra ver o preço de hoje.'], foot1: 'Lacrados e seminovos *com garantia*', foot2: 'Link da bio · @felps.jgs' },
  ],
},
{
  id: 'd5-liberar-espaco', tag: 'DICA DE iOS', accent: '#0a84ff',
  cover: { kicker: 'ARMAZENAMENTO CHEIO?', lines: ['Libere espaço', 'sem *perder* fotos'], icon: 'storage', badge: '2 ajustes escondidos' },
  scenes: [
    { type: 'hook', dur: 3.2, instant: true, kicker: 'ARMAZENAMENTO CHEIO?', lines: ['Libere GBs', 'sem *perder*', 'nenhuma foto.'], punch: 1, y: 600, sub: 'Salva pra fazer agora 👇', subY: 1130 },
    { type: 'path', dur: 5.2, title: 'Passo *1*: veja o que pesa', sub: 'O iPhone mostra app por app', stagger: .8, steps: [
      { label: 'Ajustes', glyph: '⚙', color: '#636366' }, { label: 'Geral', glyph: '⚙', color: '#8e8e93' }, { label: 'Armazenamento do iPhone', glyph: '▤', color: '#8e8e93' }, { label: 'Lista por tamanho', value: 'GB' } ],
      note: 'Os maiores aparecem no topo:', note2: 'geralmente *Fotos, WhatsApp e jogos*' },
    { type: 'path', dur: 5.6, title: 'Passo *2*: apps parados', sub: 'Na mesma tela, ative:', stagger: .8, steps: [
      { label: 'Armazenamento do iPhone', glyph: '▤', color: '#8e8e93' }, { label: 'Recomendações', glyph: '★', color: '#ff9f0a' }, { label: 'Desinstalar Apps Não Usados', toggle: true } ],
      note: 'Remove o app, mas *mantém seus dados*.', note2: 'Baixou de novo, tá tudo lá.' },
    { type: 'path', dur: 5.6, title: 'Passo *3*: fotos leves', sub: 'Para quem usa Fotos do iCloud', stagger: .8, steps: [
      { label: 'Ajustes', glyph: '⚙', color: '#636366' }, { label: 'Fotos', glyph: '✿', color: '#ff9f0a' }, { label: 'Otimizar Armazenamento', toggle: true } ],
      note: 'O original fica no iCloud e o iPhone', note2: 'guarda uma versão *mais leve*' },
    { type: 'stat', dur: 4.2, kicker: 'Vai trocar de iPhone?', big: '256 GB', bigSize: 220, lines: ['se você filma muito', 'ou guarda tudo no celular'], accent: '#30d158' },
    { type: 'cta', dur: 5.0, top: 'Quanto sobra no seu? Comenta:', keyword: 'XX GB', lines: ['E manda esse vídeo', 'pra quem vive sem espaço.'], foot1: 'Felp\'s Tech · iPhones *com garantia*', foot2: 'WhatsApp no link da bio · @felps.jgs' },
  ],
},
{
  id: 'd6-iphone11-em-2026', tag: 'VALE A PENA?', accent: '#ff9f0a',
  cover: { kicker: 'O USADO Nº1 DO BRASIL', lines: ['iPhone 11', 'em *2026*?'], phones: [P.i11], badge: 'Ainda vale a pena?' },
  scenes: [
    { type: 'hook', dur: 3.2, instant: true, kicker: 'O USADO Nº1 DO BRASIL', lines: ['iPhone 11', 'em *2026*:', 'ainda vale?'], punch: 1, y: 520, phones: [P.i11] },
    { type: 'stat', dur: 4.4, kicker: 'Lançado em 2019 e ainda', big: '#1', bigSize: 300, lines: ['entre os usados mais', 'vendidos do Brasil'], source: 'Trocafone (2025) e OLX (jan–set/2026)' },
    { type: 'list', dur: 5.6, title: 'O que *joga a favor*', stagger: .8, items: [
      { t: 'Recebe o *iOS 27*', sub: 'Apple confirmou o suporte', icon: 'check' },
      { t: 'Roda WhatsApp, redes e banco', sub: 'Chip A13 ainda dá conta do básico', icon: 'check' },
      { t: 'Câmera dupla de 12 MP', sub: 'Com ultra-angular', icon: 'check' } ] },
    { type: 'list', dur: 5.6, title: 'O que *pesa contra*', accent: '#ff453a', stagger: .8, items: [
      { t: 'Sem Apple Intelligence', sub: 'Nem a nova Siri', icon: 'cross' },
      { t: 'Tela LCD', sub: 'Sem o preto profundo do OLED', icon: 'warn' },
      { t: 'Bateria de 7 anos', sub: 'Confira a saúde antes de comprar', icon: 'warn' } ] },
    { type: 'verdict', dur: 6.0, kicker: 'VEREDITO FELP\'S TECH', cols: [
      { head: 'Vale *SIM* se:', items: ['É o primeiro iPhone', 'O orçamento está curto', 'A bateria está acima de 85%'] },
      { head: 'Pule para 13 ou 15 se:', items: ['Quer ficar 3+ anos com ele', 'Liga para câmera e tela', 'Quer o conector mais novo'] } ] },
    { type: 'cta', dur: 5.0, top: 'Tá com um iPhone 11 aí? Comenta:', keyword: 'TROCA', lines: ['Que a gente te mostra', 'o upgrade ideal.'], foot1: 'Felp\'s Tech · *consulte sua troca*', foot2: 'WhatsApp no link da bio · @felps.jgs' },
  ],
},
{
  id: 'd7-natal-iphone-seguro', tag: 'FELP\'S TECH', accent: '#ff453a',
  cover: { kicker: 'FALTAM 12 DIAS', lines: ['iPhone de', '*Natal* sem medo'], phones: [P.i17, P.i16p], vs: false, badge: 'Pagamento na entrega' },
  scenes: [
    { type: 'hook', dur: 3.2, instant: true, kicker: 'FALTAM 12 DIAS PRO NATAL', kickerColor: '#ff453a', lines: ['Vai dar iPhone', 'de *Natal*?', 'Sem cair em golpe.'], punch: 1, y: 520, phones: [P.i17, P.i16p], vs: false },
    { type: 'stat', dur: 3.8, kicker: 'Aqui na Felp\'s Tech você', big: 'Paga na entrega', bigSize: 130, lines: ['Recebe, confere e só', 'depois paga. *Simples.*'] },
    { type: 'list', dur: 6.2, title: 'Por que comprar *com a gente*', stagger: .7, items: [
      { t: 'Originais e com *garantia*', icon: 'check' }, { t: 'Lacrados e seminovos selecionados', icon: 'check' },
      { t: 'Entrega *grátis* em Jaraguá do Sul', icon: 'check' }, { t: 'Envio para todo o Brasil', icon: 'check' },
      { t: 'Seu iPhone usado na troca', sub: 'Consulte a avaliação', icon: 'check' } ], rowH: 140 },
    { type: 'list', dur: 5.6, title: 'Como comprar em *3 passos*', stagger: .8, items: [
      { t: 'Chama no WhatsApp', sub: 'Link na bio', icon: 'num' }, { t: 'Escolhe modelo e memória', sub: 'Te ajudamos a decidir', icon: 'num' },
      { t: 'Recebe e paga na entrega', sub: 'Sem susto', icon: 'num', hl: true } ] },
    { type: 'cta', dur: 5.6, top: 'Comenta e receba os modelos:', keyword: 'NATAL', lines: ['Te mandamos os iPhones', 'disponíveis hoje.'], foot1: 'Felp\'s Tech · iPhone em *Jaraguá do Sul*', foot2: 'WhatsApp no link da bio · @felps.jgs' },
  ],
},
];
// garante 34 s (meta 30–45 s): estica cenas proporcionalmente para dar tempo de leitura
LIST.forEach(v => { const T = v.scenes.reduce((a, s) => a + s.dur, 0); const k = Math.max(1, 34 / T); v.scenes.forEach(s => s.dur = +(s.dur * k).toFixed(2)); });
module.exports = LIST;
