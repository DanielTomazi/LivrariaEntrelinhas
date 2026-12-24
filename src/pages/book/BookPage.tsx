import { useEffect, useRef, useState } from 'react';
import { BookOpen, Check, Package, RotateCcw, Share2, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Price } from '@/components/ui/Price';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { Rating } from '@/components/ui/Rating';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Tabs } from '@/components/ui/Tabs';
import { books, categoryLabel, discountPercent, getBook } from '@/data/books';
import { useAddToCart } from '@/features/books/useAddToCart';
import { BookCarousel } from '@/features/books/components/BookCarousel';
import { PIX_DISCOUNT } from '@/features/cart/pricing';
import { FavoriteButton } from '@/features/favorites/FavoriteButton';
import { useRecentlyViewed } from '@/features/recently-viewed/useRecentlyViewed';
import { ShippingEstimator } from '@/features/shipping/ShippingEstimator';
import { useToast } from '@/features/toast/ToastContext';
import NotFoundPage from '@/pages/not-found/NotFoundPage';
import type { Book } from '@/types';
import { formatNumber, formatPrice } from '@/utils/format';
import { CoverStage } from './CoverStage';
import { Reviews } from './Reviews';
import styles from './BookPage.module.css';

export default function BookPage() {
  const { id = '' } = useParams();
  const book = getBook(id);
  if (!book) return <NotFoundPage />;
  // A chave reinicia o estado (quantidade, aba) ao navegar entre livros
  return <BookDetails key={book.id} book={book} />;
}

function BookDetails({ book }: { book: Book }) {
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState('sinopse');
  const [showStickyBar, setShowStickyBar] = useState(false);
  const buyRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLElement>(null);
  const addToCart = useAddToCart();
  const { notify } = useToast();
  const { ids: recentIds, track } = useRecentlyViewed();

  useEffect(() => track(book.id), [book.id, track]);

  // Mostra a barra de compra fixa (celular) quando o botão principal sai da tela
  useEffect(() => {
    const element = buyRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setShowStickyBar(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const discount = discountPercent(book);
  const related = books.filter((item) => item.id !== book.id && item.category === book.category);
  const others = books.filter((item) => item.id !== book.id && item.category !== book.category && item.bestseller);
  const recent = recentIds.filter((item) => item !== book.id).map(getBook).filter((item): item is Book => Boolean(item));

  const share = async () => {
    const data = { title: book.title, text: `${book.title}, de ${book.author}, na Livraria Entrelinhas`, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(data.url);
        notify('Link copiado para a área de transferência.', 'info');
      }
    } catch {
      /* compartilhamento cancelado pelo usuário */
    }
  };

  const openReviews = () => {
    setTab('avaliacoes');
    tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className={styles.page}>
      <title>{`${book.title}, de ${book.author} | Livraria Entrelinhas`}</title>
      <meta name="description" content={book.description} />

      <div className="container">
        <div className={styles.crumbs}>
          <Breadcrumbs
            items={[
              { label: 'Início', to: '/' },
              { label: 'Catálogo', to: '/catalogo' },
              { label: categoryLabel(book.category), to: `/catalogo?categoria=${book.category}` },
              { label: book.title },
            ]}
          />
        </div>

        <div className={styles.layout}>
          <div className={styles.gallery}>
            <CoverStage book={book} />
          </div>

          <div className={styles.info}>
            <Link to={`/catalogo?categoria=${book.category}`} className="eyebrow">
              {categoryLabel(book.category)}
            </Link>
            <h1 className={styles.title}>{book.title}</h1>
            {book.subtitle && <p className={styles.subtitle}>{book.subtitle}</p>}
            <p className={styles.author}>
              por <Link to={`/catalogo?q=${encodeURIComponent(book.author)}`}>{book.author}</Link>
            </p>

            <button type="button" className={styles.ratingButton} onClick={openReviews}>
              <Rating value={book.rating} />
              <span>{formatNumber(book.reviewsCount)} avaliações</span>
            </button>

            <div className={styles.priceBox}>
              <div className={styles.priceRow}>
                <Price value={book.price} original={book.originalPrice} size="lg" />
                {discount > 0 && <span className={styles.discount}>-{discount}%</span>}
              </div>
              <p className={styles.pix}>
                <strong>{formatPrice(book.price * (1 - PIX_DISCOUNT))}</strong> no Pix (5% de desconto) ou 3x de{' '}
                {formatPrice(book.price / 3)} sem juros
              </p>
            </div>

            <p className={`${styles.stock} ${book.stock <= 5 ? styles.low : ''}`}>
              {book.stock <= 5 ? (
                <>
                  <Package size={16} /> Restam apenas {book.stock} unidades
                </>
              ) : (
                <>
                  <Check size={16} /> Em estoque, pronto para envio
                </>
              )}
            </p>

            <div ref={buyRef} className={styles.buy}>
              <QuantityStepper value={quantity} max={book.stock} onChange={setQuantity} label="Quantidade" />
              <button type="button" className={`btn btn--accent ${styles.addButton}`} onClick={() => addToCart(book, quantity)}>
                <ShoppingBag size={18} /> Adicionar à sacola
              </button>
            </div>
            <div className={styles.secondary}>
              <FavoriteButton book={book} variant="outline" />
              <button type="button" className={styles.share} onClick={share}>
                <Share2 size={17} /> Compartilhar
              </button>
            </div>

            <ShippingEstimator subtotal={book.price * quantity} />

            <ul className={styles.perks}>
              <li>
                <Truck size={18} /> Frete grátis acima de R$ 150
              </li>
              <li>
                <RotateCcw size={18} /> Troca fácil em até 30 dias
              </li>
              <li>
                <ShieldCheck size={18} /> Pagamento 100% seguro
              </li>
            </ul>
          </div>
        </div>

        <section ref={tabsRef} className={styles.tabs} aria-label="Informações do livro">
          <Tabs
            active={tab}
            onChange={setTab}
            tabs={[
              {
                id: 'sinopse',
                label: 'Sinopse',
                content: (
                  <div className={styles.synopsis}>
                    <p className={styles.lead}>{book.description}</p>
                    <p>{book.synopsis}</p>
                    <ul className={styles.tags}>
                      {book.tags.map((tag) => (
                        <li key={tag}>
                          <Link to={`/catalogo?q=${encodeURIComponent(tag)}`}>#{tag}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ),
              },
              {
                id: 'ficha',
                label: 'Ficha técnica',
                content: (
                  <dl className={styles.specs}>
                    {[
                      ['Título', book.title],
                      ['Autor', book.author],
                      ['Editora', book.publisher],
                      ['Ano', String(book.year)],
                      ['Páginas', String(book.pages)],
                      ['Categoria', categoryLabel(book.category)],
                      ['Idioma', 'Português'],
                      ['Encadernação', 'Brochura'],
                    ].map(([term, value]) => (
                      <div key={term}>
                        <dt>{term}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                ),
              },
              {
                id: 'avaliacoes',
                label: (
                  <>
                    Avaliações <span className={styles.tabCount}>{formatNumber(book.reviewsCount)}</span>
                  </>
                ),
                content: <Reviews book={book} />,
              },
            ]}
          />
        </section>

        <section className={styles.related}>
          <SectionHeader
            eyebrow={related.length > 0 ? 'Da mesma categoria' : 'Você também pode gostar'}
            title={
              <>
                Leituras <em>parecidas</em>
              </>
            }
            link={{ to: `/catalogo?categoria=${book.category}`, label: 'Ver categoria' }}
          />
          <BookCarousel books={[...related, ...others].slice(0, 8)} label="Livros relacionados" />
        </section>

        {recent.length > 0 && (
          <section className={styles.related}>
            <SectionHeader eyebrow="Seu histórico" title={<>Vistos <em>recentemente</em></>} />
            <BookCarousel books={recent} label="Livros vistos recentemente" />
          </section>
        )}
      </div>

      <div className={`${styles.stickyBar} ${showStickyBar ? styles.stickyVisible : ''}`} aria-hidden={!showStickyBar}>
        <div className={styles.stickyInfo}>
          <BookOpen size={18} />
          <div>
            <p className={styles.stickyTitle}>{book.title}</p>
            <p className={styles.stickyPrice}>{formatPrice(book.price)}</p>
          </div>
        </div>
        <button type="button" className="btn btn--accent" onClick={() => addToCart(book, quantity)} tabIndex={showStickyBar ? 0 : -1}>
          <ShoppingBag size={17} /> Adicionar
        </button>
      </div>
    </div>
  );
}
