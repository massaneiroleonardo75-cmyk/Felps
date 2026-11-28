# PAINEL DA OPERAÇÃO — TikTok IA

**Última atualização:** 28/11/2026 · **Valor gasto até agora: R$ 0,00**

## Etapas concluídas
- [x] **FASE 1:** vídeo de referência (20:50) analisado inteiro: transcrição completa + 250 quadros → `01 - Planejamento/2026-11-28_FASE1_documentacao_do_metodo.md`
- [x] **FASE 2:** ferramentas do vídeo mapeadas e alternativas gratuitas definidas → `10 - Ferramentas e Tutoriais/2026-11-28_FASE2-3_...md`
- [x] **FASE 3:** recursos avaliados (seu notebook não está conectado a esta sessão; trabalho feito no servidor)
- [x] **FASE 4:** estrutura de pastas + este painel
- [x] **FASE 5:** ferramentas gratuitas configuradas no servidor: SDXL-Turbo (imagens), Piper (voz pt-BR), Whisper (transcrição/QA), ffmpeg + script de montagem
- [x] **FASE 6:** método reproduzido de forma adaptada (personagem fixo de IA → cenas → vídeo 9:16), sem as partes enganosas
- [x] **FASE 7:** 1º vídeo completo: **V001 "3 truques da cozinha da roça"** (32,7 s)
- [x] **FASE 8:** revisão de qualidade e 3 correções (zoom, quebra de legenda, CTA pouco claro) + 2 cenas descartadas
- [x] **FASE 9/10:** rotina de produção, calendário, planilhas de métricas e de produtos

## Etapas pendentes (dependem de você)
1. **Aprovar o V001** (ver `08 - Publicações/V001/PUBLICACAO_V001.md`) e publicar com o rótulo de IA ativado.
2. **Conta do TikTok:** criar ou escolher a conta (nome sugerido: "Seu Zé da Roça IA" ou "Cozinha do Seu Zé"); bio sugerida: "Truques de cozinha da roça 👨‍🌾 | Personagem fictício criado com IA".
3. **TikTok Shop:** TikTok Studio → TikTok Shop para criadores → Aplicar → verificação de identidade (você faz; eu não mexo em documentos).
4. **Google Flow:** entrar em flow.google.com com sua conta Google e me dizer (ou mandar print): se abriu, quantos créditos aparecem, e se Veo 3.1 Lite e Nano Banana estão disponíveis.
5. **(Opcional) Conectar seu notebook** para eu operar o navegador: app Claude no computador → Configurações → Claude Code → Remote Control → adicionar uma pasta.

## Ferramentas utilizadas
| Ferramenta | Uso | Custo |
|---|---|---|
| SDXL-Turbo (código aberto) | imagens | R$ 0 |
| Piper TTS, voz pt_BR-faber | narração | R$ 0 |
| Whisper (faster-whisper) | transcrição do vídeo de referência e QA da narração | R$ 0 |
| ffmpeg + `montar_video.py` | montagem, legendas, zoom, capa | R$ 0 |
| Hugging Face | download dos modelos abertos | R$ 0 |

## Créditos gratuitos
| Serviço | Saldo |
|---|---|
| Google Flow | não verificado (precisa do seu login); oficialmente 50/dia |
| Modelos locais no servidor | sem limite de créditos |

## Conteúdos produzidos
| ID | Tema | Arquivo | Status |
|---|---|---|---|
| V001 | 3 truques da cozinha da roça | `06 - Vídeos Finalizados/2026-11-28_V001_truques_da_roca.mp4` | Pronto, aguardando aprovação |

## Próximas tarefas (próxima sessão)
1. Produzir V002 (parte 2) e V003 (mito ou verdade) com o mesmo fluxo.
2. Se o Flow estiver liberado: refazer o gancho do V001 com o Seu Zé **falando** (Veo 3.1 Lite, 8 s) e comparar a qualidade.
3. Validar no app 5 produtos candidatos e preencher `produtos_candidatos.csv`.
4. Lançar as primeiras métricas assim que o V001 for publicado.

## Problemas encontrados
- Rede do servidor bloqueava o Hugging Face → criei o ambiente "Felps - TikTok IA" liberando só os endereços do Hugging Face (com sua aprovação na tela).
- Imagem de produto gerada por IA sai **inventada** → regra: produto sempre com imagem real.
- Modelo de imagem errou a física (ovo boiando) → cena trocada.
- Voz sintética pronunciou mal "me segue" → CTA reescrito e reconferido com o Whisper.
- Seu notebook não está conectado → sem Computer Use nesta sessão.
- Modelo de voz (63 MB) e pesos do SDXL-Turbo não foram salvos no repositório (tamanho); são baixados de novo com 1 comando (ver `10 - Ferramentas e Tutoriais/scripts`).

## Melhorias necessárias
- Resolução das imagens (512 px ampliado) → usar Nano Banana no Flow quando possível.
- Voz feminina/variações de voz: Piper pt-BR só tem vozes masculinas boas; testar outras opções gratuitas.
- Clipes com movimento real (Veo) para os ganchos.
- Música: escolher no app da biblioteca comercial.

## Possíveis custos futuros (NÃO contratados)
| O quê | Preço | Quando faria sentido |
|---|---|---|
| Google AI Plus | R$ 24,99/mês | se 50 créditos/dia do Flow virarem gargalo |
| Tokfy | R$ 147/mês | não recomendado agora |
| Kalodata | > R$ 500/mês | só com vendas recorrentes |
