// Roteiros da semana 02–08/01/2027 — Felp's Tech
// Campeões (semana 3): COMPARATIVO "Pro seminovo ou comum mais novo?" (f4: 1.513 views, 11,7 s, 42,4% skip) e VALE A PENA EM 2026.
// Cortado: compra segura (f2 bateria: 266 views, 62,8% skip; e5 já tinha caído).
// Dicas de iOS genéricas e listas de alerta seguem cortadas (menor retenção).
// dur = tempo mínimo da cena; a narração enxuta (say) é encaixada no início de cada cena.
const P = {
  i12: { color: '#3c5a7a', cam: 'diag', label: '12' },
  i13: { color: '#d8d0c8', cam: 'diag', label: '13' },
  i13p: { color: '#9bb5ce', cam: 'tri', label: '13 Pro' },
  i14p: { color: '#5a4e6b', cam: 'tri', label: '14 Pro' },
  i15: { color: '#8fa8bd', cam: 'diag', label: '15' },
  i15p: { color: '#a7a39a', cam: 'tri', label: '15 Pro' },
  i16: { color: '#4c6ea8', cam: 'vert', label: '16' },
  i16p: { color: '#b49c86', cam: 'tri', label: '16 Pro' },
  i17: { color: '#a99bc9', cam: 'pill', label: '17' },
};

const LIST = [
{
  id: 'g1-iphone15-vs-15pro', tag: 'COMPARATIVO', accent: '#0a84ff',
  cover: { kicker: 'COMPARATIVO', lines: ['15 ou', '*15 Pro*?'], phones: [P.i15, P.i15p], badge: 'Só um tem IA' },
  scenes: [
    { type: 'hook', dur: 3.4, instant: true, kicker: 'SEMINOVO', lines: ['15 ou *15 Pro*?', 'Só um tem', '*IA*.'], punch: 2, y: 520, phones: [P.i15, P.i15p],
      say: '[excited] Quinze ou quinze Pro? Só um tem IA.' },
    { type: 'versus', dur: 3.6, title: 'Chip: *A16* x *A17 Pro*', left: { name: 'iPhone 15', sub: 'A16 Bionic · 2023', phone: P.i15 }, right: { name: 'iPhone 15 Pro', sub: 'A17 Pro · 2023', phone: P.i15p },
      say: 'O Pro roda a nova Siri. O quinze, não.' },
    { type: 'bars', dur: 5.0, title: 'Taxa de atualização', source: 'Tela ProMotion vs. tela padrão', unit: ' Hz', max: 130, left: { name: '15', val: 60 }, right: { name: '15 Pro', val: 120, win: true }, note: 'Tela *2x mais fluida* no Pro', accent: '#ff9f0a',
      say: 'A tela do Pro é duas vezes mais fluida.' },
    { type: 'spec', dur: 6.6, title: 'Ponto a ponto', cols: ['15', '15 Pro'], rowH: 150, stagger: .6, rows: [
      ['Teleobjetiva 3x', '✕', '✓', 1], ['Bateria (vídeo)', '20 h', '23 h', 1], ['USB-C rápido (USB 3)', '✕', '✓', 1], ['Câmera principal', '48 MP', '48 MP'], ['Dynamic Island', '✓', '✓'] ],
      say: 'Ainda tem zoom de três vezes e três horas a mais de bateria.' },
    { type: 'verdict', dur: 6.6, kicker: 'VEREDITO FELP\'S TECH', cols: [
      { head: 'Fique no *15* se:', items: ['Preço é a prioridade', 'Não liga pra IA', 'Quer USB-C e 48 MP'] },
      { head: 'Vá de *15 Pro* se:', items: ['Quer a nova Siri e a IA', 'Usa muito o zoom', 'Quer tela de 120 Hz'] } ],
      say: 'Economia? Quinze. IA e zoom? Quinze Pro.' },
    { type: 'cta', dur: 6.0, top: 'Comenta qual você escolhe:', keyword: '15 ou PRO', lines: ['Te ajudamos a escolher', 'o seu sem erro.'], foot1: 'Originais, com garantia e *pagamento na entrega*', foot2: 'WhatsApp no link da bio · @felps.jgs',
      say: 'Comenta o seu.' },
  ],
},
{
  id: 'g2-iphone15pro-em-2026', tag: 'VALE A PENA?', accent: '#bf5af2',
  cover: { kicker: 'LANÇADO EM 2023', lines: ['iPhone 15 Pro', 'em *2026*?'], phones: [P.i15p], size: 110, badge: 'Ainda vale a pena?' },
  scenes: [
    { type: 'hook', dur: 3.4, instant: true, kicker: 'LANÇADO EM 2023', lines: ['iPhone 15 Pro', 'em *2026*:', 'ainda vale?'], punch: 1, y: 520, size: 100, phones: [P.i15p],
      say: '[curious] iPhone quinze Pro em 2026: ainda vale?' },
    { type: 'list', dur: 6.0, title: 'O que *joga a favor*', stagger: .8, items: [
      { t: 'Apple Intelligence', sub: 'E a nova Siri', icon: 'check' },
      { t: 'Tela de *120 Hz*', sub: 'Sempre ativa e fluida', icon: 'check' },
      { t: 'Zoom 3x e *USB-C* rápido', sub: 'Titânio e botão de Ação', icon: 'check' } ],
      say: 'A favor: tem IA, tela de cento e vinte hertz e zoom.' },
    { type: 'list', dur: 6.0, title: 'O que *pesa contra*', accent: '#ff453a', stagger: .8, items: [
      { t: 'Bateria menor que a do 17', sub: '23 h x 30 h em vídeo', icon: 'warn' },
      { t: 'Bateria com 2+ anos', sub: 'Confira a saúde antes de comprar', icon: 'warn' },
      { t: 'Sem Controle da Câmera', sub: 'Chegou só no 16', icon: 'cross' } ],
      say: 'Contra: a bateria já não é a melhor.' },
    { type: 'bars', dur: 5.0, title: 'Bateria (vídeo)', source: 'Dados oficiais da Apple', unit: 'h', max: 32, left: { name: '15 Pro', val: 23 }, right: { name: 'iPhone 17', val: 30, win: true }, note: '*7h* atrás do 17', accent: '#30d158',
      say: 'O dezessete dura sete horas a mais.' },
    { type: 'verdict', dur: 6.6, kicker: 'VEREDITO FELP\'S TECH', cols: [
      { head: 'Vale *SIM* se:', items: ['Quer um Pro com IA pagando menos', 'Foto e zoom são prioridade', 'A bateria está acima de 85%'] },
      { head: 'Vá de 17 se:', items: ['Bateria é prioridade', 'Quer aparelho lacrado', 'Vai ficar 4+ anos com ele'] } ],
      say: 'Pro com IA pagando menos? Vale muito.' },
    { type: 'cta', dur: 6.0, top: 'Tá com um iPhone antigo aí? Comenta:', keyword: 'TROCA', lines: ['Que a gente te mostra', 'o upgrade ideal.'], foot1: 'Felp\'s Tech · *consulte sua troca*', foot2: 'WhatsApp no link da bio · @felps.jgs',
      say: 'Comenta troca.' },
  ],
},
{
  id: 'g3-14pro-vs-15', tag: 'COMPARATIVO', accent: '#bf5af2',
  cover: { kicker: 'PRO OU MAIS NOVO?', lines: ['14 Pro ou', '*15*?'], phones: [P.i14p, P.i15], badge: 'Mesmo chip A16' },
  scenes: [
    { type: 'hook', dur: 3.4, instant: true, kicker: 'PRO OU MAIS NOVO?', lines: ['14 Pro ou *15*?', 'Mesmo', 'chip.'], punch: 2, y: 520, size: 100, phones: [P.i14p, P.i15],
      say: '[excited] Quatorze Pro ou quinze? Os dois têm o mesmo chip.' },
    { type: 'versus', dur: 3.6, title: 'Os dois com *A16*', left: { name: 'iPhone 14 Pro', sub: 'A16 Bionic · 2022', phone: P.i14p }, right: { name: 'iPhone 15', sub: 'A16 Bionic · 2023', phone: P.i15 },
      say: 'E os dois têm Dynamic Island e quarenta e oito mega.' },
    { type: 'bars', dur: 5.0, title: 'Taxa de atualização', source: 'Tela ProMotion vs. tela padrão', unit: ' Hz', max: 130, left: { name: '14 Pro', val: 120, win: true }, right: { name: '15', val: 60 }, note: 'Tela *mais fluida* no 14 Pro', accent: '#ff9f0a',
      say: 'Mas a tela do Pro é bem mais fluida.' },
    { type: 'spec', dur: 6.6, title: 'Ponto a ponto', cols: ['14 Pro', '15'], rowH: 150, stagger: .6, rows: [
      ['Teleobjetiva 3x', '✓', '✕', 0], ['Tela sempre ativa', '✓', '✕', 0], ['Bateria (vídeo)', '23 h', '20 h', 0], ['Conector', 'Lightning', 'USB-C', 1], ['Apple Intelligence', '✕', '✕'] ],
      say: 'O Pro tem zoom e mais bateria. O quinze tem USB-C.' },
    { type: 'verdict', dur: 6.6, kicker: 'VEREDITO FELP\'S TECH', cols: [
      { head: 'Vá de *14 Pro* se:', items: ['Quer tela de 120 Hz', 'Usa muito o zoom', 'Quer mais bateria'] },
      { head: 'Vá de *15* se:', items: ['Quer USB-C', 'Quer um aparelho mais novo', 'Prefere bateria com menos uso'] } ],
      say: 'Tela e zoom? Quatorze Pro. USB-C? Quinze.' },
    { type: 'cta', dur: 6.0, top: 'Comenta o seu time:', keyword: 'PRO ou 15', lines: ['E chama no WhatsApp', 'pra ver o preço de hoje.'], foot1: 'Lacrados e seminovos *com garantia*', foot2: 'Link da bio · @felps.jgs',
      say: 'Comenta o seu time.' },
  ],
},
{
  id: 'g4-iphone16-vs-16pro', tag: 'COMPARATIVO', accent: '#bf5af2',
  cover: { kicker: 'COMPARATIVO', lines: ['16 ou', '*16 Pro*?'], phones: [P.i16, P.i16p], badge: 'Zoom de 5x no Pro' },
  scenes: [
    { type: 'hook', dur: 3.4, instant: true, kicker: 'QUAL COMPRAR', lines: ['16 ou *16 Pro*?', 'Os dois', 'têm *IA*.'], punch: 2, y: 520, phones: [P.i16, P.i16p],
      say: '[excited] Dezesseis ou dezesseis Pro? Os dois têm IA.' },
    { type: 'versus', dur: 3.6, title: 'Tela: *6,1"* x *6,3"*', left: { name: 'iPhone 16', sub: 'A18 · 2024', phone: P.i16 }, right: { name: 'iPhone 16 Pro', sub: 'A18 Pro · 2024', phone: P.i16p },
      say: 'Os dois têm o Controle da Câmera.' },
    { type: 'bars', dur: 5.0, title: 'Bateria (vídeo)', source: 'Dados oficiais da Apple', unit: 'h', max: 30, left: { name: 'iPhone 16', val: 22 }, right: { name: '16 Pro', val: 27, win: true }, note: '*+5 horas* no Pro', accent: '#30d158',
      say: 'Mas o Pro dura cinco horas a mais.' },
    { type: 'spec', dur: 6.6, title: 'Ponto a ponto', cols: ['16', '16 Pro'], rowH: 150, stagger: .6, rows: [
      ['Tela 120 Hz', '✕', '✓', 1], ['Teleobjetiva 5x', '✕', '✓', 1], ['Ultra-angular', '12 MP', '48 MP', 1], ['Câmera principal', '48 MP', '48 MP'], ['Apple Intelligence', '✓', '✓'] ],
      say: 'Tem tela de cento e vinte hertz e zoom de cinco vezes.' },
    { type: 'verdict', dur: 6.6, kicker: 'VEREDITO FELP\'S TECH', cols: [
      { head: 'Fique no *16* se:', items: ['Preço é a prioridade', 'Quer IA e Controle da Câmera', 'Não usa muito o zoom'] },
      { head: 'Vá de *16 Pro* se:', items: ['Bateria é prioridade', 'Foto e vídeo são tudo', 'Quer tela de 120 Hz'] } ],
      say: 'Economia? Dezesseis. Câmera e bateria? Pro.' },
    { type: 'cta', dur: 6.0, top: 'Comenta o seu time:', keyword: '16 ou PRO', lines: ['E chama no WhatsApp', 'pra ver o preço de hoje.'], foot1: 'Lacrados e seminovos *com garantia*', foot2: 'Link da bio · @felps.jgs',
      say: 'Comenta o seu time.' },
  ],
},
{
  id: 'g5-iphone13pro-em-2026', tag: 'VALE A PENA?', accent: '#ff9f0a',
  cover: { kicker: 'LANÇADO EM 2021', lines: ['iPhone 13 Pro', 'em *2026*?'], phones: [P.i13p], size: 110, badge: 'Ainda vale a pena?' },
  scenes: [
    { type: 'hook', dur: 3.4, instant: true, kicker: 'LANÇADO EM 2021', lines: ['iPhone 13 Pro', 'em *2026*:', 'ainda vale?'], punch: 1, y: 520, size: 100, phones: [P.i13p],
      say: '[curious] iPhone treze Pro em 2026: ainda vale?' },
    { type: 'list', dur: 6.0, title: 'O que *joga a favor*', stagger: .8, items: [
      { t: 'Tela de *120 Hz*', sub: 'Mais fluida que a do 14 e do 15', icon: 'check' },
      { t: 'Zoom *3x* e modo Macro', sub: 'Câmera de Pro', icon: 'check' },
      { t: 'Chip *A15*', sub: 'O mesmo do iPhone 14', icon: 'check' } ],
      say: 'A favor: tela de cento e vinte hertz e zoom de três vezes.' },
    { type: 'list', dur: 6.0, title: 'O que *pesa contra*', accent: '#ff453a', stagger: .8, items: [
      { t: 'Sem Apple Intelligence', sub: 'Nem a nova Siri', icon: 'cross' },
      { t: 'Ainda é Lightning', sub: 'Sem USB-C', icon: 'warn' },
      { t: 'Bateria com 4+ anos', sub: 'Confira a saúde antes de comprar', icon: 'warn' } ],
      say: 'Contra: sem IA e ainda Lightning.' },
    { type: 'bars', dur: 5.0, title: 'Bateria (vídeo)', source: 'Dados oficiais da Apple', unit: 'h', max: 24, left: { name: '13 Pro', val: 22, win: true }, right: { name: 'iPhone 14', val: 20 }, note: '*2h a mais* que o 14', accent: '#30d158',
      say: 'E na bateria, ganha do quatorze.' },
    { type: 'verdict', dur: 6.6, kicker: 'VEREDITO FELP\'S TECH', cols: [
      { head: 'Vale *SIM* se:', items: ['Quer um Pro gastando pouco', 'Foto e zoom são prioridade', 'A bateria está acima de 85%'] },
      { head: 'Vá de 15 Pro se:', items: ['Quer a nova Siri e a IA', 'Quer USB-C', 'Vai ficar 4+ anos com ele'] } ],
      say: 'Pro gastando pouco? Vale. Quer IA? Quinze Pro.' },
    { type: 'cta', dur: 6.0, top: 'Tá com um iPhone antigo aí? Comenta:', keyword: 'TROCA', lines: ['Que a gente te mostra', 'o upgrade ideal.'], foot1: 'Felp\'s Tech · *consulte sua troca*', foot2: 'WhatsApp no link da bio · @felps.jgs',
      say: 'Comenta troca.' },
  ],
},
{
  id: 'g6-iphone12-vs-13', tag: 'COMPARATIVO', accent: '#0a84ff',
  cover: { kicker: 'ATÉ 2 MIL?', lines: ['iPhone 12', 'ou *13*?'], phones: [P.i12, P.i13], badge: 'O dobro de memória' },
  scenes: [
    { type: 'hook', dur: 3.4, instant: true, kicker: 'BARATINHO', lines: ['iPhone 12 ou 13?', 'Olha a', '*memória*.'], punch: 2, y: 520, phones: [P.i12, P.i13],
      say: '[excited] Doze ou treze? Olha a memória antes.' },
    { type: 'versus', dur: 3.6, title: 'Memória: *64* x *128 GB*', left: { name: 'iPhone 12', sub: 'A14 Bionic · 2020', phone: P.i12 }, right: { name: 'iPhone 13', sub: 'A15 Bionic · 2021', phone: P.i13 },
      say: 'O treze começa com o dobro de memória.' },
    { type: 'bars', dur: 5.0, title: 'Bateria (vídeo)', source: 'Dados oficiais da Apple', unit: 'h', max: 22, left: { name: 'iPhone 12', val: 17 }, right: { name: 'iPhone 13', val: 19, win: true }, note: '*+2 horas* no 13', accent: '#30d158',
      say: 'E dura duas horas a mais.' },
    { type: 'spec', dur: 6.6, title: 'O que *muda* de verdade', cols: ['12', '13'], rowH: 150, stagger: .6, rows: [
      ['Chip', 'A14', 'A15', 1], ['Modo Cinema (vídeo)', '✕', '✓', 1], ['Entalhe da tela', 'Maior', '20% menor', 1], ['Tela', '6,1" OLED', '6,1" OLED'], ['Conector', 'Lightning', 'Lightning'] ],
      say: 'Chip mais novo, modo Cinema e entalhe menor.' },
    { type: 'verdict', dur: 6.6, kicker: 'VEREDITO FELP\'S TECH', cols: [
      { head: 'Fique no *iPhone 12* se:', items: ['Cada real conta', 'Usa WhatsApp e redes', 'Pega 128 GB e bateria boa'] },
      { head: 'Vá de *iPhone 13* se:', items: ['Quer mais bateria', 'Tira muita foto e vídeo', 'A diferença de preço é pequena'] } ],
      say: 'Mais barato? Doze. Mais bateria? Treze.' },
    { type: 'cta', dur: 6.0, top: 'Comenta qual você escolhe:', keyword: '12 ou 13', lines: ['Te ajudamos a escolher', 'o seu sem erro.'], foot1: 'Originais, com garantia e *pagamento na entrega*', foot2: 'WhatsApp no link da bio · @felps.jgs',
      say: 'Comenta o seu.' },
  ],
},
{
  id: 'g7-troca-iphone-usado', tag: 'FELP\'S TECH', accent: '#ffd60a',
  cover: { kicker: 'TROCA', lines: ['Seu iPhone', 'usado *vale*'], phones: [P.i13, P.i16p], vs: false, size: 104, badge: 'Avaliação sem compromisso' },
  scenes: [
    { type: 'hook', dur: 3.4, instant: true, kicker: 'IPHONE NA TROCA', kickerColor: '#ffd60a', lines: ['Seu iPhone', 'usado *vale*', 'dinheiro.'], punch: 1, y: 520, phones: [P.i13, P.i16p], vs: false,
      say: '[excited] Seu iPhone usado vale dinheiro na troca.' },
    { type: 'list', dur: 6.4, title: 'Como funciona em *3 passos*', stagger: .9, items: [
      { t: 'Manda no WhatsApp', sub: 'Modelo, memória e saúde da bateria', icon: 'num', hl: true },
      { t: 'A gente avalia', sub: 'Sem compromisso', icon: 'num' },
      { t: 'O valor abate no novo', sub: 'Lacrado ou seminovo', icon: 'num' } ],
      say: 'Manda o modelo e a bateria. A gente avalia e abate no novo.' },
    { type: 'stat', dur: 4.8, kicker: 'Todos os iPhones', big: 'Originais', bigSize: 140, lines: ['Com garantia', 'e *pagamento na entrega*.'],
      say: 'Tudo original, com garantia e pagamento na entrega.' },
    { type: 'stat', dur: 5.0, kicker: 'Em Jaraguá do Sul', big: 'Entrega grátis', bigSize: 130, lines: ['e envio para todo o Brasil.', '*Sem sair de casa.*'],
      say: 'Entrega grátis em Jaraguá do Sul.' },
    { type: 'cta', dur: 7.4, top: 'Quer saber quanto vale o seu? Comenta:', keyword: 'TROCA', lines: ['Que a gente te chama', 'no WhatsApp.'], foot1: 'Felp\'s Tech · iPhone em *Jaraguá do Sul*', foot2: 'WhatsApp no link da bio · @felps.jgs',
      say: 'Comenta troca.' },
  ],
},
];
LIST.forEach(v => { v.minDur = true; });
module.exports = LIST;
