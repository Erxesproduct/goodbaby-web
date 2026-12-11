'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, CategoryId, PRODUCTS, Product } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';
import { ProductModal } from '@/components/ProductModal';

function ProductsContent() {
  const { locale } = useStore();
  const searchParams = useSearchParams();
  const paramCat = (searchParams.get('category') as CategoryId | null) ?? 'all';
  const paramSale = searchParams.get('sale') === 'true';

  const [category, setCategory] = useState<CategoryId | 'all'>(paramCat);
  const [saleOnly, setSaleOnly] = useState(paramSale);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Sync filters when user clicks header shortcuts while already on /products
  useEffect(() => {
    setCategory(paramCat);
    setSaleOnly(paramSale);
  }, [paramCat, paramSale]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (saleOnly && (!p.originalPriceMnt || p.originalPriceMnt <= p.priceMnt)) {
        return false;
      }
      if (!q) return true;
      return (
        p.name.mn.toLowerCase().includes(q) ||
        p.name.en.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q)
      );
    });

    if (sort === 'price-asc') {
      return [...list].sort((a, b) => a.priceMnt - b.priceMnt);
    }
    if (sort === 'price-desc') {
      return [...list].sort((a, b) => b.priceMnt - a.priceMnt);
    }
    return list;
  }, [category, saleOnly, query, sort]);

  return (
    <div className="mx-auto max-w-[1560px] px-4 py-10 sm:px-8 lg:px-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-[#14213d]">
            {saleOnly
              ? locale === 'mn'
                ? 'Хямдралтай бүтээгдэхүүн'
                : 'Discounted Items'
              : locale === 'mn'
                ? 'Бүтээгдэхүүн'
                : 'Products'}
          </h1>
          <p className="mt-1 text-xs font-semibold text-slate-500">
            {filtered.length} {locale === 'mn' ? 'бүтээгдэхүүн' : 'products'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={locale === 'mn' ? 'Хайх…' : 'Search…'}
              className="w-56 rounded-full border border-[#e7dfd1] bg-white py-2 pl-9 pr-4 text-sm text-[#14213d] outline-none focus:border-[#e05a47]"
            />
          </div>

          <label className="inline-flex items-center gap-2 rounded-full border border-[#e7dfd1] bg-white px-3.5 py-2 text-xs font-semibold text-[#14213d] cursor-pointer">
            <input
              type="checkbox"
              checked={saleOnly}
              onChange={(e) => setSaleOnly(e.target.checked)}
              className="accent-[#e05a47]"
            />
            {locale === 'mn' ? 'Хямдралтай' : 'Sale only'}
          </label>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#e7dfd1] bg-white px-3 py-2 text-xs">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#e05a47]" />
            <select
              value={sort}
              onChange={(e) =>
                setSort(e.target.value as 'featured' | 'price-asc' | 'price-desc')
              }
              className="bg-transparent font-semibold text-[#14213d] outline-none"
            >
              <option value="featured">
                {locale === 'mn' ? 'Онцлох' : 'Featured'}
              </option>
              <option value="price-asc">
                {locale === 'mn' ? 'Үнэ ↑' : 'Price ↑'}
              </option>
              <option value="price-desc">
                {locale === 'mn' ? 'Үнэ ↓' : 'Price ↓'}
              </option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategory('all')}
          className={`rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
            category === 'all'
              ? 'bg-[#14213d] text-white'
              : 'border border-[#e7dfd1] bg-white text-[#14213d] hover:bg-[#f2ece1]'
          }`}
        >
          {locale === 'mn' ? `Бүгд (${PRODUCTS.length})` : `All (${PRODUCTS.length})`}
        </button>
        {CATEGORIES.map((cat) => {
          const count = PRODUCTS.filter((p) => p.category === cat.id).length;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
                category === cat.id
                  ? 'bg-[#14213d] text-white'
                  : 'border border-[#e7dfd1] bg-white text-[#14213d] hover:bg-[#f2ece1]'
              }`}
            >
              {cat.name[locale]} ({count})
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-[#e7dfd1] bg-white p-12 text-center text-sm text-slate-500">
          {locale === 'mn'
            ? 'Хайлтад тохирох бүтээгдэхүүн олдсонгүй.'
            : 'No matching products found.'}
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onInspect={setSelectedProduct}
            />
          ))}
        </div>
      )}

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-slate-500">
          Loading…
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
