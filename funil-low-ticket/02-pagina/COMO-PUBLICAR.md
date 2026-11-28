# Como colocar a página no ar (grátis, uns 10 minutos)

A página é a pasta `02-pagina` inteira (o `index.html` + a pasta `img`).

## 1. Preencher a configuração (2 minutos)
Abra `index.html` no Bloco de Notas (Windows: botão direito → Abrir com → Bloco de Notas).
Lá no começo tem este bloco. Troque só o que está entre aspas:

```js
CHECKOUT_URL: "https://pay.hotmart.com/COLE_SEU_CODIGO_AQUI",   // link de pagamento da Hotmart
PIXEL_ID: "",                                                    // número do pixel da Meta
VIDEO_YOUTUBE: "",                                               // opcional: link do vídeo de demonstração
PRECO: "27"
```

- **Link de pagamento:** Hotmart → Produtos → Meus produtos → seu produto → aba **Links** (ou "Ofertas") → copie o link que começa com `https://pay.hotmart.com/...`
- **Pixel:** é o número que você copia no Gerenciador de Eventos da Meta (passo 4 do COMECE-AQUI).
- **Vídeo:** se gravar o vídeo de demonstração, suba no YouTube como **Não listado** e cole o link. Sem vídeo, a página mostra o print do painel (já funciona assim).

Salve o arquivo.

## 2. Publicar no Netlify Drop
1. Entre em **https://app.netlify.com/drop**
2. Crie a conta grátis (pode entrar com o Google).
3. **Arraste a pasta `02-pagina` inteira** para a área pontilhada.
4. Em alguns segundos aparece um link tipo `https://nome-aleatorio-123.netlify.app`. Essa é a sua página.
5. Em **Site configuration → Change site name** troque para algo como `quantosobra` → fica `https://quantosobra.netlify.app` (se estiver livre).

**Para atualizar depois** (ex.: colocou o pixel): no Netlify, abra o site → **Deploys** → arraste a pasta de novo.

## 3. Testar (obrigatório)
Abra o link **no celular**:
- [ ] A calculadora "Faça o teste" muda o resultado quando você troca os números?
- [ ] Os botões amarelos abrem o checkout da Hotmart com o produto certo?
- [ ] As imagens aparecem?

## Opcional: domínio próprio
Um domínio `.com.br` custa uns R$ 40/ano no registro.br. Dá mais confiança, mas **não precisa para começar**.
