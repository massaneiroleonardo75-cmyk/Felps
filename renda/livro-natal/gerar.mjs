// Gera o livro personalizado (HTML + PDF) a partir de um pedido em JSON.
// Uso: node renda/livro-natal/gerar.mjs pedidos/exemplo.json [pasta-de-saida]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { cena, crianca } from './desenhos.mjs';
import { textos } from './historia.mjs';
export { textos };

const aqui = dirname(fileURLToPath(import.meta.url));


export function montarHtml(c) {
  const paginas = textos(c);
  const desenho = (nome) => cena(nome, c, { cidade: c.cidade, nome: c.nome });
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  const capa = paginas[0];
  const miolo = paginas.slice(1).map((p, i) => `
    <section class="pag">
      <div class="ilu">${desenho(p.cena)}</div>
      <p class="txt">${esc(p.texto)}</p>
      <div class="num">${i + 2}</div>
    </section>`).join('');

  const dedicatoria = c.dedicatoria ? `
    <section class="pag dedic">
      <div class="moldura">
        <h2>Com carinho</h2>
        <p>${esc(c.dedicatoria)}</p>
        ${c.de ? `<p class="assin">— ${esc(c.de)}</p>` : ''}
      </div>
    </section>` : '';

  const certificado = `
    <section class="pag cert">
      <div class="moldura">
        <div class="selo">★</div>
        <h2>Certificado Oficial</h2>
        <p>O Polo Norte declara que</p>
        <h1>${esc(c.nome)}</h1>
        <p>é ${c.genero === 'f' ? 'Ajudante Oficial' : 'Ajudante Oficial'} do Papai Noel,<br>por ter salvado o Natal de ${new Date().getFullYear()}.</p>
        <div class="mini"><svg viewBox="0 0 200 300" width="90">${crianca(c, { acenando: true })}</svg></div>
        <p class="assin">Papai Noel · Oficina do Polo Norte</p>
      </div>
    </section>`;

  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><title>${esc(capa.titulo)}</title>
<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: "Trebuchet MS", "DejaVu Sans", system-ui, sans-serif; color: #2b2233; }
  .pag { width: 297mm; height: 210mm; page-break-after: always; position: relative; overflow: hidden; background: #fffaf0; display: flex; flex-direction: column; }
  .ilu svg { width: 100%; height: 148mm; display: block; }
  .txt { flex: 1; display: flex; align-items: center; padding: 0 18mm; font-size: 17pt; line-height: 1.45; }
  .num { position: absolute; bottom: 5mm; right: 8mm; font-size: 10pt; color: #a08a70; }
  .capa svg { width: 100%; height: 210mm; display: block; }
  .capa h1 { position: absolute; top: 16mm; left: 0; right: 0; text-align: center; color: #fff; font-size: 34pt; text-shadow: 0 3px 12px rgba(0,0,0,.6); padding: 0 20mm; }
  .capa .sub { position: absolute; bottom: 10mm; left: 0; right: 0; text-align: center; color: #33415e; font-size: 15pt; font-weight: bold; }
  .moldura { margin: 14mm; flex: 1; border: 4mm double #c9a36a; border-radius: 8mm; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 4mm; padding: 10mm; }
  .dedic p { font-size: 20pt; max-width: 200mm; font-style: italic; }
  .dedic h2, .cert h2 { font-size: 26pt; color: #c62828; }
  .cert h1 { font-size: 40pt; color: #2f7d4a; }
  .cert p { font-size: 16pt; }
  .selo { font-size: 30pt; color: #fff; background: #c62828; width: 22mm; height: 22mm; border-radius: 50%; display: grid; place-items: center; }
  .assin { font-size: 13pt !important; color: #7a6a5a; font-style: italic; }
</style></head><body>
  <section class="pag capa">${desenho('capa')}<h1>${esc(capa.titulo)}</h1><div class="sub">Um livro feito especialmente para ${esc(c.nome)}</div></section>
  ${dedicatoria}
  ${miolo}
  ${certificado}
</body></html>`;
}

export function roteiroAudio(c) {
  return textos(c).map((p) => (p.titulo ? `${p.titulo}.` : p.texto)).join('\n\n');
}

async function main() {
  const [arquivo, saidaArg] = process.argv.slice(2);
  if (!arquivo) { console.error('Uso: node gerar.mjs pedido.json [pasta-de-saida]'); process.exit(1); }
  const c = JSON.parse(readFileSync(arquivo, 'utf8'));
  const slug = (c.nome || 'livro').normalize('NFD').replace(/[^\w]+/g, '-').toLowerCase();
  const saida = saidaArg || join(aqui, 'saida', slug);
  mkdirSync(saida, { recursive: true });

  const html = montarHtml(c);
  writeFileSync(join(saida, 'livro.html'), html);
  writeFileSync(join(saida, 'roteiro-audio.txt'), roteiroAudio(c));

  const { chromium } = createRequire(import.meta.url)('playwright');
  const navegador = await chromium.launch();
  const pagina = await navegador.newPage();
  await pagina.setContent(html, { waitUntil: 'load' });
  await pagina.pdf({ path: join(saida, `livro-${slug}.pdf`), preferCSSPageSize: true, printBackground: true });
  await pagina.setViewportSize({ width: 1123, height: 794 });
  await pagina.screenshot({ path: join(saida, 'capa.png'), clip: { x: 0, y: 0, width: 1123, height: 794 } });
  await navegador.close();
  console.log(`Livro pronto em ${saida} (${basename(arquivo)})`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
