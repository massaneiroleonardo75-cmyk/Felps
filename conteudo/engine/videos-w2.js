// Roteiros da semana 15–21/12/2026 — Felp's Tech
// Campeões da semana 1: COMPARATIVO / VALE A PENA (maior tempo assistido) e COMPRA SEGURA (mais saves e shares).
// dur = tempo mínimo da cena; a narração enxuta (say) é encaixada no início de cada cena.
const P = {
  i12: { color: '#35577d', cam: 'vert', label: '12' },
  i13p: { color: '#9fb6cd', cam: 'tri', label: '13 Pro' },
  i14: { color: '#4a4f63', cam: 'diag', label: '14' },
  i15: { color: '#8fa8bd', cam: 'diag', label: '15' },
  i16: { color: '#4c6ea8', cam: 'vert', label: '16' },
  i16p: { color: '#b49c86', cam: 'tri', label: '16 Pro' },
  i17: { color: '#a99bc9', cam: 'pill', label: '17' },
};

const LIST = [
{
  id: 'e1-iphone15-vs-16', tag: 'COMPARATIVO', accent: '#0a84ff',
  cover: { kicker: 'COMPARATIVO', lines: ['iPhone 15', 'ou *16*?'], phones: [P.i15, P.i16], badge: 'A diferença é a IA' },
  scenes: [
    { type: 'hook', dur: 3.4, instant: true, kicker: 'QUAL COMPRAR', lines: ['iPhone 15 ou 16?', 'A diferença *NÃO*', 'é a câmera.'], punch: 1, y: 520, phones: [P.i15, P.i16],
      say: '[excited] iPhone quinze ou dezesseis? A diferença não é a câmera.' },
    { type: 'versus', dur: 3.6, title: 'Mesma tela: *6,1"*', left: { name: 'iPhone 15', sub: 'A16 Bionic · 2023', phone: P.i15 }, right: { name: 'iPhone 16', sub: 'A18 · 2024', phone: P.i16 },
      say: 'Mesma tela, e os dois com quarenta e oito mega.' },
    { type: 'bars', dur: 5.0, title: 'Bateria (vídeo)', source: 'Dados oficiais da Apple', unit: 'h', max: 24, left: { name: 'iPhone 15', val: 20 }, right: { name: 'iPhone 16', val: 22, win: true }, note: '*+2 horas* no 16', accent: '#30d158',
      say: 'Na bateria, o dezesseis dura duas horas a mais.' },
    { type: 'spec', dur: 6.6, title: 'O que *muda* de verdade', cols: ['15', '16'], rowH: 150, stagger: .6, rows: [
      ['Apple Intelligence', '✕', '✓', 1], ['Nova Siri', '✕', '✓', 1], ['Botão de Ação', '✕', '✓', 1], ['Controle da Câmera', '✕', '✓', 1], ['Câmera principal', '48 MP', '48 MP'] ],
      say: 'Mas só o dezesseis tem Apple Intelligence, a nova Siri e os botões novos.' },
    { type: 'verdict', dur: 7.0, kicker: 'VEREDITO FELP\'S TECH', cols: [
      { head: 'Vá de *iPhone 16* se:', items: ['Quer a nova Siri e a IA', 'Vai ficar 4+ anos com ele', 'Bateria é prioridade'] },
      { head: 'Fique no iPhone 15 se:', items: ['Preço é a prioridade', 'Não liga para IA', 'Quer USB-C e 48 MP gastando menos'] } ],
      say: 'Quer IA e ficar anos com ele? Dezesseis. Quer economizar? O quinze resolve.' },
    { type: 'cta', dur: 6.0, top: 'Comenta qual você escolhe:', keyword: '15 ou 16', lines: ['Te ajudamos a escolher', 'o seu sem erro.'], foot1: 'Originais, com garantia e *pagamento na entrega*', foot2: 'WhatsApp no link da bio · @felps.jgs',
      say: 'Comenta o seu e chama a Felps Tech.' },
  ],
},
{
  id: 'e2-icloud-bloqueado', tag: 'COMPRA SEGURA', accent: '#ff9f0a',
  cover: { kicker: 'ANTES DE PAGAR', lines: ['iPhone com', '*iCloud* preso?'], icon: 'warn', kickerColor: '#ff9f0a', badge: 'Confira em 1 minuto' },
  scenes: [
    { type: 'hook', dur: 3.4, instant: true, kicker: 'ANTES DE PAGAR', kickerColor: '#ff9f0a', lines: ['iPhone com', '*iCloud* preso', 'não funciona.'], punch: 1, y: 600, icon: 'warn',
      say: '[serious] iPhone com iCloud preso não funciona.' },
    { type: 'stat', dur: 4.6, kicker: 'O nome disso é', big: 'Bloqueio de Ativação', bigSize: 96, lines: ['Sem a senha do dono,', 'ninguém ativa o iPhone'], source: 'Fonte: suporte da Apple',
      say: 'Sem a senha do antigo dono, ninguém ativa.' },
    { type: 'path', dur: 6.0, title: 'Checagem *1*: Buscar', sub: 'Peça pro vendedor abrir na sua frente', stagger: .8, steps: [
      { label: 'Ajustes', glyph: '⚙', color: '#636366' }, { label: 'Nome do vendedor', glyph: '●', color: '#8e8e93' }, { label: 'Buscar', glyph: '◎', color: '#30d158' }, { label: 'Buscar iPhone', value: 'Desativado' } ],
      note: 'Tem que estar *desativado*', note2: 'antes de você pagar',
      say: 'Na sua frente: Buscar iPhone desativado.' },
    { type: 'list', dur: 6.4, title: 'Mais *2 checagens*', stagger: .9, items: [
      { t: 'Apagar Conteúdo e Ajustes', sub: 'Feito na sua frente, até a tela de Olá', icon: 'num' },
      { t: '"Bloqueado para o Proprietário"?', sub: 'Apareceu isso: não pague', icon: 'num', hl: true } ],
      say: 'Depois, apagar tudo na hora. Se aparecer bloqueado, não pague.' },
    { type: 'stat', dur: 4.4, kicker: 'Resumindo', big: 'Não testou?', bigSize: 170, lines: ['Não paga.', '*Simples assim.*'],
      say: 'Não testou? Não paga.' },
    { type: 'cta', dur: 6.0, top: 'Vai comprar seminovo? Comenta:', keyword: 'ICLOUD', lines: ['Que a gente te manda', 'o passo a passo.'], foot1: 'Felp\'s Tech: originais, *com garantia*', foot2: 'e pagamento na entrega · link da bio',
      say: 'Comenta iCloud que a gente te manda o passo a passo.' },
  ],
},
{
  id: 'e3-iphone12-em-2026', tag: 'VALE A PENA?', accent: '#ff9f0a',
  cover: { kicker: 'LANÇADO EM 2020', lines: ['iPhone 12', 'em *2026*?'], phones: [P.i12], badge: 'Ainda vale a pena?' },
  scenes: [
    { type: 'hook', dur: 3.4, instant: true, kicker: 'LANÇADO EM 2020', lines: ['iPhone 12', 'em *2026*:', 'ainda vale?'], punch: 1, y: 520, phones: [P.i12],
      say: '[curious] iPhone doze em 2026: ainda vale?' },
    { type: 'list', dur: 6.0, title: 'O que *joga a favor*', stagger: .8, items: [
      { t: 'Tela *OLED* de 6,1"', sub: 'Preto profundo, ao contrário do 11', icon: 'check' },
      { t: 'Tem *5G* e MagSafe', sub: 'Carregador magnético', icon: 'check' },
      { t: 'Recebe o iOS 27', sub: 'Segue com atualizações', icon: 'check' } ],
      say: 'A favor: tela OLED, 5G e MagSafe.' },
    { type: 'list', dur: 6.0, title: 'O que *pesa contra*', accent: '#ff453a', stagger: .8, items: [
      { t: 'Sem Apple Intelligence', sub: 'Nem a nova Siri', icon: 'cross' },
      { t: 'Bateria menor', sub: 'Confira a saúde antes de comprar', icon: 'warn' },
      { t: 'Ainda é Lightning', sub: 'Sem USB-C', icon: 'warn' } ],
      say: 'Contra: sem IA, bateria menor e ainda Lightning.' },
    { type: 'bars', dur: 5.0, title: 'Bateria (vídeo)', source: 'Dados oficiais da Apple', unit: 'h', max: 22, left: { name: 'iPhone 12', val: 17 }, right: { name: 'iPhone 13', val: 19, win: true }, note: 'O 13 dura *2h a mais*', accent: '#30d158',
      say: 'Do lado do treze, perde duas horas.' },
    { type: 'verdict', dur: 6.6, kicker: 'VEREDITO FELP\'S TECH', cols: [
      { head: 'Vale *SIM* se:', items: ['O orçamento está curto', 'Quer tela OLED pagando pouco', 'A bateria está acima de 85%'] },
      { head: 'Pule para o 13 se:', items: ['Bateria é prioridade', 'Quer ficar 3+ anos com ele', 'Usa o celular o dia todo'] } ],
      say: 'Vale se o orçamento é curto. Pra durar mais, vá de treze.' },
    { type: 'cta', dur: 6.0, top: 'Tá com um iPhone antigo aí? Comenta:', keyword: 'TROCA', lines: ['Que a gente te mostra', 'o upgrade ideal.'], foot1: 'Felp\'s Tech · *consulte sua troca*', foot2: 'WhatsApp no link da bio · @felps.jgs',
      say: 'Comenta troca que a gente te mostra o upgrade.' },
  ],
},
{
  id: 'e4-13pro-vs-15', tag: 'COMPARATIVO', accent: '#bf5af2',
  cover: { kicker: 'CUSTO-BENEFÍCIO', lines: ['13 Pro seminovo', 'ou *15*?'], phones: [P.i13p, P.i15], size: 110, badge: 'Tem pegadinha' },
  scenes: [
    { type: 'hook', dur: 3.4, instant: true, kicker: 'CUSTO-BENEFÍCIO', lines: ['13 Pro seminovo', 'ou *15*?', 'Tem pegadinha.'], punch: 1, y: 520, size: 96, phones: [P.i13p, P.i15],
      say: '[excited] Treze Pro seminovo ou quinze? Tem pegadinha.' },
    { type: 'versus', dur: 3.6, title: 'Os dois com tela de *6,1"*', left: { name: 'iPhone 13 Pro', sub: 'A15 Bionic · 2021', phone: P.i13p }, right: { name: 'iPhone 15', sub: 'A16 Bionic · 2023', phone: P.i15 },
      say: 'Os dois com a mesma tela.' },
    { type: 'bars', dur: 5.0, title: 'Taxa de atualização', source: 'Tela ProMotion vs. tela padrão', unit: ' Hz', max: 130, left: { name: '13 Pro', val: 120, win: true }, right: { name: '15', val: 60 }, note: 'Tela *mais fluida* no 13 Pro', accent: '#ff9f0a',
      say: 'Mas o Pro roda a cento e vinte hertz. O quinze, a sessenta.' },
    { type: 'spec', dur: 6.6, title: 'Ponto a ponto', cols: ['13 Pro', '15'], rowH: 150, stagger: .6, rows: [
      ['Teleobjetiva 3x', '✓', '✕', 0], ['Bateria (vídeo)', '22 h', '20 h', 0], ['Câmera principal', '12 MP', '48 MP', 1], ['Conector', 'Lightning', 'USB-C', 1], ['Dynamic Island', '✕', '✓', 1] ],
      say: 'O Pro tem zoom e mais bateria. O quinze, quarenta e oito mega e USB-C.' },
    { type: 'verdict', dur: 6.8, kicker: 'VEREDITO FELP\'S TECH', cols: [
      { head: 'Vá de *13 Pro* se:', items: ['Quer tela fluida de 120 Hz', 'Usa muito o zoom', 'Bateria é prioridade'] },
      { head: 'Vá de *15* se:', items: ['Quer foto com mais detalhe', 'Quer um cabo USB-C pra tudo', 'Quer um aparelho mais novo'] } ],
      say: 'Tela e zoom? Treze Pro. Foto e USB-C? Quinze.' },
    { type: 'cta', dur: 6.0, top: 'Comenta o seu time:', keyword: 'PRO ou 15', lines: ['E chama no WhatsApp', 'pra ver o preço de hoje.'], foot1: 'Lacrados e seminovos *com garantia*', foot2: 'Link da bio · @felps.jgs',
      say: 'Comenta o seu time.' },
  ],
},
{
  id: 'e5-sinais-iphone-roubado', tag: 'COMPRA SEGURA', accent: '#ff453a',
  cover: { kicker: 'ANÚNCIO DE iPHONE', lines: ['Barato demais?', 'Pode ser *roubado*'], icon: 'warn', kickerColor: '#ff453a', badge: '5 sinais de alerta' },
  scenes: [
    { type: 'hook', dur: 3.4, instant: true, kicker: 'ANÚNCIO DE iPHONE', kickerColor: '#ff453a', lines: ['Barato demais?', 'Pode ser', '*roubado*.'], punch: 2, y: 600, icon: 'warn',
      say: '[serious] iPhone barato demais no anúncio? Pode ser roubado.' },
    { type: 'list', dur: 8.4, title: '*5 sinais* de alerta', stagger: .8, rowH: 140, items: [
      { t: 'Preço muito abaixo do mercado', icon: 'warn' }, { t: 'Sem nota fiscal nem caixa', icon: 'warn' },
      { t: 'Só aceita Pix adiantado', icon: 'warn' }, { t: 'Não deixa abrir os Ajustes', icon: 'warn' },
      { t: 'IMEI diferente da caixa', icon: 'cross', hl: true } ],
      say: 'Preço muito baixo, sem nota, só Pix adiantado ou não deixa abrir os Ajustes? Desconfie.' },
    { type: 'path', dur: 6.0, title: 'Confira o *IMEI*', sub: 'Disque *#06# ou vá em:', stagger: .8, steps: [
      { label: 'Ajustes', glyph: '⚙', color: '#636366' }, { label: 'Geral', glyph: '⚙', color: '#8e8e93' }, { label: 'Sobre', glyph: 'i', color: '#0a84ff' }, { label: 'IMEI', value: '35 ···' } ],
      note: 'Tem que bater com a *caixa*', note2: 'e com a nota fiscal',
      say: 'E confira o IMEI: tem que bater com a caixa.' },
    { type: 'stat', dur: 5.0, kicker: 'Comprou roubado?', big: 'Prejuízo', bigSize: 190, lines: ['O aparelho pode ser bloqueado', 'e quem perde é *você*.'], accent: '#ff453a',
      say: 'Se for roubado, pode ser bloqueado, e quem perde é você.' },
    { type: 'cta', dur: 6.6, top: 'Compre de quem dá nota. Comenta:', keyword: 'SEGURO', lines: ['Que a gente te manda', 'o checklist completo.'], foot1: 'Felp\'s Tech: nota, *garantia* e', foot2: 'pagamento na entrega · link da bio',
      say: 'Na Felps Tech, nota, garantia e pagamento na entrega.' },
  ],
},
{
  id: 'e6-iphone14-vs-15', tag: 'COMPARATIVO', accent: '#0a84ff',
  cover: { kicker: 'COMPARATIVO', lines: ['iPhone 14', 'ou *15*?'], phones: [P.i14, P.i15], badge: 'Não é só o USB-C' },
  scenes: [
    { type: 'hook', dur: 3.4, instant: true, kicker: 'SEMINOVO', lines: ['iPhone 14 ou 15?', 'Não é só', 'o *USB-C*.'], punch: 2, y: 520, phones: [P.i14, P.i15],
      say: '[excited] Quatorze ou quinze? Não é só o USB-C.' },
    { type: 'versus', dur: 3.6, title: 'Mesma tela: *6,1"*', left: { name: 'iPhone 14', sub: 'A15 Bionic · 2022', phone: P.i14 }, right: { name: 'iPhone 15', sub: 'A16 Bionic · 2023', phone: P.i15 },
      say: 'Mesma tela de seis vírgula um.' },
    { type: 'bars', dur: 5.0, title: 'Câmera principal', source: 'Resolução do sensor', unit: ' MP', max: 52, left: { name: 'iPhone 14', val: 12 }, right: { name: 'iPhone 15', val: 48, win: true }, note: '*4x* mais resolução no 15', accent: '#30d158',
      say: 'Câmera: doze contra quarenta e oito mega.' },
    { type: 'spec', dur: 6.6, title: 'O resto, ponto a ponto', cols: ['14', '15'], rowH: 150, stagger: .6, rows: [
      ['Conector', 'Lightning', 'USB-C', 1], ['Dynamic Island', '✕', '✓', 1], ['Bateria (vídeo)', '20 h', '20 h'], ['Recebe iOS 27', '✓', '✓'], ['Apple Intelligence', '✕', '✕'] ],
      say: 'USB-C e Dynamic Island no quinze. Bateria igual, e nenhum tem IA.' },
    { type: 'verdict', dur: 6.6, kicker: 'VEREDITO FELP\'S TECH', cols: [
      { head: 'Vá de *iPhone 15* se:', items: ['Você fotografa muito', 'Quer um cabo USB-C pra tudo', 'Quer ficar mais anos com ele'] },
      { head: 'Fique no iPhone 14 se:', items: ['Preço é a prioridade', 'Usa mais WhatsApp e redes', 'A bateria está acima de 85%'] } ],
      say: 'Foto e um cabo só? Quinze. Economia? Quatorze.' },
    { type: 'cta', dur: 6.0, top: 'Comenta qual você escolhe:', keyword: '14 ou 15', lines: ['Te ajudamos a escolher', 'o seu sem erro.'], foot1: 'Originais, com garantia e *pagamento na entrega*', foot2: 'WhatsApp no link da bio · @felps.jgs',
      say: 'Comenta o seu.' },
  ],
},
{
  id: 'e7-natal-ultima-semana', tag: 'FELP\'S TECH', accent: '#ff453a',
  cover: { kicker: 'FALTAM 4 DIAS', lines: ['Ainda dá tempo', 'pro *Natal*'], phones: [P.i17, P.i16p], vs: false, badge: 'Pagamento na entrega' },
  scenes: [
    { type: 'hook', dur: 3.4, instant: true, kicker: 'FALTAM 4 DIAS PRO NATAL', kickerColor: '#ff453a', lines: ['iPhone de Natal?', 'Ainda dá', '*tempo*.'], punch: 2, y: 520, phones: [P.i17, P.i16p], vs: false,
      say: '[excited] Ainda dá tempo de dar iPhone de Natal.' },
    { type: 'verdict', dur: 7.4, kicker: 'LACRADO OU SEMINOVO?', cols: [
      { head: 'Vá de *lacrado* se:', items: ['É presente com caixa zerada', 'Quer o modelo mais novo', 'Quer estrear o aparelho'] },
      { head: 'Vá de *seminovo* se:', items: ['Quer mais iPhone pelo preço', 'Quer um Pro gastando menos', 'Topa um aparelho conferido'] } ],
      say: 'Lacrado ou seminovo, todos originais e com garantia.' },
    { type: 'stat', dur: 5.0, kicker: 'Em Jaraguá do Sul', big: 'Entrega grátis', bigSize: 130, lines: ['e envio para todo o Brasil.', '*Paga na entrega.*'],
      say: 'Entrega grátis em Jaraguá, e você paga na entrega.' },
    { type: 'list', dur: 6.4, title: 'Como comprar em *3 passos*', stagger: .8, items: [
      { t: 'Chama no WhatsApp', sub: 'Link na bio', icon: 'num' }, { t: 'Escolhe modelo e memória', sub: 'Te ajudamos a decidir', icon: 'num' },
      { t: 'Recebe e paga na entrega', sub: 'Sem susto', icon: 'num', hl: true } ],
      say: 'Chama no WhatsApp, escolhe e recebe.' },
    { type: 'cta', dur: 7.4, top: 'Comenta e receba os modelos:', keyword: 'NATAL', lines: ['Te mandamos os iPhones', 'disponíveis hoje.'], foot1: 'Felp\'s Tech · iPhone em *Jaraguá do Sul*', foot2: 'WhatsApp no link da bio · @felps.jgs',
      say: 'Comenta Natal.' },
  ],
},
];
LIST.forEach(v => { v.minDur = true; });
module.exports = LIST;
