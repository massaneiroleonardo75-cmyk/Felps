// Junta src/ em um único HTML que abre com dois cliques, sem internet.
const fs = require('fs'), path = require('path'), d = f => fs.readFileSync(path.join(__dirname, 'src', f), 'utf8');
const js = ['motor.js', 'ia.js', 'tela.js'].map(d).join('\n');
fs.writeFileSync(path.join(__dirname, 'meridiano-partido.html'), d('pagina.html').replace('/*ESTILO*/', () => d('estilo.css')).replace('/*CODIGO*/', () => js));
console.log('ok: jogo/meridiano-partido.html');
