# FASE 2 e 3 — Ferramentas gratuitas e recursos disponíveis

Data da verificação: 28/11/2026. Preços e limites mudam — conferir de novo antes de depender deles.

## FASE 2 — Ferramentas do vídeo × alternativas gratuitas

| Função | No vídeo | Custo | Alternativa gratuita escolhida | Status |
|---|---|---|---|---|
| Agregador de IAs | Tokfy | **R$ 147/mês ou R$ 297/ano** (site tokfy.io; sem plano grátis, só garantia de 7 dias) | Usar cada ferramenta gratuita diretamente (abaixo) | Não contratar |
| Imagem realista | Nano Banana 2 (via Tokfy) | — | **Google Flow** (Nano Banana incluso no plano gratuito) · **SDXL-Turbo** (código aberto, já funcionando no servidor) | SDXL-Turbo testado ✅ · Flow depende do seu login |
| Imagem → vídeo com fala | Veo 3.1 Lite (via Tokfy) | — | **Google Flow gratuito: 50 créditos/dia**, Veo 3.1 Lite em 720p, vídeos de 4, 6 ou 8 s (fontes: suporte do Google e wavespeed.ai; ~5 clipes Lite por dia) | Depende do seu login ⏳ |
| Ditado de prompt | Handy | Grátis (código aberto) | **Ditado do Windows (Win + H)** — já vem instalado, zero peso no notebook | Pronto ✅ |
| Pesquisa de produtos | Kalodata | > R$ 500/mês (segundo o vídeo) | **TikTok Creative Center** (grátis, tendências e top produtos) + lista "Compartilhe e ganhe" no app | A fazer com você |
| Edição | CapCut (aba na Tokfy) | Tem versão grátis; alguns recursos são Pro | **Nosso script com ffmpeg** (montagem automática) + **CapCut grátis** só para ajustes finos | Script testado ✅ |
| Narração | Voz gerada pelo Veo | — | **Piper TTS** (código aberto, voz pt-BR "faber", roda offline) | Testado ✅ |
| Legendas | — | — | **Geradas pelo nosso script** a partir do roteiro (sincronizadas com a narração) · conferência com **Whisper** (código aberto) | Testado ✅ |
| Música | — | — | **Biblioteca de Músicas Comerciais do TikTok**, escolhida no app na hora de postar (licenciada para uso) | No momento da publicação |
| Design (capa, perfil) | — | — | **Canva grátis** ou capa extraída automaticamente pelo script | Capa automática ✅ |
| Chat para roteiros | ChatGPT/Claude via Tokfy | — | Planos gratuitos de Gemini/ChatGPT, ou eu mesmo escrevo os roteiros | Pronto ✅ |

### Google Flow — o que sabemos e o que falta verificar
- **Público (verificado em 28/11/2026):** qualquer conta Google, 18+, em país compatível, recebe **50 créditos por dia** sem assinatura. Gratuito inclui Veo 3.1 Lite (720p, 4/6/8 s), Nano Banana e recursos de personagens.
- **Planos pagos (só para referência):** Google AI Plus R$ 24,99/mês (200 créditos/mês extras); Pro R$ 96,99/mês (1.000/mês).
- **Falta verificar com o seu login:** se sua conta tem acesso no Brasil hoje, o saldo exato de créditos e quanto cada geração consome. **Eu não faço login por você** — veja o passo a passo no PAINEL.
- **Regra de economia:** testar o prompt primeiro em imagem (barato/grátis), animar só a imagem aprovada, 1 variação por vez quando os créditos estiverem baixos.

## FASE 3 — Computador e recursos

**Importante:** nesta sessão **não há acesso ao seu notebook** (nenhum computador seu está conectado ao Claude; a lista de computadores conectados veio vazia). Por isso não usei Computer Use. Tudo foi feito num servidor na nuvem do próprio Claude, e os arquivos foram salvos no seu repositório GitHub (`massaneiroleonardo75-cmyk/felps`, branch `ccr-503cfde6-cjs6l8`), na pasta `TIKTOK IA - OPERAÇÃO`.

Para eu operar direto no seu Acer: abra o app Claude no computador → Configurações → Claude Code → Remote Control, adicione uma pasta (ex.: Documentos) e me avise.

| Recurso | Seu notebook (Acer Aspire 5, i5, 8 GB, sem GPU) | Servidor da sessão |
|---|---|---|
| Gerar imagem local (SDXL-Turbo) | Possível mas lento e pesado (~5 GB de RAM; vai travar o notebook) — **não recomendado** | ✅ ~15 s por imagem |
| Gerar vídeo com IA local | ❌ Inviável sem GPU | ❌ Inviável — usar Google Flow |
| Montagem com ffmpeg | ✅ Leve | ✅ |
| Navegador (Flow, Canva, CapCut web, TikTok) | ✅ Ideal | — (exige seu login) |

**Recomendação:** no notebook, use só o navegador (Google Flow, CapCut web, Canva, TikTok). Geração pesada e montagem ficam comigo no servidor.

## Ferramentas pagas registradas (não contratadas)

| Ferramenta | Preço | Para que serve | Alternativa gratuita em uso |
|---|---|---|---|
| Tokfy | R$ 147/mês | Tudo em um lugar, "ilimitado" | Flow grátis + servidor |
| Google AI Plus | R$ 24,99/mês | +200 créditos/mês no Flow | 50 créditos/dia grátis |
| Kalodata | > R$ 500/mês (segundo o vídeo; não verificado) | Espionagem de produtos/vendas | Creative Center + app |
| CapCut Pro | varia | Recursos premium de edição | Script ffmpeg + CapCut grátis |
