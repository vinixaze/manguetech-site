# MangueTech — site institucional

Site estático multipágina da MangueTech: **Data Analytics e Inteligência
Artificial aplicada à Educação Básica**. Não há backend nem etapa de build: os
arquivos são servidos como estão.

---

## 1. Como visualizar

Qualquer servidor estático funciona. Na raiz do projeto:

```bash
python3 -m http.server 4173
# abra http://localhost:4173/
```

A raiz (`/`) redireciona para `home/index.html`. Também é possível abrir as
páginas diretamente (`home/index.html`, `proposta/index.html` etc.) sem
servidor.

---

## 2. Organização dos diretórios

Cada página tem um diretório com o próprio nome. Assim fica evidente onde
alterar cada parte do site e onde acrescentar novas páginas ou protótipos.

```text
.
├── index.html                         # Entrada do site → redireciona para home/
│
├── home/
│   └── index.html                     # Home
├── proposta/
│   └── index.html                     # A proposta
├── prototipos/
│   ├── index.html                     # Protótipos (catálogo + evidências)
│   ├── README.md                      # Como adicionar novos protótipos
│   └── micro-escala-matematica/
│       └── index.html                 # Protótipo 01 — Teste 01-A
├── sobre/
│   └── index.html                     # Sobre
│
├── assets/                            # Recursos compartilhados por todas as páginas
│   ├── css/
│   │   ├── mangue.css                 # Design system e layout institucional
│   │   └── prototipo.css              # Ajustes visuais dos protótipos
│   ├── js/
│   │   ├── icons.js                   # Ícones SVG inline
│   │   ├── data.js                    # Identidade e navegação
│   │   └── site.js                    # Cabeçalho, rodapé, modal e revelações
│   └── img/                           # Logo, favicon e imagens do site
│
├── _referencias/                      # Materiais de origem (não publicados)
│   ├── home_manguetech.html           # Referência original da home
│   ├── micro_escala_matematica_t1.html # Referência original do protótipo 01
│   ├── requisito_micro_escala_matematica.docx
│   ├── requisitos_página_home.pdf
│   ├── Requisitos Gerais do Site - MangueTech.md.pdf
│   └── logo.svg                       # Cópia de trabalho da logomarca
│
├── _arquivo/                          # Páginas antigas, fora do site atual
│   └── ...
│
└── _publish/                          # Pacote de publicação (gerado a partir do site)
    ├── deploy.json
    ├── worker.js
    └── public/                        # Cópia publicada da raiz do site
```

### Regra dos caminhos

As páginas usam caminhos relativos à raiz do site e informam a própria
profundidade no `<body>`:

```html
<body data-page="prototipos" data-root="../../">
```

- `data-root="../"` → páginas de primeiro nível (`home/`, `proposta/`,
  `prototipos/`, `sobre/`);
- `data-root="../../"` → protótipos dentro de `prototipos/<slug>/`.

O `assets/js/site.js` lê esse atributo e monta o cabeçalho, o rodapé, a logo e
os links do menu com o prefixo correto. Por isso o mesmo componente funciona em
qualquer profundidade sem URLs absolutas — inclusive ao abrir por `file://`.

---

## 3. Onde atualizar o conteúdo

### 3.1 Identidade, menu e rodapé

Ficam em **`assets/js/data.js`**:

```js
MT.site = {
  name: 'MangueTech',
  tagline: 'data driven & IA',
  city: 'Recife, Pernambuco • Brasil',
  website: 'www.manguetech.com.br',
  description: '...',
  response: 'Respondemos em até 1 dia útil.'
};

MT.nav = [
  { id: 'home', label: 'Home', href: 'home/index.html' },
  { id: 'proposta', label: 'A proposta', href: 'proposta/index.html' },
  { id: 'prototipos', label: 'Protótipos', href: 'prototipos/index.html' },
  { id: 'sobre', label: 'Sobre', href: 'sobre/index.html' }
];
```

Os `href` do menu são relativos à raiz do site. O `site.js` aplica o
`data-root` da página automaticamente.

O ano do rodapé é calculado na hora. O contato acontece pelo modal acionado
pelos botões com `data-contact` (`cliente`, `parceiro` ou `investidor`).

Os canais ficam em `MT.contact`, em `assets/js/data.js`:

- `email` — destino das mensagens;
- `whatsapp` — número no formato internacional, só dígitos;
- `whatsappDisplay` — versão legível usada no rodapé;
- `formEndpoint` — endpoint do FormSubmit que envia o e-mail sem backend.

Para trocar o e-mail ou o WhatsApp, altere apenas esse objeto.

### 3.2 Home — `home/index.html`

Conteúdo editorial da página principal:

- hero e comparação "Visão tradicional × Raio-X MangueTech";
- contexto, tese e jornada dos cinco prismas;
- arquitetura, ecossistema e sinais;
- chamada final para o protótipo de Matemática.

### 3.3 A proposta — `proposta/index.html`

Apresenta a tese, as cinco leituras analíticas e a chamada para a amostra
(`#amostra`).

### 3.4 Protótipos — `prototipos/index.html`

Página-mãe dos protótipos. Reúne o catálogo e os capítulos de leitura dos dados
do teste piloto (larga escala, micro escala e decisão pedagógica).

Para publicar um novo protótipo, siga o guia
**[`prototipos/README.md`](prototipos/README.md)**.

### 3.5 Sobre — `sobre/index.html`

Narrativa da startup em cinco blocos, cada um com uma ilustração vetorial
animada em `assets/img/sobre-*.svg`:

1. **Hero** — a origem na sala de aula e a escolha pela cultura de dados.
2. **De onde viemos** — mais de 20 anos de experiência na educação básica.
3. **A virada** — personalização exige cultura de dados e rotina de decisão.
4. **Evidência** — métricas pedagógicas com lastro científico, traduzidas para
   a linguagem da escola.
5. **Chão da escola** — a visão de fora organiza, mas a decisão que transforma
   é a de quem está na sala.

O bloco **Estágio** fecha a narrativa com quatro frentes da fase atual, cada uma
com sua própria ilustração animada:

- validação do produto — `assets/img/sobre-estagio-validacao.svg`;
- parcerias e investidores — `assets/img/sobre-estagio-parcerias.svg`;
- ampliação do campo de atuação — `assets/img/sobre-estagio-expansao.svg`;
- modelo de negócio B2B/B2C — `assets/img/sobre-estagio-modelo.svg`.

As ilustrações usam fluxos animados em SVG; o componente `.mt-stream`
acrescenta varredura e partículas sobre cada imagem.

### 3.6 Protótipo de Matemática

`prototipos/micro-escala-matematica/index.html` é uma adaptação de
`_referencias/micro_escala_matematica_t1.html`.

Particularidades:

- mantém **Tailwind CDN** e **Lucide** para a interface analítica;
- carrega `assets/css/mangue.css`, `assets/css/prototipo.css`, `icons.js`,
  `data.js` e `site.js` para receber o cabeçalho, o rodapé e o modal do site;
- tem um **subnav contextual** fixo abaixo do cabeçalho principal;
- inclui a jornada analítica animada (componente → caderno → mapa de calor →
  taxonomia → raio-X);
- a moldura do **Guia Audiovisual de Leitura dos Resultados** está pronta para
  receber o material definitivo.

#### Onde inserir o material audiovisual

Procure no arquivo por:

```text
MOLDURA 16:9 • AGUARDANDO INCORPORAÇÃO
```

Substitua o conteúdo interno da moldura (`aspect-video`) por um `<video>`,
`<iframe>` ou componente de player. **Não use a palavra "vídeo" na interface do
protótipo** — o termo adotado é **Guia Audiovisual de Leitura dos Resultados**.

#### Dados do protótipo

Os dados do Teste 01-A ficam no próprio arquivo, no script final:

- `DISCIPLINES` — vitrine de componentes;
- `QUESTIONS_DATA` — 10 itens e estatísticas por turma;
- `COHORT_ANALYTICS` — panorama, taxonomia e subtipos por turma;
- geração determinística dos 142 estudantes anonimizados.

Números de referência usados no site:

| Indicador              | Valor                    |
| ---------------------- | ------------------------ |
| Turmas                 | 5                        |
| Estudantes             | 142                      |
| Itens                  | 10                       |
| Acerto médio           | 53,2%                    |
| Melhor turma           | 8º Ano A — 73,1%         |
| Menor turma            | 6º Ano A — 42,4%         |
| Item mais crítico      | Q9T1A — 35,5%            |
| Erro de interpretação  | 47,0% dos erros          |

Ao alterar esses dados, atualize também os textos correspondentes em
`home/index.html`, `proposta/index.html` e `prototipos/index.html`.

---

## 4. Estrutura compartilhada das páginas

Todas as páginas institucionais seguem o mesmo esqueleto:

```html
<body data-page="home" data-root="../">
  <a class="mt-skip" href="#conteudo">Ir para o conteúdo</a>
  <div data-site-header></div>
  <main id="conteudo"> ... </main>
  <div data-site-footer></div>
</body>
```

O `assets/js/site.js` injeta:

- cabeçalho com menu ativo conforme `data-page`;
- rodapé com navegação e canais diretos (e-mail e WhatsApp);
- modal de contato com os três perfis (Rede/Escola, Parceiro, Investidor);
- formulário com nome completo, e-mail, WhatsApp e objetivo principal;
- envio por e-mail via FormSubmit e atalho para continuar no WhatsApp;
- animações de revelação ao rolar.

---

## 5. Design system

Tokens em `assets/css/mangue.css` (`:root`):

| Token      | Valor     | Uso                              |
| ---------- | --------- | -------------------------------- |
| `--navy`   | `#0d162c` | Fundo escuro principal           |
| `--deep`   | `#080e1d` | Fundo profundo / rodapé          |
| `--card`   | `#131f3d` | Cards escuros                    |
| `--border` | `#1e2f59` | Bordas                           |
| `--orange` | `#f58220` | Ação primária / marca            |
| `--lime`   | `#a6e22e` | Destaque / sucesso               |
| `--cyan`   | `#38bdf8` | Dados / links                    |
| `--magenta`| `#e14fa0` | Acento do anel da logo           |
| `--yellow` | `#facc15` | Acento do anel                   |
| `--purple` | `#a855f7` | Acento do anel                   |

Tipografia: **Plus Jakarta Sans** (títulos), **Inter** (corpo) e **JetBrains
Mono** (rótulos e dados).

Componentes principais:

- `.mt-header`, `.mt-footer`, `.mt-btn`, `.mt-pill`, `.mt-card`
- `.mt-flow`, `.mt-step`, `.mt-flow__rail`, `.mt-flow__dot` — fluxos animados
- `.mt-journey`, `.mt-prism` — jornada dos cinco prismas
- `.mt-discipline`, `.mt-proto-card`, `.mt-case-card`
- `.mt-kpis`, `.mt-table`, `.mt-heatmap`, `.mt-callout`
- `.mt-media` — moldura 16:9 com linha de varredura

### Movimento

As animações de fluxo usam trilhos com gradiente em movimento e pontos
viajantes. Todas são desativadas automaticamente por
`@media (prefers-reduced-motion: reduce)`.

---

## 6. Logo e imagens

- `assets/img/logo.svg` é o **master** (oval com anel gradiente, caranguejo e
  wordmark).
- `assets/img/logo-mark-192.png` e `logo-mark.png` são os derivados recortados
  (sem a margem transparente do master), usados em 1x e 2x no cabeçalho e no
  rodapé.
- `favicon.png` e `apple-touch-icon.png` foram gerados a partir do master.

Para trocar a logo, substitua `logo.svg` e regenere os PNGs com recorte justo
(o oval ocupando o quadro), mantendo os nomes. Nenhum HTML precisa ser
alterado.

---

## 7. Publicação

`_publish/public/` é a cópia publicada da raiz do site e deve espelhar a
estrutura acima. Ao alterar páginas ou assets, sincronize esse diretório antes
de publicar.

Exemplo de sincronização manual:

```bash
rm -rf _publish/public
mkdir -p _publish/public
cp -r index.html home proposta prototipos sobre assets _publish/public/
```

O `_publish/deploy.json` aponta o worker para `./public`, e o worker apenas
entrega os assets estáticos.

### Formulário de contato

O formulário não depende de backend: faz `POST` para o FormSubmit
(`https://formsubmit.co/ajax/<e-mail>`) e o FormSubmit encaminha os campos por
e-mail. No **primeiro envio**, o FormSubmit manda uma mensagem de ativação para
o e-mail configurado; é preciso clicar em **Activate Form** uma única vez.
Enquanto a ativação não acontece, o formulário mostra um aviso e oferece os
canais diretos.

O WhatsApp não é enviado automaticamente: o botão abre uma conversa com o
número configurado e a mensagem já preenchida; o visitante confirma o envio.
Isso evita depender da API paga do WhatsApp.

### Domínio personalizado

- Produção: `https://manguetech-wn71oc.freebuff.site`
- Domínio: `www.manguetech.com.br`
- DNS atual: Vercel (`ns1.vercel-dns.com` / `ns2.vercel-dns.com`)

Registros necessários no DNS:

```text
CNAME  www             d0173a66e6198543e92c6fb66dcafac339d2fd27661cba0f.customers.freebuff.site
TXT    _freebuff.www   freebuff-verify=d0173a66e6198543e92c6fb66dcafac339d2fd27661cba0f
```

O Freebuff não aceita domínio raiz. O apex `manguetech.com.br` deve
redirecionar em 301 para `https://www.manguetech.com.br` — no Vercel, isso é
feito em **Project → Settings → Domains → Redirect to**. Depois que o DNS
propagar, o domínio precisa ser verificado e definido como primário no ambiente
de produção.

---

## 8. Acessibilidade e privacidade

- Link "Ir para o conteúdo" em todas as páginas.
- Navegação por teclado, `aria-expanded` nos menus e foco visível.
- Contraste alto no modo escuro e no modo claro.
- `prefers-reduced-motion` respeitado.
- O formulário coleta apenas nome, e-mail, WhatsApp e objetivo, e envia esses
  dados ao FormSubmit para encaminhamento por e-mail.
- Nenhum nome civil de estudante é exibido; os identificadores são
  anonimizados.
- Nenhuma menção a "LTDA" no site.
- No protótipo, o termo adotado é **Guia Audiovisual de Leitura dos
  Resultados**.

---

## 9. Checklist de publicação

- [ ] Rodar `python3 -m http.server` e navegar por todas as páginas.
- [ ] Conferir se todos os links internos abrem (menu, rodapé, protótipos).
- [ ] Testar a jornada dos cinco prismas na home.
- [ ] Testar o protótipo: vitrine → painel → caderno → mapa de calor →
      taxonomia → estudantes.
- [ ] Verificar o formulário de contato nos três perfis (rede, parceiro,
      investidor).
- [ ] Enviar uma mensagem de teste e confirmar a ativação do FormSubmit no
      e-mail configurado.
- [ ] Conferir os atalhos diretos de e-mail e WhatsApp no rodapé e no modal.
- [ ] Atualizar os números se os dados do protótipo mudarem.
- [ ] Sincronizar `_publish/public/` antes de publicar.
- [ ] Confirmar que a logo e o favicon carregam.
# home-page
