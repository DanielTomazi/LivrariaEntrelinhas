<p align="center">
  <img src="public/logo.png" alt="Logo da Livraria Entrelinhas" width="140" />
</p>

<h1 align="center">Livraria Entrelinhas</h1>

<p align="center">
  Uma livraria virtual elegante para quem ama descobrir novos mundos através dos livros.
  <br />
  <a href="https://livraria-entrelinhas.vercel.app/"><strong>Acessar o site »</strong></a>
</p>

---

## Sobre o projeto

A **Entrelinhas** é uma livraria virtual com uma curadoria cuidadosa de obras para todos os gostos.
O site foi desenvolvido para oferecer uma experiência agradável, elegante e intuitiva, conectando leitores
a histórias que inspiram e transformam.

## Screenshots

### Página inicial

![Página inicial da Livraria Entrelinhas](docs/screenshots/home.webp)

### Catálogo

Filtros por categoria com contagem de títulos, busca por título ou autor e ordenação.

| Todos os livros | Filtro por categoria |
| :---: | :---: |
| ![Catálogo com todos os livros](docs/screenshots/catalogo.webp) | ![Catálogo filtrado por Tecnologia](docs/screenshots/filtro-tecnologia.webp) |

### Detalhes do livro e sacola de compras

| Detalhes do livro | Sacola de compras |
| :---: | :---: |
| ![Modal com detalhes do livro](docs/screenshots/detalhes-livro.webp) | ![Sacola de compras com itens e frete grátis](docs/screenshots/sacola.webp) |

### Nossa história

![Seção Sobre com pilares e números da livraria](docs/screenshots/sobre.webp)

### Contato

| Seção de contato | Validação em tempo real |
| :---: | :---: |
| ![Seção de contato com formulário](docs/screenshots/contato.webp) | <img src="docs/screenshots/validacao-formulario.webp" alt="Formulário exibindo erro de validação" width="420" /> |

### Rodapé e newsletter

![Rodapé com newsletter e links](docs/screenshots/rodape.webp)

### Versão mobile

Página inicial, menu de navegação, catálogo e sacola em uma tela de 390px.

![Telas da versão mobile](docs/screenshots/mobile.webp)

## Funcionalidades

- **Catálogo interativo** com filtros por categoria, busca por título/autor e ordenação por preço, nome ou relevância
- **Detalhes do livro** em modal acessível, com sinopse, ficha técnica e opção de parcelamento
- **Sacola de compras** com controle de quantidade, barra de progresso para frete grátis e persistência no navegador (`localStorage`)
- **Formulário de contato** com validação em tempo real e contador de caracteres
- **Newsletter** no rodapé e notificações (toasts) para feedback das ações
- **Navegação inteligente**: cabeçalho fixo com destaque automático da seção visível e menu mobile
- **Animações suaves** de entrada que respeitam a preferência `prefers-reduced-motion`
- **Layout responsivo** para celulares, tablets e desktops
- **Acessibilidade**: HTML semântico, navegação por teclado, link "pular para o conteúdo" e atributos ARIA

## Tecnologias

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/): build e servidor de desenvolvimento
- CSS Modules com design tokens (variáveis CSS)
- [Lucide](https://lucide.dev/): ícones
- ESLint: padronização do código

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

Outros scripts úteis: `npm run lint` (análise estática) e `npm run typecheck` (verificação de tipos).

## Estrutura de pastas

```
├── docs/screenshots/        # Capturas de tela usadas neste README
├── public/                  # Arquivos estáticos (favicon, ícones, imagem de compartilhamento)
├── src/
│   ├── assets/books/        # Capas dos livros (WebP otimizado)
│   ├── components/
│   │   ├── catalog/         # Card do livro, detalhes e sacola
│   │   ├── layout/          # Cabeçalho e rodapé
│   │   └── ui/              # Componentes reutilizáveis (Dialog, Logo, Reveal...)
│   ├── context/             # Estado global: sacola e notificações
│   ├── data/                # Catálogo de livros e conteúdo do site
│   ├── hooks/               # Hooks customizados (scroll, animações, seção ativa...)
│   ├── sections/            # Seções da página (Hero, Catálogo, Sobre, Contato...)
│   ├── styles/              # Estilos globais e design tokens
│   ├── types/               # Tipos TypeScript
│   ├── utils/               # Funções utilitárias (formatação, normalização)
│   ├── App.tsx
│   └── main.tsx
├── index.html
└── vite.config.ts
```

### Adicionando um novo livro

1. Salve a capa em `src/assets/books/` (de preferência em `.webp`, proporção 2:3).
2. Importe a imagem e adicione um novo objeto ao array `books` em [`src/data/books.ts`](src/data/books.ts).

## Equipe

**Desenvolvimento**

- [Daniel Tomazi de Oliveira](https://github.com/DanielTomazi)

**Documentação**

- [Cynthia Rodrigues Di Poli Ribamar](https://github.com/cynthiaribamar)
- [Fernando Gonçalves Andrade Bilha](https://github.com/liinqy)
- [Paulo Henrique Silva Guimarães](https://github.com/PaulofrontHenrique)
- [Vitor Macedo Carvalho dos Santos](https://github.com/VitorMaced0)
- [Guilherme Roberto da Silva](https://grsilva07.github.com/)
