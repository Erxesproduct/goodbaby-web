'use client';

import { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, CategoryId, PRODUCTS, Product } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';
import { ProductModal } from '@/components/ProductModal';

function ProductsContent() {
  const { locale } = useStore();
  const searchParams = useSearchParams();
  const initialCat = (searchParams.get('category') as CategoryId | null) ?? 'all';
  const initialSale = searchParams.get('sale') === 'true';

  const [category, setCategory] = useState<CategoryId | 'all'>(initialCat);
  const [saleOnly, setSaleOnly] = useState(initialSale);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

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
        p.sku.toLowerCase().includes(q) ||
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
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#e05a47]">
            {locale === 'mn' ? 'GOODBABY Каталог' : 'GOODBABY Catalog'}
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-[#14213d]">
            {locale === 'mn' ? 'Бүх бүтээгдэхүүн' : 'All Products'}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                locale === 'mn' ? 'Тэрэг, суудал, SKU хайх…' : 'Search strollers, SKU…'
              }
              className="w-60 rounded-full border border-[#e7dfd1] bg-white py-2 pl-9 pr-4 text-sm text-[#14213d] outline-none focus:border-[#e05a47]"
            />
          </div>

          <label className="inline-flex items-center gap-2 rounded-full border border-[#e7dfd1] bg-white px-3.5 py-2 text-xs font-semibold text-[#14213d] cursor-pointer">
            <input
              type="checkbox"
              checked={saleOnly}
              onChange={(e) => setSaleOnly(e.target.checked)}
              className="accent-[#e05a47]"
            />
            {locale === 'mn' ? 'Зөвхөн хямдралтай' : 'Sale only'}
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
                {locale === 'mn' ? 'Үнэ: Багаас их рүү' : 'Price: Low to High'}
              </option>
              <option value="price-desc">
                {locale === 'mn' ? 'Үнэ: Ихээс бага руу' : 'Price: High to Low'}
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
        {CATEGORIES.map((cat) => (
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
            {cat.name[locale]}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-[#e7dfd1] bg-white p-12 text-center text-sm text-slate-500">
          {locale === 'mn'
            ? 'Хайлтад тохирох бүтээгдэхүүн олдсонгүй.'
            : 'No matching products found.'}
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
          Loading catalog…
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
