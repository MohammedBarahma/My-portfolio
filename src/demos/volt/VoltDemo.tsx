import { useMemo, useState } from 'react';
import {
  Check,
  MessageCircle,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { DemoTopBar } from '../../components/DemoTopBar';
import { SmartImage } from '../../components/SmartImage';
import { buildWhatsAppUrl, isWhatsAppConfigured } from '../../config/siteConfig';
import { useLanguage } from '../../context/LanguageContext';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { voltCopy } from './voltCopy';
import { VoltCategory, VoltProduct, voltProducts } from './voltData';

interface CartItem {
  product: VoltProduct;
  quantity: number;
}

export function VoltDemo() {
  const { language } = useLanguage();
  const volt = voltCopy[language];

  useDocumentMeta(`${volt.brand} — ${volt.tagline}`, volt.conceptNote);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | VoltCategory>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'priceAsc' | 'priceDesc'>('featured');
  const [activeProduct, setActiveProduct] = useState<VoltProduct | null>(null);
  const [activeProductImageIdx, setActiveProductImageIdx] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [showCheckoutNotice, setShowCheckoutNotice] = useState(false);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = voltProducts.filter((product) => {
      const catOk = selectedCategory === 'all' || product.category === selectedCategory;
      if (!catOk) return false;
      if (!query) return true;
      const localized = product[language];
      return (
        localized.name.toLowerCase().includes(query) ||
        localized.shortDesc.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query)
      );
    });

    if (sortBy === 'priceAsc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'priceDesc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [searchQuery, selectedCategory, sortBy, language]);

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  const addToCart = (product: VoltProduct) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const getProductWhatsappUrl = (product: VoltProduct) =>
    buildWhatsAppUrl(
      language === 'ar'
        ? `مرحبًا، أستفسر عن المنتج التجريبي ${product.ar.name} (${product.sku}).`
        : `Hello, I am inquiring about the sample product ${product.en.name} (${product.sku}).`
    );

  const categories: Array<{ id: 'all' | VoltCategory; label: string }> = [
    { id: 'all', label: volt.catalog.categoryAll },
    { id: 'kitchen', label: volt.catalog.categories.kitchen },
    { id: 'climate', label: volt.catalog.categories.climate },
    { id: 'audio', label: volt.catalog.categories.audio },
    { id: 'care', label: volt.catalog.categories.care },
  ];

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#141A1E]">
      <DemoTopBar activeDemo="volt" />

      {/* Storefront Header */}
      <header className="border-b border-[#E3E7EC] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <span className="text-xl font-bold tracking-[0.14em] text-[#141A1E]">
              {volt.brand}
            </span>
            <p className="text-[11px] text-[#647079]">{volt.tagline}</p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#volt-catalog"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('volt-catalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hidden text-xs font-semibold uppercase tracking-wider text-[#647079] transition hover:text-[#141A1E] sm:inline"
            >
              {volt.nav.catalog}
            </a>

            <button
              type="button"
              onClick={() => {
                setShowCheckoutNotice(false);
                setCartOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#141A1E] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2A5C4E]"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{volt.nav.cart}</span>
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-white/20 px-1.5 text-[11px]">
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-[#E3E7EC] bg-white p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-block rounded-full bg-[#EEF2F0] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#2A5C4E]">
              {volt.hero.eyebrow}
            </span>
            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#141A1E] sm:text-4xl">
              {volt.hero.title}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#647079]">
              {volt.hero.subtitle}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  document.getElementById('volt-catalog')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="rounded-full bg-[#141A1E] px-6 py-3 text-xs font-semibold text-white transition hover:bg-[#2A5C4E]"
              >
                {volt.hero.cta}
              </button>
              <span className="text-xs font-medium text-[#647079]">{volt.hero.badge}</span>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E3E7EC] bg-[#F5F6F8] lg:col-span-7">
            <div className="aspect-[16/10] w-full">
              <SmartImage
                src="/images/volt-hero.webp"
                alt={volt.hero.title}
                loading="eager"
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Controls & Grid */}
      <section id="volt-catalog" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="flex flex-col gap-4 rounded-2xl border border-[#E3E7EC] bg-white p-4 sm:p-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            {/* Search */}
            <div className="relative flex-1 md:max-w-sm">
              <Search
                className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#647079]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={volt.catalog.searchPlaceholder}
                aria-label={volt.catalog.searchPlaceholder}
                className="w-full rounded-xl border border-[#DCE1E7] bg-[#F7F8FA] py-2.5 pe-4 ps-10 text-sm text-[#141A1E] focus:border-[#141A1E] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2.5">
              <label
                htmlFor="volt-sort"
                className="text-xs font-semibold uppercase tracking-wider text-[#647079]"
              >
                {volt.catalog.sortLabel}
              </label>
              <select
                id="volt-sort"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'featured' | 'priceAsc' | 'priceDesc')
                }
                className="rounded-xl border border-[#DCE1E7] bg-[#F7F8FA] px-3.5 py-2 text-xs font-semibold text-[#141A1E]"
              >
                <option value="featured">{volt.catalog.sortOptions.featured}</option>
                <option value="priceAsc">{volt.catalog.sortOptions.priceAsc}</option>
                <option value="priceDesc">{volt.catalog.sortOptions.priceDesc}</option>
              </select>
            </div>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ECEFF3] pt-3.5">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    selectedCategory === cat.id
                      ? 'bg-[#141A1E] text-white'
                      : 'bg-[#F0F2F5] text-[#4C565F] hover:bg-[#E2E6EC]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-[#647079]">{volt.catalog.samplePriceNote}</p>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#E3E7EC] bg-white p-12 text-center">
            <p className="text-sm text-[#647079]">{volt.catalog.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-4 rounded-full bg-[#141A1E] px-5 py-2 text-xs font-semibold text-white"
            >
              {volt.catalog.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const info = product[language];
              const isAdded = recentlyAddedId === product.id;
              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E3E7EC] bg-white transition hover:border-[#2A5C4E]/60 hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveProduct(product);
                      setActiveProductImageIdx(0);
                    }}
                    className="aspect-square w-full overflow-hidden bg-[#F5F6F8] text-start"
                  >
                    <SmartImage
                      src={product.image}
                      alt={info.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#647079]">
                      <span>{volt.catalog.categories[product.category]}</span>
                      <span>{product.sku}</span>
                    </div>

                    <h2 className="mt-2 text-lg font-bold text-[#141A1E]">{info.name}</h2>
                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#647079]">
                      {info.shortDesc}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[#ECEFF3] pt-4">
                      <span className="text-lg font-bold text-[#141A1E]">
                        ${product.price}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveProduct(product);
                          setActiveProductImageIdx(0);
                        }}
                        className="text-xs font-semibold text-[#2A5C4E] underline-offset-4 hover:underline"
                      >
                        {volt.catalog.viewDetails}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className={`mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition ${
                        isAdded
                          ? 'bg-[#2A5C4E] text-white'
                          : 'bg-[#141A1E] text-white hover:bg-[#2A5C4E]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{volt.catalog.added}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{volt.catalog.addToCart}</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Product Details Modal */}
      {activeProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="volt-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141A1E]/55 p-4 backdrop-blur-sm"
          onClick={() => setActiveProduct(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2A5C4E]">
                  {volt.catalog.categories[activeProduct.category]} · {activeProduct.sku}
                </p>
                <h2 id="volt-modal-title" className="mt-1 text-2xl font-bold text-[#141A1E]">
                  {activeProduct[language].name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                aria-label={volt.catalog.closeModal}
                className="rounded-full border border-[#DCE1E7] p-2 text-[#141A1E] hover:bg-[#F5F6F8]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 grid gap-6 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <div className="overflow-hidden rounded-xl border border-[#ECEFF3] bg-[#F5F6F8]">
                  <div className="aspect-square">
                    <SmartImage
                      src={activeProduct.gallery[activeProductImageIdx] || activeProduct.image}
                      alt={activeProduct[language].name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                {activeProduct.gallery.length > 1 && (
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {activeProduct.gallery.map((imgUrl, idx) => (
                      <button
                        key={imgUrl + idx}
                        type="button"
                        onClick={() => setActiveProductImageIdx(idx)}
                        className={`aspect-square overflow-hidden rounded-lg border-2 transition ${
                          activeProductImageIdx === idx
                            ? 'border-[#141A1E]'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <SmartImage
                          src={imgUrl}
                          alt={`${activeProduct[language].name} ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="sm:col-span-7">
                <p className="text-2xl font-bold text-[#141A1E]">${activeProduct.price}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#647079]">
                  {activeProduct[language].shortDesc}
                </p>

                <h3 className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#647079]">
                  {volt.catalog.specsTitle}
                </h3>
                <dl className="mt-2.5 divide-y divide-[#ECEFF3] rounded-xl border border-[#ECEFF3] bg-[#F7F8FA] px-4">
                  {activeProduct[language].specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between gap-3 py-2.5 text-xs"
                    >
                      <dt className="text-[#647079]">{spec.label}</dt>
                      <dd className="font-semibold text-[#141A1E]">{spec.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(activeProduct);
                      setActiveProduct(null);
                      setCartOpen(true);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#141A1E] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#2A5C4E]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{volt.catalog.addToCart}</span>
                  </button>

                  {isWhatsAppConfigured() ? (
                    <a
                      href={getProductWhatsappUrl(activeProduct) || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#DCE1E7] bg-white px-4 py-2.5 text-xs font-semibold text-[#141A1E] hover:border-[#2A5C4E]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#2A5C4E]" aria-hidden="true" />
                      <span>{volt.catalog.inquireWhatsapp}</span>
                    </a>
                  ) : (
                    <span className="self-center text-[11px] text-[#647079]">
                      {volt.catalog.whatsappNotConfigured}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over Cart Drawer */}
      {cartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="volt-cart-title"
          className="fixed inset-0 z-50 flex justify-end bg-[#141A1E]/50 backdrop-blur-sm"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E3E7EC] px-6 py-4">
              <h2 id="volt-cart-title" className="text-base font-bold text-[#141A1E]">
                {volt.cart.title} ({totalItems})
              </h2>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label={volt.cart.close}
                className="rounded-full border border-[#DCE1E7] p-1.5 text-[#141A1E] hover:bg-[#F5F6F8]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <p className="rounded-xl border border-[#ECEFF3] bg-[#F7F8FA] p-6 text-center text-sm text-[#647079]">
                  {volt.cart.empty}
                </p>
              ) : (
                <div className="space-y-4">
                  {cart.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-3.5 rounded-xl border border-[#ECEFF3] p-3"
                    >
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[#F5F6F8]">
                        <SmartImage
                          src={product.image}
                          alt={product[language].name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-[#141A1E]">
                          {product[language].name}
                        </p>
                        <p className="text-xs text-[#647079]">${product.price}</p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, -1)}
                            aria-label="Decrease quantity"
                            className="flex h-6 w-6 items-center justify-center rounded-md border border-[#DCE1E7] hover:bg-[#F0F2F5]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[20px] text-center text-xs font-semibold">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, 1)}
                            aria-label="Increase quantity"
                            className="flex h-6 w-6 items-center justify-center rounded-md border border-[#DCE1E7] hover:bg-[#F0F2F5]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={volt.cart.remove}
                        className="p-1.5 text-[#647079] hover:text-[#B4534B]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {showCheckoutNotice && (
                <div className="mt-5 rounded-xl border border-[#2A5C4E]/30 bg-[#EEF4F1] p-4 text-xs text-[#141A1E]">
                  <p className="font-bold">{volt.cart.demoNoticeTitle}</p>
                  <p className="mt-1 leading-relaxed text-[#4C565F]">
                    {volt.cart.demoNoticeBody}
                  </p>
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-[#E3E7EC] bg-[#F7F8FA] p-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#647079]">{volt.cart.subtotal}</span>
                  <span className="text-lg font-bold text-[#141A1E]">${subtotal}</span>
                </div>
                <div className="mt-4 flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => setShowCheckoutNotice(true)}
                    className="flex-1 rounded-full bg-[#141A1E] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#2A5C4E]"
                  >
                    {volt.cart.checkoutDemo}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCart([]);
                      setShowCheckoutNotice(false);
                    }}
                    className="rounded-full border border-[#DCE1E7] bg-white px-4 py-3 text-xs font-semibold text-[#647079] hover:text-[#141A1E]"
                  >
                    {volt.cart.clear}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      {/* VOLT HOME Footer */}
      <footer className="border-t border-[#E3E7EC] bg-white py-8 text-[#647079]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs sm:flex-row sm:items-center sm:px-6">
          <div>
            <span className="text-sm font-bold tracking-[0.14em] text-[#141A1E]">
              {volt.brand}
            </span>
            <p className="mt-1 text-[11px]">{volt.tagline}</p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#volt-catalog"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('volt-catalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="font-semibold text-[#141A1E] hover:text-[#2A5C4E]"
            >
              {volt.nav.catalog}
            </a>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="rounded-full bg-[#141A1E] px-4 py-1.5 font-semibold text-white hover:bg-[#2A5C4E]"
            >
              {volt.nav.cart} ({totalItems})
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
