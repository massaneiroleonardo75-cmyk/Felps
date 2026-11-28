# COMECE AQUI: o roteiro de amanhã

Baseado na palestra do **Leandro Ladeira no Hotmart FIRE 2026: "O funil low ticket mais fácil"**.
O funil dele é só isto: **1 produto barato + 1 página de vendas simples + criativos no Meta Ads.**
Já deixei tudo pronto. Você só precisa criar as contas, subir os arquivos e apertar os botões.

## O produto que eu escolhi para você
**"Quanto Sobra?"**: uma planilha de **R$ 27** para **motorista de app, entregador e freteiro** descobrir o **lucro de verdade**
(desconta combustível, desgaste, seguro, IPVA e depreciação) e saber se uma corrida ou frete vale a pena.

Por que esse:
- **Planilha** é exatamente o exemplo de low ticket do Ladeira (e a história da aluna que trocou a planilha por um app e parou de vender).
- **Público grande e fácil de achar:** ~1,1 milhão de motoristas de app e ~376 mil entregadores por aplicativo no Brasil (IBGE, PNAD 2025), fora os freteiros.
- **Dor clara e visual:** "o app mostra R$ 300, sobraram R$ 119". Isso vira criativo sozinho.
- **Já existe gente vendendo isso na Hotmart**: é sinal de que tem comprador. A nossa se diferencia pela depreciação, pelo "Vale a Pena?" e pela calculadora de frete.
- Tem a ver com o que você já estudou para o MudaJá (custo de frete).

---

## Checklist (≈ 3 horas no total)

### ☐ 1. Testar a planilha (15 min)
Abra `01-produto/Quanto-Sobra-Planilha-EXEMPLO.xlsx` (Excel ou Google Planilhas). Passeie pelas abas.
Troque um número amarelo e veja o Painel mudar. Se algo estiver estranho, me fala que eu ajusto.

### ☐ 2. Colocar seu nome no manual (2 min)
A Hotmart exige capa com o nome do autor. Abra o Claude Code nesta pasta e diga:
> "gera o manual com o meu nome: Fulano de Tal"

(ou rode `node ferramentas/gerar_guia.cjs "Fulano de Tal"` dentro de `funil-low-ticket/`).

### ☐ 3. Hotmart: criar conta e cadastrar o produto (40 min)
1. Crie a conta em **app.hotmart.com** e preencha **Dados pessoais** (CPF, endereço, conta bancária para receber).
2. **Produtos → Meus produtos → + Criar produto → formato eBook.**
3. Copie nome, descrição, preço e garantia de `01-produto/textos-hotmart.md`.
4. Imagem: `01-produto/capa-produto-1080.png`.
5. Aba **Conteúdo**: suba o manual (com seu nome) + as 3 planilhas.
6. Ainda **não** finalize: falta o link da página (passo 4). Ou finalize agora com a "página padrão" e troque depois.
7. Copie o **link de pagamento** (aba Links/Ofertas: `https://pay.hotmart.com/...`).

### ☐ 4. Colocar a página no ar (15 min)
Siga `02-pagina/COMO-PUBLICAR.md`: colar o link de pagamento no `index.html` → arrastar a pasta `02-pagina` no **app.netlify.com/drop**.
Volte na Hotmart → **Página do produto → Página de venda externa** → cole o link do Netlify → **Finalizar cadastro**.
A Hotmart revisa em ~15 min (até 1 dia útil).

### ☐ 5. Meta: contas + pixel (30 min)
`04-meta-ads/PASSO-A-PASSO.md`, partes 1 e 2. No fim, o ID do pixel vai no `index.html` (publicar de novo no Netlify) e na Hotmart.

### ☐ 6. Subir a campanha com os 10 criativos (40 min)
`04-meta-ads/PASSO-A-PASSO.md`, parte 3. Imagens prontas em `03-criativos/imagens/`, textos em `03-criativos/textos-anuncios.md`.
R$ 40 por dia, 10 anúncios, e **não mexe por 3 dias**.

### ☐ 7. Gravar 1 vídeo hoje mesmo (20 min)
O Ladeira pede isso na palestra: **grave um vídeo no mesmo dia**. Faça o **Vídeo A: "A nota no tanque"** de `03-criativos/roteiros-videos.md`.
Sem "oi, gente": comece com a imagem estranha. Suba como anúncio novo.

### ☐ 8. (Quando der) Vídeo de demonstração para a página
Roteiro no mesmo arquivo. Foi o que levou o aluno dele de R$ 25 mil para R$ 80 mil por dia.

---

## O que tem em cada pasta

| Pasta | O que é |
|---|---|
| `01-produto/` | As planilhas (em branco, exemplo e bônus), o manual em PDF, a capa e os textos para a Hotmart |
| `02-pagina/` | A página de vendas pronta (`index.html` + imagens) e como publicar |
| `03-criativos/` | 10 criativos em imagem (feed e stories), textos dos anúncios, roteiros de vídeo e prompts de IA |
| `04-meta-ads/` | Passo a passo da conta, do pixel, da campanha e das regras para os dias seguintes |
| `ferramentas/` | Os scripts que geraram tudo (para eu refazer rápido se você quiser mudar algo) |

## Contas rápidas
- Preço **R$ 27** → Hotmart fica com 9,9% + R$ 2,49 → você recebe **~R$ 21,84** por venda.
- Teste: **R$ 40/dia** por 7 a 12 dias (R$ 300 a R$ 500 no total). Só use dinheiro que você pode perder.
- Ponto de equilíbrio: se cada venda custar **menos de ~R$ 22** em anúncio, a campanha se paga e dá para aumentar.

## Coisas que NÃO fazer
- Não inventar depoimento (a Hotmart bane a conta). Quando vierem depoimentos reais, a gente coloca na página.
- Não colocar "de R$ 47 por R$ 27" se o produto nunca custou R$ 47 (é propaganda enganosa).
- Não prometer "ganhe R$ X" no anúncio (a Meta reprova). Fale de **controlar custos e saber o lucro**.
- Não usar logo da Uber, 99 ou iFood nos criativos.

## Quer outro produto em vez desse?
O caminho é o mesmo para qualquer planilha ou mapa mental. Me diga o tema e eu refaço planilha, página e criativos com os mesmos scripts.
