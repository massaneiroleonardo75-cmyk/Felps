// Gera o "Manual de Instruções" em PDF (a Hotmart exige capa com título + nome do autor).
// Uso (dentro de funil-low-ticket/): node ferramentas/gerar_guia.cjs "Seu Nome Completo"
const { chromium } = require('playwright');
const path = require('path');

const autor = process.argv[2] || '[SEU NOME AQUI]';
const raiz = process.cwd();
const fs = require('fs');
const img = (f) => 'data:image/png;base64,' + fs.readFileSync(path.join(raiz, '02-pagina', 'img', f)).toString('base64');

const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>
@page{size:A4;margin:18mm 16mm}
body{font-family:Inter,sans-serif;color:#111827;line-height:1.55;font-size:12.5pt}
.capa{box-sizing:border-box;height:255mm;background:linear-gradient(160deg,#14532d,#052e16);color:#fff;border-radius:6mm;padding:22mm 16mm;display:flex;flex-direction:column;justify-content:space-between;page-break-after:always}
.capa h1{font-size:64pt;line-height:.95;margin:0;color:#facc15;letter-spacing:-2px}
.capa .sub{font-size:18pt;margin-top:8mm}
.capa .autor{font-size:16pt;font-weight:700}
h2{color:#14532d;font-size:20pt;margin:0 0 4mm;page-break-after:avoid}
h3{color:#14532d;margin:6mm 0 2mm}
.passo{border-left:4px solid #facc15;padding:2mm 0 2mm 5mm;margin:4mm 0}
img{width:100%;border:1px solid #e5e7eb;border-radius:3mm;margin:3mm 0}
.nova{page-break-before:always}
.dica{background:#dcfce7;border-radius:3mm;padding:4mm 5mm;margin:4mm 0}
</style></head><body>
<div class="capa">
  <div style="font-weight:800;letter-spacing:2px">MANUAL DE INSTRUÇÕES</div>
  <div><h1>Quanto<br>Sobra?</h1><div class="sub">A planilha do lucro de verdade para motorista de app, entregador e freteiro</div></div>
  <div class="autor">Autor: ${autor}</div>
</div>

<h2>Bem-vindo</h2>
<p>Você recebeu 3 arquivos:</p>
<ul>
<li><b>Quanto-Sobra-Planilha.xlsx</b> — a sua planilha, em branco, pronta para usar.</li>
<li><b>Quanto-Sobra-Planilha-EXEMPLO.xlsx</b> — a mesma planilha preenchida com um mês de exemplo, para você ver como fica.</li>
<li><b>Bonus-Manutencao-em-Dia.xlsx</b> — coloque o km atual do veículo e ela avisa o que está vencendo (óleo, pneu, freio, correia...).</li>
</ul>
<p>Na planilha, <b>amarelo = você preenche</b>. Cinza e verde = a planilha calcula sozinha.</p>

<h3>Como abrir no celular (grátis)</h3>
<div class="passo">1. Baixe o arquivo pelo link do e-mail da Hotmart.<br>2. Abra o app <b>Google Drive</b> → botão <b>+</b> → <b>Upload</b> → escolha o arquivo.<br>3. Toque no arquivo → <b>Abrir com Google Planilhas</b>. Pronto, salva sozinho.</div>
<p>No computador, abre direto no Excel ou no Google Planilhas (drive.google.com).</p>

<h2 class="nova">Passo 1 — Configurar (5 minutos, uma vez só)</h2>
<p>Na aba <b>Configurar</b>, coloque o consumo do seu veículo, o preço do combustível, o custo de manutenção e os seus custos fixos (seguro, IPVA, parcela/aluguel, celular, MEI). Não sabe algum valor? Deixe o que está lá: são médias. Ajuste depois.</p>
<div class="dica"><b>Depreciação:</b> todo carro perde valor com o tempo e com a quilometragem (em média 10% ao ano). Esse dinheiro sai do seu bolso mesmo que você não veja. Coloque o valor do seu carro hoje.</div>
<img src="${img('print-configurar.png')}">

<h2 class="nova">Passo 2 — Diário (30 segundos por dia)</h2>
<p>No fim do dia, na aba <b>Diário</b>, preencha uma linha para cada app ou cliente: data, app, quanto o app mostrou, gorjetas, km rodados, horas e outros gastos (comida, pedágio, lavagem). Usou dois apps no mesmo dia? Duas linhas com a mesma data.</p>
<div class="dica"><b>Km rodados:</b> anote o km do painel quando sai e quando volta. A diferença é o que conta, inclusive os km rodando vazio.</div>
<img src="${img('print-diario.png')}">

<h2 class="nova">Passo 3 — Painel (olhe toda semana)</h2>
<p>Na aba <b>Painel</b>, escolha o mês e o ano. Você vê: o que o app mostrou, quanto sobrou de verdade, seu lucro por hora, por km e por dia, qual app paga melhor e quanto falta para a sua meta.</p>
<img src="${img('print-painel.png')}">

<h2 class="nova">Bônus — Vale a Pena?</h2>
<p><b>Parte 1:</b> antes de aceitar uma corrida ou entrega, coloque o valor, os km (até buscar + da viagem) e o tempo. A planilha diz <b>VALE A PENA</b>, <b>NO LIMITE</b> ou <b>RECUSA</b>, e mostra o valor mínimo.</p>
<p><b>Parte 2:</b> para frete, mudança ou entrega particular: coloque km, horas, ajudantes e pedágio. A planilha calcula o preço mínimo e o preço sugerido para passar ao cliente.</p>
<img src="${img('print-vale-a-pena.png')}">

<h3>Dúvidas?</h3>
<p>Responda o e-mail de compra da Hotmart que eu te ajudo.</p>
<p style="color:#6b7280;font-size:10pt">Os valores padrão são médias e servem de ponto de partida. Os resultados dependem dos seus números reais.</p>
</body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'load' });
  await page.pdf({ path: path.join(raiz, '01-produto', 'Quanto-Sobra-Manual.pdf'), format: 'A4', printBackground: true });
  await browser.close();
  console.log('PDF gerado com autor:', autor);
})();
