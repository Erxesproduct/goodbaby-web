'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, ShoppingBag, Radio } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { CATEGORIES, PRODUCTS, Product, getDiscountPercent } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';
import { ProductModal } from '@/components/ProductModal';
import { formatMNT } from '@/lib/erxes';

const SPOTLIGHT_IDS = ['gb-533210', 'gb-862158', 'gb-862156'];

export default function HomePage() {
  const { locale, addToCart } = useStore();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const spotlightProducts = SPOTLIGHT_IDS.map(
    (id) => PRODUCTS.find((p) => p.id === id) ?? PRODUCTS[0],
  );
  const heroProduct = spotlightProducts[spotlightIndex];
  const heroDiscount = getDiscountPercent(heroProduct);

  const discountedProducts = PRODUCTS.filter(
    (p) => p.originalPriceMnt && p.originalPriceMnt > p.priceMnt,
  ).slice(0, 8);

  return (
    <div>
      {/* Clean Modern Hero */}
      <section className="gb-hero-glow border-b border-[#e7dfd1]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-7 space-y-6 animate-gb-fade">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e7dfd1] bg-white px-3.5 py-1 text-xs font-bold text-[#14213d]">
              <span className="h-2 w-2 rounded-full bg-[#e05a47]" />
              GB & Happy Dino Mongolia
            </span>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#14213d] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              {locale === 'mn' ? (
                <>
                  Хүүхдийн тань <span className="text-[#e05a47]">аюулгүй</span>,
                  тав тухтай алхам бүрт.
                </>
              ) : (
                <>
                  Safe, modern essentials for{' '}
                  <span className="text-[#e05a47]">every step</span> with your
                  baby.
                </>
              )}
            </h1>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#e05a47] px-7 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#c44736] transition"
              >
                {locale === 'mn' ? 'Бүх бүтээгдэхүүн' : 'Shop All Products'}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products?sale=true"
                className="inline-flex items-center gap-2 rounded-full border border-[#14213d] bg-white px-6 py-3.5 text-sm font-bold text-[#14213d] hover:bg-[#14213d] hover:text-white transition"
              >
                {locale === 'mn' ? 'Хямдралтай бараа' : 'Discounted Items'}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#e7dfd1] bg-white p-5 shadow-lg">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#14213d] px-3 py-1 text-xs font-bold text-white">
                  {heroProduct.brand}
                </span>
                {heroDiscount && (
                  <span className="rounded-full bg-[#e05a47] px-2.5 py-1 text-xs font-bold text-white">
                    -{heroDiscount}%
                  </span>
                )}
              </div>

              <div className="my-4 flex aspect-square items-center justify-center rounded-2xl bg-[#faf7f2] p-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={heroProduct.imageUrl}
                  alt={heroProduct.name[locale]}
                  className="max-h-64 w-full object-contain animate-gb-float"
                />
              </div>

              <h2 className="line-clamp-1 text-lg font-extrabold text-[#14213d]">
                {heroProduct.name[locale]}
              </h2>

              <div className="mt-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-2xl font-extrabold text-[#14213d]">
                    {formatMNT(heroProduct.priceMnt)}
                  </p>
                  {heroProduct.originalPriceMnt && (
                    <p className="text-xs text-slate-400 line-through">
                      {formatMNT(heroProduct.originalPriceMnt)}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(heroProduct)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#14213d] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#e05a47] transition cursor-pointer"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  {locale === 'mn' ? 'Сагслах' : 'Add'}
                </button>
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-[#e7dfd1] pt-3">
                {spotlightProducts.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSpotlightIndex(idx)}
                    className={`flex-1 truncate rounded-xl border px-2 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                      idx === spotlightIndex
                        ? 'border-[#e05a47] bg-[#faf7f2] text-[#e05a47]'
                        : 'border-transparent bg-slate-50 text-slate-500 hover:text-[#14213d]'
                    }`}
                  >
                    {item.name.mn.split(' ').slice(0, 2).join(' ')}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Category Shortcuts */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-extrabold text-[#14213d]">
            {locale === 'mn' ? 'Ангилал' : 'Categories'}
          </h2>
          <Link
            href="/products"
            className="text-sm font-bold text-[#e05a47] hover:text-[#14213d]"
          >
            {locale === 'mn' ? `Бүх ${PRODUCTS.length} бараа →` : `All ${PRODUCTS.length} items →`}
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {CATEGORIES.map((cat) => {
            const items = PRODUCTS.filter((p) => p.category === cat.id);
            const cover = items[0]?.imageUrl;
            return (
              <Link
                key={cat.id}
                href={`/products?category=${cat.id}`}
                className="group flex flex-col items-center rounded-2xl border border-[#e7dfd1] bg-white p-3 text-center transition hover:-translate-y-0.5 hover:border-[#e05a47] hover:shadow-sm"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-[#faf7f2] p-2">
                  {cover && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={cover}
                      alt={cat.name[locale]}
                      className="h-full w-full object-contain transition group-hover:scale-105"
                    />
                  )}
                </div>
                <p className="mt-2.5 text-xs font-extrabold text-[#14213d] group-hover:text-[#e05a47]">
                  {cat.name[locale]}
                </p>
                <p className="text-[11px] text-slate-400">{items.length}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Discounted Items */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#e05a47]">
              {locale === 'mn' ? 'Онцгой хямдрал' : 'Special Offers'}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#14213d]">
              {locale === 'mn' ? 'Хямдралтай бүтээгдэхүүн' : 'Discounted Items'}
            </h2>
          </div>
          <Link
            href="/products?sale=true"
            className="text-sm font-bold text-[#14213d] hover:text-[#e05a47]"
          >
            {locale === 'mn' ? 'Бүгдийг үзэх →' : 'View all deals →'}
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {discountedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onInspect={setSelectedProduct}
            />
          ))}
        </div>
      </section>

      {/* Broadcast Section */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex items-center gap-2 mb-5">
          <Radio className="h-5 w-5 text-[#e05a47]" />
          <h2 className="text-2xl font-extrabold text-[#14213d]">
            {locale === 'mn' ? 'Шууд зарлал & Видео' : 'Broadcast & Channels'}
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {BRAND.broadcasts.map((item) => (
            <div
              key={item.id}
              className="flex flex-col rounded-3xl border border-[#e7dfd1] bg-white p-6 transition hover:border-[#e05a47]"
            >
              <span className="w-fit rounded-full bg-[#faf7f2] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#e05a47]">
                {item.tag[locale]}
              </span>
              <h3 className="mt-3 text-lg font-extrabold text-[#14213d]">
                {item.title[locale]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.summary[locale]}
              </p>
              <div className="mt-auto pt-5">
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#e05a47] hover:text-[#14213d]"
                  >
                    {item.cta[locale]}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#e05a47] hover:text-[#14213d]"
                  >
                    {item.cta[locale]}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
