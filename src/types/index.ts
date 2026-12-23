export type CategoryId = 'tecnologia' | 'ficcao' | 'desenvolvimento' | 'ciencia';

export interface Category {
  id: CategoryId;
  label: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: CategoryId;
  cover: string;
  price: number;
  rating: number;
  pages: number;
  year: number;
  publisher: string;
  description: string;
  synopsis: string;
  featured?: boolean;
}

export interface CartItem {
  book: Book;
  quantity: number;
}

export type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'title';
