// A história, com os textos personalizados. Usada pelo gerador de PDF e pela página de vendas.
export const QUALIDADES = {
  corajoso: ['corajoso', 'corajosa'], gentil: ['gentil', 'gentil'], esperto: ['esperto', 'esperta'],
  curioso: ['curioso', 'curiosa'], generoso: ['generoso', 'generosa'], alegre: ['alegre', 'alegre'],
  carinhoso: ['carinhoso', 'carinhosa'], criativo: ['criativo', 'criativa'],
};

export function textos(c) {
  const f = c.genero === 'f';
  const g = (m, fem) => (f ? fem : m);
  const q = (QUALIDADES[(c.qualidade || 'corajoso').toLowerCase()] || QUALIDADES.corajoso)[f ? 1 : 0];
  const N = c.nome;
  const petF = c.petGenero === 'f';
  const artigoPet = c.petTipo === 'gato' ? (petF ? 'a gatinha' : 'o gatinho') : (petF ? 'a cachorrinha' : 'o cachorrinho');
  const pet = c.pet ? `${artigoPet} ${c.pet}` : '';
  const comPet = c.pet ? `, com ${pet} logo atrás,` : '';
  const cidade = c.cidade || 'sua cidade';
  const desejo = c.presente || 'um presente muito especial';

  return [
    { cena: 'capa', titulo: `${N} e a Noite que Salvou o Natal`, texto: '' },
    { cena: 'janela', texto: `Na véspera de Natal, em ${cidade}, todo mundo já estava dormindo. Menos ${g('o', 'a')} ${N}. ${g('Ele', 'Ela')} olhava pela janela, ${c.idade ? `com seus ${c.idade} anos de pura curiosidade,` : ''} quando viu uma luz dourada riscar o céu… e cair bem pertinho de casa!` },
    { cena: 'elfo', texto: `Toc, toc, toc! Na janela apareceu um elfo pequenininho, de gorro vermelho e olhos assustados. — ${N}! — sussurrou ele. — O Papai Noel precisa de ajuda. E na lista dele está escrito que você é ${g('o menino', 'a menina')} mais ${q} de ${cidade}!` },
    { cena: 'oficina', texto: `Num piscar de olhos, ${N}${comPet} estava na Oficina do Polo Norte. O Papai Noel coçava a barba, preocupado: — As renas se perderam na neblina e sem elas nenhum presente vai chegar às crianças esta noite!` },
    { cena: 'renas', texto: `${N} pegou uma lanterna e foi para a neve. Não teve medo do escuro nem do frio, porque era ${q} de verdade. Seguiu as pegadas, chamou baixinho… e encontrou as renas tremendo, escondidas atrás de um pinheiro.` },
    { cena: 'treno', texto: `— Muito bem, ${N}! — riu o Papai Noel. — Ho, ho, ho! Agora você vem comigo! E lá foram eles, voando por cima dos telhados de ${cidade}, deixando um rastro de estrelinhas no céu.` },
    { cena: 'telhado', texto: `De chaminé em chaminé, ${N} ajudou a entregar cada presente com todo o cuidado. Na última casa, o elfo piscou: — Essa entrega é a mais importante de todas. Adivinha de quem é?` },
    { cena: 'manha', texto: `Na manhã de Natal, ${N} acordou na própria cama. Teria sido um sonho? Debaixo da árvore havia um pacote com uma etiqueta: "Para ${N}, ${g('o ajudante', 'a ajudante')} mais ${q} do Papai Noel". Dentro, ${desejo}. E um bilhete: "Obrigado por salvar o Natal!"` },
  ];
}
