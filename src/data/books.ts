import type { Book, Category } from '@/types';
import codigoLimpo from '@/assets/books/codigo-limpo.webp';
import entendendoAlgoritmos from '@/assets/books/entendendo-algoritmos.webp';
import estruturasDeDadosJava from '@/assets/books/estruturas-de-dados-java.webp';
import oIluminado from '@/assets/books/o-iluminado.webp';
import breveHistoria from '@/assets/books/uma-breve-historia-do-tempo.webp';
import psicologia from '@/assets/books/psicologia.webp';

export const categories: Category[] = [
  { id: 'tecnologia', label: 'Tecnologia' },
  { id: 'ficcao', label: 'Ficção' },
  { id: 'desenvolvimento', label: 'Desenvolvimento' },
  { id: 'ciencia', label: 'Ciência' },
];

export const categoryLabel = (id: Book['category']) =>
  categories.find((category) => category.id === id)?.label ?? id;

export const books: Book[] = [
  {
    id: 'codigo-limpo',
    title: 'Código Limpo',
    author: 'Robert C. Martin',
    category: 'tecnologia',
    cover: codigoLimpo,
    price: 89.9,
    rating: 4.8,
    pages: 425,
    year: 2009,
    publisher: 'Alta Books',
    featured: true,
    description:
      'Um manual de boas práticas para escrever código limpo e sustentável que todo desenvolvedor deveria conhecer.',
    synopsis:
      'Mesmo um código ruim pode funcionar, mas, se não for limpo, pode colocar uma organização de joelhos. Robert C. Martin apresenta princípios, padrões e práticas para escrever código legível, com estudos de caso que transformam código problemático em código robusto e fácil de manter.',
  },
  {
    id: 'entendendo-algoritmos',
    title: 'Entendendo Algoritmos',
    author: 'Aditya Y. Bhargava',
    category: 'tecnologia',
    cover: entendendoAlgoritmos,
    price: 79.9,
    rating: 4.7,
    pages: 264,
    year: 2017,
    publisher: 'Novatec',
    description:
      'Um guia ilustrado e divertido para programadores e curiosos aprenderem os algoritmos mais usados no dia a dia.',
    synopsis:
      'Com mais de 400 ilustrações, Bhargava explica de forma visual e acessível algoritmos de busca, ordenação, grafos, programação dinâmica e muito mais. Ideal para quem quer entender o “porquê” por trás do código, sem fórmulas intimidadoras.',
  },
  {
    id: 'estruturas-de-dados-java',
    title: 'Estruturas de Dados e Algoritmos em Java',
    author: 'Michael T. Goodrich e Roberto Tamassia',
    category: 'tecnologia',
    cover: estruturasDeDadosJava,
    price: 189.9,
    rating: 4.6,
    pages: 736,
    year: 2013,
    publisher: 'Bookman',
    description:
      'Referência completa sobre estruturas de dados e algoritmos, com implementações práticas em Java.',
    synopsis:
      'Adotado em cursos de computação no mundo todo, o livro apresenta listas, pilhas, filas, árvores, tabelas de hash, grafos e algoritmos de ordenação com rigor e clareza, sempre acompanhados de implementações em Java e análise de desempenho.',
  },
  {
    id: 'o-iluminado',
    title: 'O Iluminado',
    author: 'Stephen King',
    category: 'ficcao',
    cover: oIluminado,
    price: 64.9,
    rating: 4.9,
    pages: 464,
    year: 2012,
    publisher: 'Suma',
    featured: true,
    description:
      'Um thriller psicológico intenso sobre isolamento, loucura e os horrores que habitam o Hotel Overlook.',
    synopsis:
      'Jack Torrance aceita o emprego de zelador de inverno no isolado Hotel Overlook, levando consigo a esposa e o filho Danny, um garoto com um dom especial. À medida que a neve os isola do mundo, o hotel revela sua face mais sombria.',
  },
  {
    id: 'uma-breve-historia-do-tempo',
    title: 'Uma Breve História do Tempo',
    author: 'Stephen Hawking',
    category: 'ciencia',
    cover: breveHistoria,
    price: 49.9,
    rating: 4.8,
    pages: 256,
    year: 2015,
    publisher: 'Intrínseca',
    featured: true,
    description:
      'Exploração fascinante do universo, suas leis fundamentais e os mistérios do cosmos explicados de forma acessível.',
    synopsis:
      'Do Big Bang aos buracos negros, Stephen Hawking conduz o leitor pelas grandes questões da cosmologia: de onde veio o universo, para onde ele vai e se o tempo pode correr ao contrário, tudo sem uma única equação complicada.',
  },
  {
    id: 'psicologia',
    title: 'Tudo o que Você Precisa Saber Sobre Psicologia',
    author: 'Paul Kleinman',
    category: 'desenvolvimento',
    cover: psicologia,
    price: 44.9,
    rating: 4.5,
    pages: 256,
    year: 2015,
    publisher: 'Gente',
    description:
      'Um livro prático sobre o estudo da mente humana, de Freud e Skinner a Maslow e Vygotsky.',
    synopsis:
      'De forma leve e direta, Kleinman apresenta as principais teorias, experimentos e pensadores da psicologia, explicando por que agimos como agimos, como a memória funciona e o que a ciência diz sobre emoções, personalidade e comportamento.',
  },
];
