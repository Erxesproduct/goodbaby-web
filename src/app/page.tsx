'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, ShoppingBag, Radio, Sparkles } from 'lucide-react';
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
  ).slice(0, 10);

  return (
    <div>
      {/* Rich Full-Impact Hero Showcase */}
      <section className="mx-auto max-w-[1560px] px-4 pt-6 pb-8 sm:px-8 lg:px-10">
        <div className="gb-hero-surface relative overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-[#14213d]/20">
          <div className="gb-hero-grid absolute inset-0 pointer-events-none" />

          <div className="relative grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
            {/* Left Copy + Stats */}
            <div className="lg:col-span-6 space-y-6 text-white animate-gb-fade">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-[#ffd6cd] backdrop-blur-xs">
                <Sparkles className="h-3.5 w-3.5 text-[#e05a47]" />
                GB & Happy Dino Mongolia
              </span>

              <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:leading-[1.08]">
                {locale === 'mn' ? (
                  <>
                    Хүүхдийн тань{' '}
                    <span className="text-[#ff8a78]">аюулгүй</span>, тав тухтай
                    алхам бүрт.
                  </>
                ) : (
                  <>
                    Safe, modern essentials for{' '}
                    <span className="text-[#ff8a78]">every step</span> with your
                    baby.
                  </>
                )}
              </h1>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-[#e05a47] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#e05a47]/30 hover:bg-[#c44736] transition"
                >
                  {locale === 'mn' ? 'Бүх бүтээгдэхүүн' : 'Shop All Products'}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/products?sale=true"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs hover:bg-white hover:text-[#14213d] transition"
                >
                  {locale === 'mn' ? 'Хямдралтай бараа' : 'Discounted Items'}
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 backdrop-blur-xs">
                  <p className="text-xl font-extrabold text-white">120+</p>
                  <p className="text-[11px] text-slate-300">
                    {locale === 'mn' ? 'Бэлэн бүтээгдэхүүн' : 'In-stock items'}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 backdrop-blur-xs">
                  <p className="text-xl font-extrabold text-[#ff8a78]">-56%</p>
                  <p className="text-[11px] text-slate-300">
                    {locale === 'mn' ? 'Хүртэл хямдрал' : 'Max savings'}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 backdrop-blur-xs">
                  <p className="text-xl font-extrabold text-white">2</p>
                  <p className="text-[11px] text-slate-300">
                    {locale === 'mn' ? 'Имарт & Билэг салбар' : 'UB Flagship stores'}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Full-Bleed Visual Bento Collage (Zero Dead Whitespace) */}
            <div className="lg:col-span-6 grid grid-cols-12 gap-3">
              {/* Primary Full-Bleed Spotlight Card */}
              <div className="col-span-12 sm:col-span-8 relative overflow-hidden rounded-3xl bg-white shadow-xl aspect-[4/4.2]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={heroProduct.imageUrl}
                  alt={heroProduct.name[locale]}
                  className="h-full w-full object-cover transition duration-500"
                />
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3.5">
                  <span className="rounded-full bg-[#14213d]/90 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs">
                    {heroProduct.brand}
                  </span>
                  {heroDiscount && (
                    <span className="rounded-full bg-[#e05a47] px-3 py-1 text-xs font-extrabold text-white shadow-sm">
                      -{heroDiscount}%
                    </span>
                  )}
                </div>

                {/* Bottom Glass Action Bar */}
                <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-[#14213d]/88 p-3.5 text-white backdrop-blur-md">
                  <p className="line-clamp-1 text-sm font-extrabold">
                    {heroProduct.name[locale]}
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-extrabold text-white">
                        {formatMNT(heroProduct.priceMnt)}
                      </span>
                      {heroProduct.originalPriceMnt && (
                        <span className="text-xs text-slate-300 line-through">
                          {formatMNT(heroProduct.originalPriceMnt)}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => addToCart(heroProduct)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#e05a47] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#c44736] transition cursor-pointer"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      {locale === 'mn' ? 'Сагслах' : 'Add'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Thumbnail Selector Stack */}
              <div className="col-span-12 sm:col-span-4 grid grid-cols-3 sm:grid-cols-1 gap-3">
                {spotlightProducts.map((item, idx) => {
                  const active = idx === spotlightIndex;
                  const disc = getDiscountPercent(item);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSpotlightIndex(idx)}
                      className={`group relative overflow-hidden rounded-2xl border-2 bg-white text-left transition cursor-pointer aspect-square sm:aspect-auto sm:h-full ${
                        active
                          ? 'border-[#e05a47] ring-2 ring-[#e05a47]/40'
                          : 'border-white/20 opacity-85 hover:opacity-100'
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.imageUrl}
                        alt={item.name[locale]}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14213d]/90 via-[#14213d]/55 to-transparent p-2">
                        <p className="truncate text-[11px] font-bold text-white">
                          {item.name.mn.split(' ').slice(0, 2).join(' ')}
                        </p>
                        <p className="text-[10px] font-bold text-[#ffd6cd]">
                          {formatMNT(item.priceMnt)}
                          {disc ? ` · -${disc}%` : ''}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Category Shortcuts */}
      <section className="mx-auto max-w-[1560px] px-4 py-8 sm:px-8 lg:px-10">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-extrabold text-[#14213d]">
            {locale === 'mn' ? 'Ангилал' : 'Categories'}
          </h2>
          <Link
            href="/products"
            className="text-sm font-bold text-[#e05a47] hover:text-[#14213d]"
          >
            {locale === 'mn'
              ? `Бүх ${PRODUCTS.length} бараа →`
              : `All ${PRODUCTS.length} items →`}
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
                className="group overflow-hidden rounded-2xl border border-[#e2d7c5] bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-[#e05a47] hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#f7f2ea]">
                  {cover && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={cover}
                      alt={cat.name[locale]}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="p-2.5 text-center">
                  <p className="truncate text-xs font-extrabold text-[#14213d] group-hover:text-[#e05a47]">
                    {cat.name[locale]}
                  </p>
                  <p className="text-[11px] text-slate-400">{items.length}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Discounted Items Band */}
      <section className="gb-band-warm border-y border-[#e2d7c5] py-12">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-10">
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

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
            {discountedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onInspect={setSelectedProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Broadcast Section */}
      <section className="mx-auto max-w-[1560px] px-4 py-12 sm:px-8 lg:px-10">
        <div className="flex items-center gap-2 mb-5">
          <Radio className="h-5 w-5 text-[#e05a47]" />
          <h2 className="text-2xl font-extrabold text-[#14213d]">
            {locale === 'mn' ? 'Шууд зарлал & Видео' : 'Broadcast & Channels'}
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {BRAND.broadcasts.map((item, idx) => (
            <div
              key={item.id}
              className={`flex flex-col rounded-3xl border p-6 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md ${
                idx === 0
                  ? 'border-[#14213d] bg-[#14213d] text-white'
                  : 'border-[#e2d7c5] bg-white text-[#14213d]'
              }`}
            >
              <span
                className={`w-fit rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                  idx === 0
                    ? 'bg-[#e05a47] text-white'
                    : 'bg-[#f7f2ea] text-[#e05a47]'
                }`}
              >
                {item.tag[locale]}
              </span>
              <h3 className="mt-3 text-lg font-extrabold">{item.title[locale]}</h3>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  idx === 0 ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {item.summary[locale]}
              </p>
              <div className="mt-auto pt-5">
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-1.5 text-sm font-bold transition ${
                      idx === 0
                        ? 'text-[#ffd6cd] hover:text-white'
                        : 'text-[#e05a47] hover:text-[#14213d]'
                    }`}
                  >
                    {item.cta[locale]}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1.5 text-sm font-bold transition ${
                      idx === 0
                        ? 'text-[#ffd6cd] hover:text-white'
                        : 'text-[#e05a47] hover:text-[#14213d]'
                    }`}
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
