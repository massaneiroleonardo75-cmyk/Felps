# Meta Ads (Facebook + Instagram): passo a passo

O Ladeira resume assim: **configurar a conta → instalar o pixel e integrar com a Hotmart → subir a campanha com 10 criativos.**
Ele não ensina o funil mais avançado, ensina o mais fácil. Vamos fazer o fácil.

> Os menus da Meta mudam de nome com frequência. Se algum botão estiver diferente, procure pela palavra principal (ex.: "Pixel", "Conjunto de dados", "Gerenciador de Eventos").

---

## Parte 1: Contas (uns 20 minutos, faz uma vez)

1. **Página do Facebook** para o produto
   facebook.com → menu → **Páginas** → **Criar nova página** → nome: `Quanto Sobra?` → categoria: "Produto/serviço".
   Foto de perfil: use a `capa-produto-1080.png`.
2. **Instagram** (opcional, mas recomendado): crie `@quantosobra.app` (ou parecido), mude para **conta profissional** e conecte à página do Facebook.
   Dá para anunciar sem Instagram próprio, mas com ele o anúncio aparece com o seu nome.
3. **Portfólio empresarial (Business)**
   Entre em **business.facebook.com** → crie o portfólio empresarial com o nome `Quanto Sobra` → adicione a página.
4. **Conta de anúncios**
   Configurações do negócio → **Contas** → **Contas de anúncios** → **Adicionar** → **Criar nova conta**.
   Moeda: **BRL** · Fuso: **São Paulo**. (Não dá para mudar moeda depois.)
5. **Forma de pagamento**
   Na conta de anúncios → **Cobrança e pagamentos** → adicione cartão ou **Pix (saldo pré-pago)**.
   Dica: pré-pago com Pix é mais seguro para começar. Coloque o valor do seu teste (ex.: R$ 300).

## Parte 2: Pixel + Hotmart (10 minutos)

1. Abra o **Gerenciador de Eventos**: business.facebook.com/events_manager
2. **Conectar dados** (ou "+") → **Web** → nome `Quanto Sobra` → criar. Se perguntar como instalar, escolha **instalar manualmente** e só **copie o número (ID)**. Não precisa colar código nenhum: a página já tem.
3. Cole o ID em **dois lugares**:
   - **Na página:** `02-pagina/index.html` → `PIXEL_ID: "SEU_NUMERO"` → publique de novo no Netlify (arrastar a pasta).
   - **Na Hotmart:** app.hotmart.com → **Ferramentas** → **Ver todas** → **Pixel de Rastreamento** → escolha o produto → **Facebook + Instagram** → cole o ID → **Continuar** → marque os eventos (deixe todos que vierem marcados, principalmente **Compra/Purchase** e **Iniciar finalização da compra**) → **Continuar** → **Salvar**.
4. **Teste:** abra a sua página no celular, clique no botão e chegue no checkout. No Gerenciador de Eventos, em uns minutos devem aparecer **PageView** e **ViewContent** (da página) e **InitiateCheckout** (da Hotmart).

Pronto. Como o Ladeira disse: "a Hotmart faz o trabalho difícil, você só copia e cola. O pixel é que precisa ser inteligente, você não."

## Parte 3: Subir a campanha (20 minutos)

Gerenciador de Anúncios (adsmanager.facebook.com) → **+ Criar**

**Campanha**
- Objetivo: **Vendas**
- Configuração: **campanha de vendas manual** (se oferecer "Advantage+", pode usar também; o importante é o resto)
- Nome: `QS - Vendas - Teste 1`
- Orçamento da campanha (Advantage): **R$ 40 por dia**

**Conjunto de anúncios**
- Local da conversão: **Site**
- Pixel: `Quanto Sobra` · Evento: **Compra** (se não deixar escolher porque o pixel é novo, use **Iniciar finalização da compra** nos primeiros dias)
- Público: **Brasil**, 21 a 60 anos, todos os gêneros. Deixe o **público Advantage+ ligado**. Não precisa colocar interesses: o criativo é que escolhe o público ("motorista de app" está escrito na imagem).
- Posicionamentos: **Advantage+ (automático)**

**Anúncios: 10 anúncios, 1 por criativo**
Para cada anúncio (o `01`, o `02`...):
- Identidade: a página do Facebook (e o Instagram, se tiver)
- Formato: imagem única → suba o `NN-feed-1080x1350.png` e, em "personalizar por posicionamento", o `NN-stories-1080x1920.png` para Stories e Reels
- Texto principal e título: copie de `03-criativos/textos-anuncios.md`
- Link: `https://SEU-SITE.netlify.app/?utm_source=meta&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`
- Botão: **Comprar agora**
- Nome do anúncio: `01-noticia`, `02-errado-certo`... (facilita saber qual vendeu)

Dica: crie o anúncio 01 completo, depois use **Duplicar** e só troque imagem e texto. Vai muito mais rápido.

Quando gravar os vídeos (roteiros em `03-criativos/roteiros-videos.md`), suba cada um como um anúncio novo no mesmo conjunto.

**Publicar.** A Meta revisa os anúncios (normalmente minutos, às vezes até 24h).

---

## Parte 4: O que fazer nos dias seguintes (regras simples)

**Sua conta de equilíbrio:** cada venda de R$ 27 te deixa uns **R$ 21,84** depois da taxa da Hotmart.
Se o anúncio gasta menos que isso por venda, está pagando a conta.

| Quando | O que fazer |
|---|---|
| Dias 1 a 3 | **Não mexa em nada.** A Meta está aprendendo. |
| Dia 3 em diante | Anúncio que já gastou **R$ 30+ sem nenhuma venda** → desligue. |
| Anúncio com venda a menos de ~R$ 22 cada | É vencedor. Não mexa nele. |
| Campanha com custo por venda abaixo de R$ 22 por 3 dias seguidos | Suba o orçamento **20%** (R$ 40 → R$ 48). No máximo a cada 2 dias. |
| Sobrou pouca coisa ligada | Faça novos criativos **parecidos com o vencedor** (mesmo ângulo, imagem/texto diferente) e grave os vídeos. |

**Onde ver se vendeu:** no app da Hotmart (notificação de venda) e no Gerenciador de Anúncios, coluna **Compras** / **Custo por compra**.

**Se tiver muitos cliques e nenhuma venda:** o problema é a página (teste o link do checkout, coloque o vídeo de demonstração).
**Se tiver poucos cliques:** o problema é o criativo (troque o começo/gancho: lembre do "doce de leite").

## Orçamento honesto
- Separe um valor que você **pode perder** para testar, por exemplo **R$ 300 a R$ 500** (7 a 12 dias de R$ 40).
- Low ticket às vezes só empata no começo. O objetivo do primeiro teste é: **primeira venda + descobrir qual criativo funciona**. Depois é escalar o que funcionou.
- Nada aqui é garantia de resultado. Comece pequeno e siga as regras da tabela.
