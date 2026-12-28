# Radar da bolsa

Ranking diário de ações, FIIs, ETFs e BDRs da B3, do melhor para o pior, em uma página interativa única.
Projeto independente do MudaJá: usa só o Node (22.21+), sem dependências nem chave de API.

```bash
npm run bolsa   # baixa as cotações e gera bolsa/saida/index.html (uns 10 segundos)
npm test
```

| Arquivo | O que faz |
|---|---|
| `coletor.js` | Lista de ativos (brapi.dev) e histórico diário ajustado (Yahoo Finance) |
| `motor.js` | Indicadores, nota de 0 a 100 por perfil e simulação histórica |
| `atualizar.js` | Junta tudo e gera a página; para com erro, sem gerar nada, se os dados vierem incompletos ou velhos |
| `modelo.html` | A página |

## Decisões

- **Dois perfis.** Equilibrado (pouca oscilação, alta em 12 meses, perto da máxima) e Agressivo (alta em 1 e 3 meses).
  A primeira versão só tinha o Agressivo; na simulação ele perdeu para o Ibovespa e para o Tesouro Selic.
- **Nenhum perfil bateu o Tesouro Selic desde 2023**, e a vantagem do Equilibrado sobre a média das ações não é
  estatisticamente significativa. A página mostra isso. Não mexa nos pesos até o passado ficar bonito: é sobreajuste.
- **Ações travadas saem.** Oscilação diária abaixo de 1% costuma indicar oferta de compra (OPA), sem espaço para subir.
- **Uma classe por empresa**, a mais negociada, e liquidez mínima de R$ 5 mi por dia (R$ 1 mi para FIIs, ETFs e BDRs).
- **Só preço e volume.** Balanços e notícias não entram na nota.
