export const navLinks = [
  { id: 'inicio', label: 'Início' },
  { id: 'catalogo', label: 'Catálogo' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'contato', label: 'Contato' },
] as const;

export const contactInfo = {
  address: { street: 'Rua dos Livros, 123, Centro', city: 'São Paulo', state: 'SP', zip: '01234-567' },
  phone: { display: '(11) 1234-5678', href: 'tel:+551112345678' },
  email: 'contato@entrelinhas.com.br',
  hours: ['Segunda a sexta: 9h às 19h', 'Sábado: 9h às 17h'],
};

export const stats = [
  { value: 1000, suffix: '+', label: 'Títulos no acervo' },
  { value: 500, suffix: '+', label: 'Leitores atendidos' },
  { value: 50, suffix: '+', label: 'Categorias' },
  { value: 5, suffix: '', label: 'Anos de história' },
];

export const testimonials = [
  {
    quote:
      'Pedi uma indicação de ficção para sair da rotina e recebi uma lista pensada para mim. Virei cliente fiel.',
    name: 'Mariana Alves',
    role: 'Leitora desde 2021',
  },
  {
    quote:
      'Encontrei clássicos de tecnologia que eu procurava há meses. A entrega foi rápida e o livro chegou impecável.',
    name: 'Rafael Costa',
    role: 'Desenvolvedor de software',
  },
  {
    quote:
      'O atendimento é humano de verdade. Parece aquela livraria de bairro onde todo mundo sabe o seu nome.',
    name: 'Beatriz Lima',
    role: 'Professora',
  },
];

export const contactSubjects = [
  { value: 'recomendacao', label: 'Busco recomendação de livro' },
  { value: 'duvida', label: 'Dúvida sobre um pedido' },
  { value: 'sugestao', label: 'Sugestão para o catálogo' },
  { value: 'parceria', label: 'Parceria' },
  { value: 'outro', label: 'Outro assunto' },
];
