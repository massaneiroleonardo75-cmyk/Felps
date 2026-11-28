# FASE 9 e 10 — Rotina de produção, crescimento e publicação

## Meta: 3 vídeos/dia sem perder qualidade
Com o fluxo atual (servidor + script), um vídeo de imagens leva ~10 min de geração/montagem + revisão. 3 por dia é viável. Clipes com fala real do Seu Zé (Google Flow) ficam limitados a ~5 por dia pelos 50 créditos grátis → usar nos vídeos de maior potencial (gancho e CTA).

## Divisão de trabalho
| Etapa | Quem | Ferramenta (R$ 0) |
|---|---|---|
| Ideia + roteiro | Claude | lista de formatos abaixo |
| Imagens | Claude (servidor) ou você no Google Flow | SDXL-Turbo / Nano Banana |
| Clipe falado (opcional) | Você no Flow, com o prompt pronto | Veo 3.1 Lite |
| Narração, legendas, montagem, capa | Claude | `montar_video.py` (Piper + ffmpeg) |
| Revisão de qualidade | Claude (checklist + Whisper) e você | — |
| Aprovação e publicação | **Você** (eu só preparo) | app TikTok |
| Métricas | Você copia do TikTok Studio, eu analiso | `metricas_videos.csv` |

## Formatos em rodízio (não repetir o mesmo 2x seguidas)
1. **Lista de dicas** ("3 truques…") — retenção pelo "o último é o melhor".
2. **Mito ou verdade** — gera comentários.
3. **Erro comum** ("você está estragando o arroz assim") — gancho de curiosidade.
4. **Storytelling curto** do Seu Zé (história da roça, 30–45 s) — compartilhamentos.
5. **Responder comentário** — prova social e comunidade.
6. **Depois dos 1.000 seguidores — produto real:** "o utensílio que o Seu Zé aprovaria", com imagens/vídeo reais do produto + Seu Zé apresentando (sem dizer que "usou" — ele é fictício). Proporção: 2 dicas para 1 produto.

## Reaproveitamento sem duplicar
- Personagem e cenários fixos (biblioteca em `03` e `04`), mudando o tema.
- Cada roteiro JSON vira modelo: troca falas e imagens de objeto.
- Uma ideia boa vira série (parte 1, 2, 3), nunca o mesmo vídeo repostado.
- Imagens de cena podem voltar em outro vídeo só com outro corte/movimento e outro texto.

## Rotina diária (≈1 h do seu tempo)
1. Manhã: eu entrego 3 vídeos prontos + descrições (pasta `08`).
2. Você revisa e aprova (10 min).
3. Você publica em 3 horários de teste (ex.: 12h, 18h, 21h) com rótulo de IA ativado.
4. Você responde comentários na 1ª hora (15 min).
5. Fim do dia: você copia os números do TikTok Studio para `metricas_videos.csv` (5 min).

## Análise semanal
- Ordenar por **taxa de conclusão** e **seguidores ganhos**; o formato vencedor ganha mais espaço na semana seguinte; o pior é reformulado (gancho, duração, tema), não repetido.
- Testar uma variável por vez (gancho, duração, horário).

## Automação (só depois de validar manualmente)
- **Já automatizado:** montagem completa (narração, legendas, zoom, aviso de IA, capa) a partir de um roteiro JSON.
- **Próximo:** gerar o lote de imagens de um roteiro com um comando; planilha de métricas com gráfico semanal.
- **Não usar:** bots de postagem, curtidas ou seguidores automáticos (violam as regras do TikTok).

## Como publicar (quando você autorizar)
Não posso publicar por você nesta sessão (sem acesso ao seu celular/computador e sem login). Quando aprovar: baixe o vídeo do GitHub (pasta `06`), abra o TikTok → **+** → selecione o vídeo → Avançar → cole a descrição de `08/V001/PUBLICACAO_V001.md` → **Mais opções → Conteúdo gerado por IA: ativar** → Publicar.
