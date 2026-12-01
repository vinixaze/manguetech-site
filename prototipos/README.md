# Protótipos

Cada protótipo vive em uma pasta própria, com o slug do protótipo no nome. A
página-mãe (`prototipos/index.html`) apresenta o catálogo e os capítulos de
leitura; cada pasta abaixo dela é uma amostra navegável.

```
prototipos/
├── index.html                         # Página "Protótipos" (catálogo + evidências)
├── README.md                          # Este guia
└── micro-escala-matematica/           # Protótipo 01 — Teste 01-A
    └── index.html                     # Amostra navegável
```

## Adicionar um novo protótipo

1. **Crie a pasta** com um slug curto, sem espaços e sem acentos:

   ```text
   prototipos/avaliacao-leitura/
   └── index.html
   ```

2. **Copie** `micro-escala-matematica/index.html` como ponto de partida ou use
   a estrutura mínima abaixo:

   ```html
   <!DOCTYPE html>
   <html lang="pt-BR">
   <head>
     ...
     <link rel="stylesheet" href="../../assets/css/mangue.css" />
     <link rel="stylesheet" href="../../assets/css/prototipo.css" />
     ...
   </head>
   <body data-page="prototipos" data-root="../../">
     <div data-site-header></div>
     <main id="conteudo"> ... </main>
     <div data-site-footer></div>

     <script defer src="../../assets/js/icons.js"></script>
     <script defer src="../../assets/js/data.js"></script>
     <script defer src="../../assets/js/site.js"></script>
   </body>
   </html>
   ```

   - `data-page="prototipos"` mantém o item **Protótipos** ativo no menu.
   - `data-root="../../"` informa que a página está dois níveis abaixo da raiz;
     é isso que faz o cabeçalho, o rodapé e as imagens compartilhadas
     funcionarem sem caminhos absolutos.

3. **Adicione o link** na página `prototipos/index.html` (cards, capítulos e
   chamadas finais) apontando para:

   ```text
   prototipos/<slug>/index.html
   ```

4. **Assets exclusivos** do protótipo (imagens, dados, CSS extra) ficam dentro
   da pasta dele:

   ```text
   prototipos/avaliacao-leitura/
   ├── index.html
   └── assets/
       └── dados-leitura.js
   ```

5. **Não duplique** cabeçalho, rodapé ou modal de contato. Eles são injetados
   por `assets/js/site.js` a partir dos marcadores `data-site-header` e
   `data-site-footer`.

## Regra de caminhos

| Página                          | `data-root` |
| ------------------------------- | ----------- |
| `home/index.html`               | `../`       |
| `proposta/index.html`           | `../`       |
| `prototipos/index.html`         | `../`       |
| `sobre/index.html`              | `../`       |
| `prototipos/<slug>/index.html`  | `../../`    |

Mantenha os links de conteúdo relativos à raiz do site (`assets/...`,
`home/index.html`, `proposta/index.html` etc.). O `site.js` aplica o
`data-root` automaticamente no menu, no rodapé, no logo e nas imagens
compartilhadas.
