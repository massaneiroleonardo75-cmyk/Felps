// Gera os PNG dos criativos (feed 4:5 e stories 9:16) e a capa do produto.
// Uso (dentro de funil-low-ticket/): node ferramentas/gerar_criativos.cjs
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const raiz = process.cwd();
  const html = 'file://' + path.join(raiz, 'ferramentas', 'criativos.html');
  const browser = await chromium.launch();
  const shot = async (id, h, out) => {
    const page = await browser.newPage({ viewport: { width: 1080, height: h } });
    await page.goto(`${html}?id=${id}&h=${h}`);
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: path.join(raiz, out) });
    await page.close();
  };
  for (let i = 1; i <= 10; i++) {
    const n = String(i).padStart(2, '0');
    await shot(`c${i}`, 1350, `03-criativos/imagens/${n}-feed-1080x1350.png`);
    await shot(`c${i}`, 1920, `03-criativos/imagens/${n}-stories-1080x1920.png`);
  }
  await shot('capa', 1080, '01-produto/capa-produto-1080.png');
  await shot('capa', 1080, '02-pagina/img/capa-produto.png');
  await browser.close();
  console.log('ok');
})();
