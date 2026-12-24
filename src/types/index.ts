export type CategoryId = 'ficcao' | 'literatura-brasileira' | 'tecnologia' | 'ciencia' | 'desenvolvimento';

export interface Category {
  id: CategoryId;
  label: string;
  description: string;
}

export type CoverMotif = 'orbit' | 'lines' | 'grid' | 'sun' | 'waves' | 'arch' | 'stairs' | 'eye' | 'dune' | 'rose';

export type BookCover =
  | { type: 'image'; src: string }
  | { type: 'art'; background: string; foreground: string; accent: string; motif: CoverMotif };

export interface Book {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  category: CategoryId;
  cover: BookCover;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  pages: number;
  year: number;
  publisher: string;
  stock: number;
  tags: string[];
  description: string;
  synopsis: string;
  featured?: boolean;
  bestseller?: boolean;
  isNew?: boolean;
}

export interface CartItem {
  book: Book;
  quantity: number;
}

export type SortOption = 'relevance' | 'bestsellers' | 'price-asc' | 'price-desc' | 'title' | 'newest';

export type ViewMode = 'grid' | 'list';
