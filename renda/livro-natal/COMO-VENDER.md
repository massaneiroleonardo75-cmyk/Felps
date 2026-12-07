# Livro de Natal Personalizado: como vender

**O produto:** um livro ilustrado em que a criança é a heroína que salva o Natal. Ela aparece desenhada com a
própria cor de pele, cabelo, penteado, roupa, óculos e até o bichinho de estimação. O livro traz o nome da
criança, a cidade, o presente que ela quer ganhar e uma dedicatória da família. Vem com um certificado de
"Ajudante Oficial do Papai Noel" e, opcionalmente, o audiolivro narrado com o nome da criança.

**Por que vende (e por que é diferente dos sites):**
- Quem compra é **pai, mãe, avó, tia, padrinho**, e não empresa. É compra por impulso, emocional e barata.
- **Tem prazo:** faltam 18 dias para o Natal. A urgência vende sozinha ("pedidos até 22/12").
- **O cliente vê o livro antes de comprar:** na página, ele monta o personagem e o livro muda na hora.
- **O audiolivro com o nome da criança** é raro no Brasil a esse preço.
- **Não precisa de foto da criança.** Isso evita a desconfiança dos pais e problemas de privacidade.

## Preços e lucro

| Pacote | Preço | Custo para você | Lucro |
|---|---|---|---|
| Livro digital (PDF) | R$ 14,90 | R$ 0 | R$ 14,90 |
| Livro + audiolivro | R$ 24,90 | ~R$ 1 de áudio | ~R$ 23,90 |
| Kit irmãos (2 + 2) | R$ 39,90 | ~R$ 2 | ~R$ 37,90 |

**Meta de R$ 10 por dia:** 1 livro + áudio a cada 2 dias e meio, ou ~13 vendas no mês.
**Meta do Natal (até 22/12):** 20 a 30 vendas, o que dá **R$ 400 a R$ 700**.

### ⚠️ Antes de vender o áudio

Seu ElevenLabs está no **plano gratuito, que não permite uso comercial**. Para vender o audiolivro, assine o
plano **Starter** (cerca de US$ 5 a 6 por mês; confira o valor atual em elevenlabs.io). Ele libera uso comercial
e cobre uns 15 audiolivros por mês. A primeira venda de áudio já paga a assinatura. Enquanto não assinar, venda
só o **Livro digital** e use a amostra de áudio apenas para mostrar como fica.

## Como atender um pedido (10 minutos)

1. O cliente monta o personagem na página e toca em **"Pedir pelo WhatsApp"**. A mensagem chega pronta, com
   todos os dados.
2. **Cole a mensagem aqui no Claude** e diga: "gera o livro". Eu crio o arquivo do pedido e rodo:
   ```bash
   node renda/livro-natal/gerar.mjs renda/livro-natal/pedidos/NOME.json
   ```
   Saem o PDF, a imagem da capa e o roteiro do áudio na pasta `renda/livro-natal/saida/NOME/`.
3. **Mande a prévia** (a capa e uma página) no WhatsApp: "Olha como ficou! Se aprovar, é só fazer o Pix".
4. **Recebeu o Pix?** Mande o PDF completo.
5. Se o pacote tem áudio, eu gero no ElevenLabs a partir do `roteiro-audio.txt`, com a mesma voz da amostra
   (Cecilia), e você baixa e envia o MP3.
6. Anote na planilha **"Pedidos - Livro de Natal Personalizado"** do seu Google Drive.

## Onde divulgar (grátis)

**Hoje:**
1. **Faça o livro de uma criança que você conhece** (sobrinho, filho de amigo), com autorização dos pais, e dê
   de presente. Peça para a família postar ou para você postar a reação. Esse é o melhor anúncio que existe.
2. **Status do WhatsApp:** a capa + "Fiz um livro de Natal em que a criança é a heroína. Quer um com o nome do
   seu filho? R$ 14,90". Poste 3 vezes por dia, em horários diferentes.
3. **Mande para 20 contatos que têm filhos pequenos** (mensagem abaixo). Um a um, sem disparo em massa.

**Nos próximos dias:**
4. **Grupos de mães, de escola e de bairro de Jaraguá** no Facebook e no WhatsApp (leia as regras do grupo antes).
5. **Reels/TikTok:** grave a tela do celular mudando o personagem na página (cabelo, pele, bichinho). É hipnótico
   e mostra o produto em 10 segundos.
6. **Escolas e creches:** ofereça para a professora um pacote da turma, com o livro de cada criança, e dê um
   desconto, por exemplo R$ 9,90 cada a partir de 10 livros.
7. **Lojas de brinquedo, papelarias e gráficas rápidas:** combine uma comissão para quem indicar, ou deixe a
   gráfica oferecer o livro impresso e encadernado (ela cobra a impressão e você cobra o arquivo).

## Mensagens prontas

**Para contatos com filhos:**
> Oi, [nome]! Tô fazendo uns livros de Natal personalizados: a criança vira a heroína que salva o Natal, com o
> nome dela, o jeitinho (cabelo, pele, óculos) e até o bichinho de estimação. Olha um exemplo: [manda a capa].
> Dá para montar o personagem do [nome da criança] aqui: [link da página]. Sai por R$ 14,90 e você só paga
> depois de ver a prévia. 🎄

**Status / legenda de post:**
> 🎄 E se o seu filho fosse o herói do Natal deste ano?
> Livro ilustrado com o nome, o jeitinho e o bichinho da criança + certificado de Ajudante do Papai Noel.
> Monte o personagem e veja na hora: [link]
> R$ 14,90 · pedidos até 22/12

**Depois da entrega:**
> Que bom que vocês gostaram! ❤️ Se puder me mandar um vídeo/foto da reação dele(a) e me deixar postar, te dou
> o audiolivro de presente. E se indicar para alguém, ganha 50% de desconto no próximo.

## Cuidados

- **Não use fotos de crianças sem autorização por escrito dos pais.** O produto não precisa de foto nenhuma.
- **Não invente depoimentos.** Use só reações reais, com permissão.
- Papai Noel, elfos e renas são do folclore: pode usar. **Não use personagens de marca** (Disney, Pixar,
  desenhos da TV etc.), nem se o cliente pedir.
- **Combine o preço antes de produzir e entregue o PDF completo só depois do Pix.** A prévia é a capa e uma
  página.

## Depois do Natal

O gerador serve para qualquer história. É só escrever outra em `historia.mjs` e desenhar outras cenas em
`desenhos.mjs`. Próximas ideias, em ordem de demanda: **aniversário** (o ano todo), **Páscoa** (abril), **Dia
das Crianças** (outubro) e **"primeiro dia na escola"** (fevereiro).
