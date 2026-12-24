<p align="center">
  <img src="public/logo.png" alt="Logo da Livraria Entrelinhas" width="140" />
</p>

<h1 align="center">Livraria Entrelinhas</h1>

<p align="center">
  Uma livraria virtual elegante para quem ama descobrir novos mundos através dos livros.
  <br />
  <a href="https://livraria-entrelinhas.vercel.app/"><strong>Acessar o site »</strong></a>
</p>

<p align="center">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white" />
  <img alt="Testes com Vitest" src="https://img.shields.io/badge/testes-Vitest-6e9f18?logo=vitest&logoColor=white" />
</p>

---

## Sobre o projeto

A **Entrelinhas** é uma livraria virtual com uma curadoria cuidadosa de obras para todos os gostos.
O projeto simula a experiência completa de uma loja: vitrine, catálogo com filtros, página de cada livro,
favoritos, sacola com cupons e um checkout em etapas. Tudo isso é feito no front-end, sem back-end: os dados
ficam no código e o estado do usuário é salvo no navegador.

## Screenshots

### Página inicial

![Página inicial da Livraria Entrelinhas](docs/screenshots/home.webp)

A primeira dobra apresenta a livraria com uma composição de capas em 3D que acompanha o movimento do mouse
(efeito de paralaxe) e um selo giratório desenhado em SVG. O cartão "Destaque da semana" leva direto ao livro.
No topo, uma faixa de anúncios rola continuamente com cupons e condições de frete.

### Vitrine: mais vendidos e categorias

![Carrossel de livros mais vendidos](docs/screenshots/mais-vendidos.webp)

O carrossel usa *scroll snap* nativo do CSS. Ele tem setas e uma barra de progresso que acompanha a rolagem, e
no celular dá para arrastar com o dedo. Cada card mostra selos de desconto, novidade ou mais vendido, um botão
de favoritar e um botão de compra rápida.

![Grade de categorias em formato bento](docs/screenshots/categorias.webp)

As categorias aparecem num layout em mosaico (*bento grid*). Cada bloco mostra quantos títulos tem e algumas
capas da categoria, e leva ao catálogo já filtrado.

### Tema escuro

![Página inicial no tema escuro](docs/screenshots/tema-escuro.webp)

O site tem tema claro e escuro, com todas as cores definidas em *design tokens*. A troca usa a
**View Transitions API**: o novo tema se espalha num círculo a partir do botão clicado. A escolha fica salva e,
na primeira visita, o site segue a preferência do sistema operacional, sem piscar a tela ao carregar.

### Busca rápida (Ctrl/⌘ + K)

![Paleta de busca rápida com resultados destacados](docs/screenshots/busca-rapida.webp)

Uma paleta de comandos inspirada em editores de código abre com **Ctrl + K**, **⌘ + K** ou **/** em qualquer
página. A busca ignora acentos e maiúsculas e destaca o termo nos resultados. Dá para navegar só pelo teclado
(setas, Enter e Esc), e a paleta guarda as buscas recentes e oferece atalhos como trocar o tema.

### Catálogo com filtros na URL

![Catálogo filtrado por Tecnologia e Ciência, ordenado por preço](docs/screenshots/catalogo.webp)

O catálogo combina busca, várias categorias, faixa de preço (controle deslizante com duas alças), nota mínima,
promoções e ordenação. **Todos os filtros ficam salvos na URL**, então dá para compartilhar o link de uma busca
ou usar o botão Voltar do navegador. Os cards se reorganizam com animação de layout, e há visualização em grade
ou em lista.

### Página do livro

![Página de detalhes do livro O Iluminado](docs/screenshots/livro.webp)

Cada livro tem sua própria rota (`/livro/:id`). A capa inclina em 3D com reflexo de luz ao passar o mouse.
A página mostra o preço no Pix e o parcelamento, avisa quando o estoque está baixo, tem seletor de quantidade e
botão de compartilhar (usa a Web Share API e, se ela não existir, copia o link). O **cálculo de frete** consulta o
CEP na API pública do ViaCEP.

![Aba de avaliações com distribuição de notas](docs/screenshots/avaliacoes.webp)

As abas (Sinopse, Ficha técnica e Avaliações) seguem o padrão de acessibilidade WAI-ARIA, com navegação pelas
setas do teclado e um indicador animado. As avaliações mostram a nota média e a distribuição por estrelas. Abaixo
ficam livros da mesma categoria e os últimos que você visitou.

### Sacola com cupom de desconto

![Sacola lateral com cupom aplicado e frete grátis](docs/screenshots/sacola.webp)

A sacola abre numa gaveta lateral, com barra de progresso até o frete grátis e controle de quantidade. Ao remover
um item, aparece uma notificação com o botão **Desfazer**. Também há sugestões para completar o pedido e um campo de
cupom. Para testar, use `LEITURA10`, `PRIMEIRACOMPRA` ou `FRETEGRATIS`.

### Checkout em 4 etapas

![Etapa de pagamento com cartão de crédito animado](docs/screenshots/checkout.webp)

O checkout passa por Identificação, Entrega, Pagamento e Revisão, com validação em cada etapa e um indicador de
progresso. Os campos têm máscara (celular, CEP, cartão e validade), e o **endereço é preenchido sozinho pelo CEP**.
O resumo do pedido fica fixo ao lado e já aplica cupom, frete e o desconto do Pix.

<p align="center">
  <img src="docs/screenshots/checkout-cvv.webp" alt="Cartão virado mostrando o verso ao digitar o CVV" width="720" />
</p>

O cartão de crédito é desenhado em CSS e **vira em 3D** quando o campo CVV recebe o foco. A bandeira é detectada pelo
número e muda as cores do cartão, e o número é validado pelo **algoritmo de Luhn**. É só uma demonstração: nenhum
pagamento é processado. Para testar, use o número `4111 1111 1111 1111`.

### Pedido confirmado

![Tela de pedido confirmado com QR Code do Pix](docs/screenshots/pedido-confirmado.webp)

Ao confirmar, a tela mostra o número do pedido, uma animação de confete desenhada em `<canvas>` e, no pagamento por
Pix, um QR Code ilustrativo gerado a partir do número do pedido.

### Favoritos e página não encontrada

| Favoritos | Página 404 |
| :---: | :---: |
| ![Página de favoritos com livros salvos](docs/screenshots/favoritos.webp) | ![Página 404 com sugestões de livros](docs/screenshots/nao-encontrada.webp) |

Os favoritos ficam salvos no navegador e podem ir todos para a sacola de uma vez. A página 404 tem um texto temático
e sugere livros para o visitante não sair de mãos vazias.

### Versão mobile

![Telas da versão mobile](docs/screenshots/mobile.webp)

No celular, a navegação vai para uma **barra de abas inferior**, como em aplicativos. Ela some ao rolar para baixo e
volta ao rolar para cima. Na ordem das telas acima:

1. Página inicial.
2. Filtros do catálogo numa gaveta que sobe da parte de baixo da tela (*bottom sheet*).
3. Página do livro com uma barra de compra fixa, que aparece quando o botão principal sai da tela.
4. Sacola em tela cheia.
5. Checkout com o resumo do pedido recolhível.

## Funcionalidades

- **Roteamento** com React Router: as páginas secundárias são carregadas sob demanda (*code splitting*) e exibem um esqueleto (*skeleton*) enquanto carregam
- **Busca global** em paleta de comandos com atalhos de teclado, busca sem acentos e destaque dos termos
- **Catálogo** com filtros combinados salvos na URL, controle deslizante de preço e animações de layout
- **Página do livro** com capa em 3D, abas acessíveis, avaliações, cálculo de frete pelo ViaCEP e compartilhamento
- **Sacola** com cupons, frete grátis progressivo, desfazer remoção e sugestões
- **Checkout** em etapas com máscaras, preenchimento pelo CEP, validação de cartão (Luhn), detecção de bandeira e cartão animado
- **Favoritos** e **vistos recentemente**, salvos no navegador
- **Tema claro e escuro** com transição circular (View Transitions API)
- **Capas geradas por código**: livros sem foto ganham uma capa em SVG cuja tipografia se ajusta ao tamanho do card (*container queries*)
- **Microinterações**: barra de progresso de leitura, notificações com ações, animação ao favoritar e contador da sacola
- **Responsivo de verdade**: barra de abas, *bottom sheets* e barra de compra fixa no celular
- **Acessibilidade**: HTML semântico, navegação completa por teclado, foco visível, atributos ARIA, link "pular para o conteúdo" e respeito ao `prefers-reduced-motion`
- **SEO básico**: cada página tem seu próprio título, e a página de cada livro tem também uma descrição própria, usando os metadados nativos do React 19

## Tecnologias

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) em modo estrito
- [Vite](https://vite.dev/): servidor de desenvolvimento e build
- [React Router](https://reactrouter.com/): rotas, carregamento sob demanda e filtros na URL
- [Motion](https://motion.dev/): animações de layout e transições
- [Lucide](https://lucide.dev/): ícones
- CSS Modules com *design tokens* (variáveis CSS), `color-mix()`, `:has()` e *container queries*
- [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/): testes automatizados
- ESLint e GitHub Actions: padronização do código e integração contínua

## Como executar

Pré-requisito: [Node.js](https://nodejs.org/) 20 ou superior.

```bash
# Instalar as dependências
npm install

# Rodar em modo de desenvolvimento (http://localhost:5173)
npm run dev

# Gerar a versão de produção em dist/
npm run build

# Visualizar a versão de produção localmente
npm run preview
```

| Script | O que faz |
| --- | --- |
| `npm run lint` | Análise estática com ESLint |
| `npm run typecheck` | Verificação de tipos com TypeScript |
| `npm test` | Roda os testes uma vez |
| `npm run test:watch` | Roda os testes e repete a cada alteração |

A cada push ou pull request na `main`, o GitHub Actions roda lint, verificação de tipos, testes e build
([`.github/workflows/ci.yml`](.github/workflows/ci.yml)). O arquivo [`vercel.json`](vercel.json) configura o
deploy na Vercel e faz as rotas funcionarem ao recarregar a página.

## Estrutura de pastas

O código é organizado **por funcionalidade**: cada pasta em `features/` reúne os componentes, o estado e a lógica de
uma parte da loja.

```
├── .github/workflows/       # Integração contínua (lint, tipos, testes e build)
├── docs/screenshots/        # Capturas de tela usadas neste README
├── public/                  # Arquivos estáticos (favicon, ícones, imagem de compartilhamento)
├── src/
│   ├── app/                 # Rotas, layout principal e provedores de contexto
│   ├── assets/books/        # Fotos das capas (WebP otimizado)
│   ├── components/
│   │   ├── layout/          # Cabeçalho, rodapé, barra de abas, faixa de anúncios...
│   │   └── ui/              # Componentes reutilizáveis (Dialog, Tabs, Field, RangeSlider...)
│   ├── data/                # Catálogo de livros, avaliações e conteúdo do site
│   ├── features/
│   │   ├── books/           # Card, capa, carrossel e capas geradas em SVG
│   │   ├── cart/            # Sacola, cupons e cálculo de totais
│   │   ├── catalog/         # Filtros, ordenação e sincronização com a URL
│   │   ├── checkout/        # Validação, cartão animado e confete
│   │   ├── favorites/       # Favoritos
│   │   ├── recently-viewed/ # Livros vistos recentemente
│   │   ├── search/          # Paleta de busca rápida
│   │   ├── shipping/        # Consulta de CEP e cálculo de frete
│   │   ├── theme/           # Tema claro e escuro
│   │   └── toast/           # Notificações
│   ├── hooks/               # Hooks genéricos (scroll, visibilidade, contadores...)
│   ├── pages/               # Uma pasta por página (home, catálogo, livro, checkout...)
│   ├── styles/              # Estilos globais e design tokens
│   ├── test/                # Configuração dos testes
│   ├── types/               # Tipos TypeScript
│   ├── utils/               # Formatação, máscaras e validações
│   └── main.tsx
├── index.html
├── vercel.json
└── vite.config.ts
```

Os testes ficam ao lado do código que testam (por exemplo, `pricing.test.ts` junto de `pricing.ts`).

### Adicionando um novo livro

Adicione um novo objeto ao array `books` em [`src/data/books.ts`](src/data/books.ts). A capa pode ser:

- **Uma foto**: salve a imagem em `src/assets/books/` (de preferência `.webp`, proporção 2:3), importe-a e use
  `cover: { type: 'image', src: minhaCapa }`.
- **Gerada por código**: informe as cores e um motivo decorativo, como
  `cover: { type: 'art', background: '#d88f4a', foreground: '#2a160b', accent: '#fff1d6', motif: 'dune' }`.

O livro aparece automaticamente no catálogo, na busca, na categoria e nas recomendações.

## Equipe

**Desenvolvimento**

- [Daniel Tomazi de Oliveira](https://github.com/DanielTomazi)

**Documentação**

- [Cynthia Rodrigues Di Poli Ribamar](https://github.com/cynthiaribamar)
- [Fernando Gonçalves Andrade Bilha](https://github.com/liinqy)
- [Paulo Henrique Silva Guimarães](https://github.com/PaulofrontHenrique)
- [Vitor Macedo Carvalho dos Santos](https://github.com/VitorMaced0)
- [Guilherme Roberto da Silva](https://grsilva07.github.com/)
