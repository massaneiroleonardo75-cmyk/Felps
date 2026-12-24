// Roteiros da semana 23–29/12/2026 — Felp's Tech
// Campeões da semana 2: COMPARATIVO "A ou B?" (maior tempo assistido, menor skip) e VALE A PENA EM 2026.
// Cortado: listas de "sinais de alerta" (e5: 242 views, 60% de skip). Compra segura fica só no formato "teste na sua frente" (e2).
// dur = tempo mínimo da cena; a narração enxuta (say) é encaixada no início de cada cena.
const P = {
  i13: { color: '#d8d0c8', cam: 'diag', label: '13' },
  i14: { color: '#4a4f63', cam: 'diag', label: '14' },
  i14p: { color: '#5a4e6b', cam: 'tri', label: '14 Pro' },
  i15: { color: '#8fa8bd', cam: 'diag', label: '15' },
  i15p: { color: '#a7a39a', cam: 'tri', label: '15 Pro' },
  i16: { color: '#4c6ea8', cam: 'vert', label: '16' },
  i16p: { color: '#b49c86', cam: 'tri', label: '16 Pro' },
  i17: { color: '#a99bc9', cam: 'pill', label: '17' },
};

const LIST = [
{
  id: 'f1-iphone13-vs-14', tag: 'COMPARATIVO', accent: '#0a84ff',
  cover: { kicker: 'COMPARATIVO', lines: ['iPhone 13', 'ou *14*?'], phones: [P.i13, P.i14], badge: 'Quase iguais. Quase.' },
  scenes: [
    { type: 'hook', dur: 3.4, instant: true, kicker: 'SEMINOVO', lines: ['iPhone 13 ou 14?', 'Por fora,', '*iguais*.'], punch: 2, y: 520, phones: [P.i13, P.i14],
      say: '[excited] Treze ou quatorze? Por fora, quase iguais.' },
    { type: 'versus', dur: 3.6, title: 'Mesmo chip: *A15*', left: { name: 'iPhone 13', sub: 'A15 Bionic · 2021', phone: P.i13 }, right: { name: 'iPhone 14', sub: 'A15 Bionic · 2022', phone: P.i14 },
      say: 'Mesmo chip e mesma tela.' },
    { type: 'bars', dur: 5.0, title: 'Bateria (vídeo)', source: 'Dados oficiais da Apple', unit: 'h', max: 22, left: { name: 'iPhone 13', val: 19 }, right: { name: 'iPhone 14', val: 20, win: true }, note: '*Só 1 hora* de diferença', accent: '#30d158',
      say: 'Bateria? Só uma hora a mais.' },
    { type: 'spec', dur: 6.6, title: 'O que *muda* de verdade', cols: ['13', '14'], rowH: 150, stagger: .6, rows: [
      ['Detecção de Acidente', '✕', '✓', 1], ['Selfie com foco automático', '✕', '✓', 1], ['Modo Ação (vídeo)', '✕', '✓', 1], ['Câmera principal', '12 MP', '12 MP'], ['Conector', 'Lightning', 'Lightning'] ],
      say: 'O quatorze tem detecção de acidente e selfie com foco automático.' },
    { type: 'verdict', dur: 6.6, kicker: 'VEREDITO FELP\'S TECH', cols: [
      { head: 'Fique no *iPhone 13* se:', items: ['Preço é a prioridade', 'Usa mais WhatsApp e redes', 'A bateria está acima de 85%'] },
      { head: 'Vá de *iPhone 14* se:', items: ['Dirige ou viaja muito', 'Faz muita selfie e vídeo', 'A diferença de preço é pequena'] } ],
      say: 'Economia? Treze. Segurança e selfie? Quatorze.' },
    { type: 'cta', dur: 6.0, top: 'Comenta qual você escolhe:', keyword: '13 ou 14', lines: ['Te ajudamos a escolher', 'o seu sem erro.'], foot1: 'Originais, com garantia e *pagamento na entrega*', foot2: 'WhatsApp no link da bio · @felps.jgs',
      say: 'Comenta o seu.' },
  ],
},
{
  id: 'f2-bateria-antes-de-pagar', tag: 'COMPRA SEGURA', accent: '#ff9f0a',
  cover: { kicker: 'ANTES DE PAGAR', lines: ['Confira a', '*bateria*'], icon: 'warn', kickerColor: '#ff9f0a', badge: 'Teste em 30 segundos' },
  scenes: [
    { type: 'hook', dur: 3.4, instant: true, kicker: 'IPHONE SEMINOVO', kickerColor: '#ff9f0a', lines: ['Antes de pagar,', 'confira a', '*bateria*.'], punch: 2, y: 600, icon: 'warn',
      say: '[serious] Vai comprar seminovo? Confira a bateria antes.' },
    { type: 'path', dur: 6.0, title: 'Peça pra abrir *na sua frente*', sub: 'Leva 30 segundos', stagger: .8, steps: [
      { label: 'Ajustes', glyph: '⚙', color: '#636366' }, { label: 'Bateria', glyph: '▮', color: '#30d158' }, { label: 'Saúde e Carregamento', glyph: '♥', color: '#30d158' }, { label: 'Capacidade Máxima', value: '87%' } ],
      note: 'Acima de *85%*: tranquilo', note2: 'é o que vale olhar primeiro',
      say: 'Ajustes, Bateria, Saúde: veja a capacidade máxima.' },
    { type: 'stat', dur: 4.6, kicker: 'Abaixo de', big: '80%', bigSize: 220, lines: ['A bateria já está desgastada', 'e isso conta no *preço*.'], accent: '#ff453a', source: 'Referência: suporte da Apple',
      say: 'Abaixo de oitenta por cento, já pede troca.' },
    { type: 'list', dur: 6.4, title: 'Mais *2 checagens*', stagger: .9, items: [
      { t: 'Apareceu "Peça Desconhecida"?', sub: 'Bateria trocada sem peça original', icon: 'num', hl: true },
      { t: 'iPhone 15 ou mais novo?', sub: 'Veja os ciclos em Ajustes > Geral > Sobre', icon: 'num' } ],
      say: 'Peça desconhecida? Não é original. Do quinze pra frente, veja os ciclos.' },
    { type: 'stat', dur: 4.4, kicker: 'Resumindo', big: 'Bateria ruim?', bigSize: 150, lines: ['Negocia o preço', '*ou não leva.*'],
      say: 'Bateria ruim? Negocia ou não leva.' },
    { type: 'cta', dur: 6.0, top: 'Vai comprar seminovo? Comenta:', keyword: 'BATERIA', lines: ['Que a gente te manda', 'o checklist completo.'], foot1: 'Felp\'s Tech: originais, *com garantia*', foot2: 'e pagamento na entrega · link da bio',
      say: 'Comenta bateria.' },
  ],
},
{
  id: 'f3-iphone13-em-2026', tag: 'VALE A PENA?', accent: '#ff9f0a',
  cover: { kicker: 'LANÇADO EM 2021', lines: ['iPhone 13', 'em *2026*?'], phones: [P.i13], badge: 'Ainda vale a pena?' },
  scenes: [
    { type: 'hook', dur: 3.4, instant: true, kicker: 'LANÇADO EM 2021', lines: ['iPhone 13', 'em *2026*:', 'ainda vale?'], punch: 1, y: 520, phones: [P.i13],
      say: '[curious] iPhone treze em 2026: ainda vale?' },
    { type: 'list', dur: 6.0, title: 'O que *joga a favor*', stagger: .8, items: [
      { t: 'Chip *A15*', sub: 'O mesmo do iPhone 14', icon: 'check' },
      { t: 'Tela *OLED* de 6,1"', sub: 'Preto profundo e ótimo brilho', icon: 'check' },
      { t: 'Recebe o iOS 27', sub: 'Segue com atualizações', icon: 'check' } ],
      say: 'A favor: o chip do quatorze, tela OLED e iOS 27.' },
    { type: 'list', dur: 6.0, title: 'O que *pesa contra*', accent: '#ff453a', stagger: .8, items: [
      { t: 'Sem Apple Intelligence', sub: 'Nem a nova Siri', icon: 'cross' },
      { t: 'Tela de 60 Hz', sub: 'Sem a fluidez dos Pro', icon: 'warn' },
      { t: 'Ainda é Lightning', sub: 'Sem USB-C', icon: 'warn' } ],
      say: 'Contra: sem IA e ainda Lightning.' },
    { type: 'bars', dur: 5.0, title: 'Bateria (vídeo)', source: 'Dados oficiais da Apple', unit: 'h', max: 22, left: { name: 'iPhone 13', val: 19 }, right: { name: 'iPhone 15', val: 20, win: true }, note: 'Só *1h* atrás do 15', accent: '#30d158',
      say: 'Na bateria, só uma hora atrás do quinze.' },
    { type: 'verdict', dur: 6.6, kicker: 'VEREDITO FELP\'S TECH', cols: [
      { head: 'Vale *SIM* se:', items: ['Quer o melhor custo-benefício', 'Usa redes, fotos e banco', 'A bateria está acima de 85%'] },
      { head: 'Pule para o 15 se:', items: ['Quer USB-C', 'Quer foto de 48 MP', 'Vai ficar 4+ anos com ele'] } ],
      say: 'Custo-benefício? Treze. Pra durar mais, quinze.' },
    { type: 'cta', dur: 6.0, top: 'Tá com um iPhone antigo aí? Comenta:', keyword: 'TROCA', lines: ['Que a gente te mostra', 'o upgrade ideal.'], foot1: 'Felp\'s Tech · *consulte sua troca*', foot2: 'WhatsApp no link da bio · @felps.jgs',
      say: 'Comenta troca.' },
  ],
},
{
  id: 'f4-15pro-vs-16', tag: 'COMPARATIVO', accent: '#bf5af2',
  cover: { kicker: 'SEMINOVO OU NOVO', lines: ['15 Pro ou', '*16*?'], phones: [P.i15p, P.i16], badge: 'O Pro também tem IA' },
  scenes: [
    { type: 'hook', dur: 3.4, instant: true, kicker: 'SEMINOVO OU NOVO', lines: ['15 Pro ou *16*?', 'O Pro também', 'tem *IA*.'], punch: 2, y: 520, size: 100, phones: [P.i15p, P.i16],
      say: '[excited] Quinze Pro ou dezesseis? O Pro também tem IA.' },
    { type: 'versus', dur: 3.6, title: 'Os dois com *Apple Intelligence*', left: { name: 'iPhone 15 Pro', sub: 'A17 Pro · 2023', phone: P.i15p }, right: { name: 'iPhone 16', sub: 'A18 · 2024', phone: P.i16 },
      say: 'Os dois rodam a nova Siri.' },
    { type: 'bars', dur: 5.0, title: 'Taxa de atualização', source: 'Tela ProMotion vs. tela padrão', unit: ' Hz', max: 130, left: { name: '15 Pro', val: 120, win: true }, right: { name: '16', val: 60 }, note: 'Tela *mais fluida* no 15 Pro', accent: '#ff9f0a',
      say: 'Mas a tela do Pro é bem mais fluida.' },
    { type: 'spec', dur: 6.6, title: 'Ponto a ponto', cols: ['15 Pro', '16'], rowH: 150, stagger: .6, rows: [
      ['Teleobjetiva 3x', '✓', '✕', 0], ['Bateria (vídeo)', '23 h', '22 h', 0], ['USB-C rápido (USB 3)', '✓', '✕', 0], ['Controle da Câmera', '✕', '✓', 1], ['Chip', 'A17 Pro', 'A18', 1] ],
      say: 'E tem zoom de três vezes. O dezesseis tem o Controle da Câmera.' },
    { type: 'verdict', dur: 6.8, kicker: 'VEREDITO FELP\'S TECH', cols: [
      { head: 'Vá de *15 Pro* se:', items: ['Quer tela de 120 Hz', 'Usa muito o zoom', 'Quer mais recurso pelo preço'] },
      { head: 'Vá de *16* se:', items: ['Quer um aparelho mais novo', 'Curte o Controle da Câmera', 'Quer bateria zerada (lacrado)'] } ],
      say: 'Mais recurso? Quinze Pro. Aparelho zero? Dezesseis.' },
    { type: 'cta', dur: 6.0, top: 'Comenta o seu time:', keyword: 'PRO ou 16', lines: ['E chama no WhatsApp', 'pra ver o preço de hoje.'], foot1: 'Lacrados e seminovos *com garantia*', foot2: 'Link da bio · @felps.jgs',
      say: 'Comenta o seu time.' },
  ],
},
{
  id: 'f5-iphone16-vs-17', tag: 'COMPARATIVO', accent: '#0a84ff',
  cover: { kicker: 'COMPARATIVO', lines: ['iPhone 16', 'ou *17*?'], phones: [P.i16, P.i17], badge: '+8 horas de bateria' },
  scenes: [
    { type: 'hook', dur: 3.4, instant: true, kicker: 'QUAL COMPRAR', lines: ['iPhone 16 ou 17?', 'Começa', 'pela *tela*.'], punch: 2, y: 520, phones: [P.i16, P.i17],
      say: '[excited] Dezesseis ou dezessete? A diferença começa na tela.' },
    { type: 'versus', dur: 3.6, title: 'Tela: *6,1"* x *6,3"*', left: { name: 'iPhone 16', sub: 'A18 · 2024', phone: P.i16 }, right: { name: 'iPhone 17', sub: 'A19 · 2025', phone: P.i17 },
      say: 'O dezessete tem tela maior e de cento e vinte hertz.' },
    { type: 'bars', dur: 5.0, title: 'Bateria (vídeo)', source: 'Dados oficiais da Apple', unit: 'h', max: 32, left: { name: 'iPhone 16', val: 22 }, right: { name: 'iPhone 17', val: 30, win: true }, note: '*+8 horas* no 17', accent: '#30d158',
      say: 'E dura oito horas a mais.' },
    { type: 'spec', dur: 6.6, title: 'O resto, ponto a ponto', cols: ['16', '17'], rowH: 150, stagger: .6, rows: [
      ['Tela 120 Hz', '✕', '✓', 1], ['Câmera frontal', '12 MP', '18 MP', 1], ['Ultra-angular', '12 MP', '48 MP', 1], ['Memória inicial', '128 GB', '256 GB', 1], ['Apple Intelligence', '✓', '✓'] ],
      say: 'Selfie e ultra-angular melhores, e o dobro de memória.' },
    { type: 'verdict', dur: 6.6, kicker: 'VEREDITO FELP\'S TECH', cols: [
      { head: 'Fique no *iPhone 16* se:', items: ['Preço é a prioridade', 'Já quer a nova Siri e a IA', '128 GB te bastam'] },
      { head: 'Vá de *iPhone 17* se:', items: ['Bateria é prioridade', 'Quer tela fluida de 120 Hz', 'Vai ficar 4+ anos com ele'] } ],
      say: 'Economia? Dezesseis. Bateria e tela? Dezessete.' },
    { type: 'cta', dur: 6.0, top: 'Comenta qual você escolhe:', keyword: '16 ou 17', lines: ['Te ajudamos a escolher', 'o seu sem erro.'], foot1: 'Originais, com garantia e *pagamento na entrega*', foot2: 'WhatsApp no link da bio · @felps.jgs',
      say: 'Comenta o seu.' },
  ],
},
{
  id: 'f6-iphone14pro-em-2026', tag: 'VALE A PENA?', accent: '#bf5af2',
  cover: { kicker: 'LANÇADO EM 2022', lines: ['iPhone 14 Pro', 'em *2026*?'], phones: [P.i14p], size: 110, badge: 'Ainda vale a pena?' },
  scenes: [
    { type: 'hook', dur: 3.4, instant: true, kicker: 'LANÇADO EM 2022', lines: ['iPhone 14 Pro', 'em *2026*:', 'ainda vale?'], punch: 1, y: 520, size: 100, phones: [P.i14p],
      say: '[curious] iPhone quatorze Pro em 2026: ainda vale?' },
    { type: 'list', dur: 6.0, title: 'O que *joga a favor*', stagger: .8, items: [
      { t: 'Câmera de *48 MP* + zoom 3x', sub: 'Foto de Pro até hoje', icon: 'check' },
      { t: 'Tela de *120 Hz* sempre ativa', sub: 'Fluida e com relógio na tela', icon: 'check' },
      { t: 'Dynamic Island', sub: 'E recebe o iOS 27', icon: 'check' } ],
      say: 'A favor: quarenta e oito mega e zoom de três vezes.' },
    { type: 'list', dur: 6.0, title: 'O que *pesa contra*', accent: '#ff453a', stagger: .8, items: [
      { t: 'Sem Apple Intelligence', sub: 'Nem a nova Siri', icon: 'cross' },
      { t: 'Ainda é Lightning', sub: 'Sem USB-C', icon: 'warn' },
      { t: 'Bateria com 3+ anos', sub: 'Confira a saúde antes de comprar', icon: 'warn' } ],
      say: 'Contra: sem IA e ainda Lightning.' },
    { type: 'bars', dur: 5.0, title: 'Taxa de atualização', source: 'Tela ProMotion vs. tela padrão', unit: ' Hz', max: 130, left: { name: '14 Pro', val: 120, win: true }, right: { name: '15', val: 60 }, note: 'Mais fluido que o *15* comum', accent: '#ff9f0a',
      say: 'E a tela é mais fluida que a do quinze.' },
    { type: 'verdict', dur: 6.6, kicker: 'VEREDITO FELP\'S TECH', cols: [
      { head: 'Vale *SIM* se:', items: ['Quer um Pro pagando menos', 'Foto e zoom são prioridade', 'A bateria está acima de 85%'] },
      { head: 'Vá de 15 Pro se:', items: ['Quer a nova Siri e a IA', 'Quer USB-C', 'Vai ficar 4+ anos com ele'] } ],
      say: 'Pro pagando menos? Vale. Quer IA? Quinze Pro.' },
    { type: 'cta', dur: 6.0, top: 'Tá com um iPhone antigo aí? Comenta:', keyword: 'TROCA', lines: ['Que a gente te mostra', 'o upgrade ideal.'], foot1: 'Felp\'s Tech · *consulte sua troca*', foot2: 'WhatsApp no link da bio · @felps.jgs',
      say: 'Comenta troca.' },
  ],
},
{
  id: 'f7-ano-novo-iphone-novo', tag: 'FELP\'S TECH', accent: '#ffd60a',
  cover: { kicker: 'ANO NOVO', lines: ['Começa 2027', 'de *iPhone novo*'], phones: [P.i17, P.i16p], vs: false, size: 104, badge: 'Seu usado na troca' },
  scenes: [
    { type: 'hook', dur: 3.4, instant: true, kicker: 'ANO NOVO, iPHONE NOVO', kickerColor: '#ffd60a', lines: ['Começa *2027*', 'de iPhone', 'novo.'], punch: 0, y: 520, phones: [P.i17, P.i16p], vs: false,
      say: '[excited] Começa 2027 de iPhone novo.' },
    { type: 'stat', dur: 4.8, kicker: 'Seu iPhone usado', big: 'Entra na troca', bigSize: 120, lines: ['Avaliação pelo WhatsApp,', '*sem compromisso*.'],
      say: 'Seu usado pode entrar na troca.' },
    { type: 'verdict', dur: 7.0, kicker: 'LACRADO OU SEMINOVO?', cols: [
      { head: 'Vá de *lacrado* se:', items: ['Quer o modelo mais novo', 'Quer bateria zerada', 'Quer estrear o aparelho'] },
      { head: 'Vá de *seminovo* se:', items: ['Quer mais iPhone pelo preço', 'Quer um Pro gastando menos', 'Topa um aparelho conferido'] } ],
      say: 'Lacrado ou seminovo, todos originais e com garantia.' },
    { type: 'stat', dur: 5.0, kicker: 'Em Jaraguá do Sul', big: 'Entrega grátis', bigSize: 130, lines: ['e envio para todo o Brasil.', '*Paga na entrega.*'],
      say: 'Entrega grátis em Jaraguá, e você paga na entrega.' },
    { type: 'cta', dur: 7.4, top: 'Comenta e receba os modelos:', keyword: '2027', lines: ['Te mandamos os iPhones', 'disponíveis hoje.'], foot1: 'Felp\'s Tech · iPhone em *Jaraguá do Sul*', foot2: 'WhatsApp no link da bio · @felps.jgs',
      say: 'Comenta 2027.' },
  ],
},
];
LIST.forEach(v => { v.minDur = true; });
module.exports = LIST;
