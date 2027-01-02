# Meridiano Partido

Jogo original de estratégia militar em tempo real, para um jogador, offline. Não usa nome, mapa, arte nem código de outros jogos.

**Jogar:** abra `meridiano-partido.html` com dois cliques (Chrome, Edge ou Firefox). Não precisa de internet nem de instalação. F11 deixa em tela cheia.

**Desenvolver:** o código fica em `src/` (`motor.js` regras, `ia.js` adversários, `tela.js` interface). Depois de editar:

```bash
node jogo/montar.js                  # gera o HTML único
node --test jogo/test/motor.test.js  # testes do motor
```
