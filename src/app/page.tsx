'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  QrCode,
  ReceiptText,
  ExternalLink,
} from 'lucide-react';
import { BRAND } from '@/data/brand';
import { CATEGORIES, PRODUCTS, Product } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';
import { ProductModal } from '@/components/ProductModal';
import { formatMNT } from '@/lib/erxes';

export default function HomePage() {
  const { locale, addToCart } = useStore();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 8);
  const heroStroller = PRODUCTS[0]; // GB POCKIT 3X

  return (
    <div>
      {/* Hero */}
      <section className="gb-pattern border-b border-[#e7dfd1]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e7dfd1] bg-white px-3.5 py-1.5 text-xs font-bold text-[#14213d]">
              <span className="h-2 w-2 rounded-full bg-[#e05a47]" />
              {locale === 'mn'
                ? 'Монгол дахь цор ганц албан ёсны GB & Happy Dino дэлгүүр'
                : 'Exclusive Official GB & Happy Dino Distributor in Mongolia'}
            </span>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#14213d] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              {locale === 'mn'
                ? 'Хүүхдийн тань аюулгүй, тав тухтай алхам бүрт.'
                : 'Engineered for every safe, joyful step with your baby.'}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-600">
              {BRAND.description[locale]}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#e05a47] px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#c44736] transition"
              >
                {locale === 'mn' ? 'Бүтээгдэхүүн үзэх' : 'Shop All Products'}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products?category=strollers"
                className="inline-flex items-center gap-2 rounded-full border border-[#14213d] bg-white px-6 py-3 text-sm font-bold text-[#14213d] hover:bg-[#14213d] hover:text-white transition"
              >
                {locale === 'mn' ? 'Хүүхдийн тэрэг' : 'Browse Strollers'}
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
              {[
                {
                  icon: ShieldCheck,
                  title: locale === 'mn' ? 'Албан ёсны эрх' : 'Official Warranty',
                },
                {
                  icon: Truck,
                  title: locale === 'mn' ? '600к+ үнэгүй хүргэлт' : 'Free Delivery 600k+',
                },
                {
                  icon: QrCode,
                  title: locale === 'mn' ? 'QPay шууд төлбөр' : 'Instant QPay',
                },
                {
                  icon: ReceiptText,
                  title: locale === 'mn' ? 'Автомат eBarimt' : 'Auto eBarimt',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-2 rounded-2xl border border-[#e7dfd1] bg-white px-3 py-2.5 text-xs font-semibold text-[#14213d]"
                >
                  <item.icon className="h-4 w-4 shrink-0 text-[#e05a47]" />
                  <span>{item.title}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-[#e7dfd1] bg-white p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#14213d] px-3 py-1 text-xs font-bold text-white">
                  {heroStroller.brand} · {heroStroller.badge?.[locale]}
                </span>
                <span className="text-xs font-semibold text-[#e05a47]">
                  {heroStroller.ageRange[locale]}
                </span>
              </div>
              <div className="my-4 flex aspect-square items-center justify-center rounded-2xl bg-[#faf7f2] p-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={heroStroller.imageUrl}
                  alt={heroStroller.name[locale]}
                  className="max-h-72 w-full object-contain"
                />
              </div>
              <h2 className="text-xl font-extrabold text-[#14213d]">
                {heroStroller.name[locale]}
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                {heroStroller.shortDescription[locale]}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-2xl font-extrabold text-[#14213d]">
                    {formatMNT(heroStroller.priceMnt)}
                  </p>
                  {heroStroller.originalPriceMnt && (
                    <p className="text-xs text-slate-400 line-through">
                      {formatMNT(heroStroller.originalPriceMnt)}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(heroStroller)}
                  className="rounded-full bg-[#14213d] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#e05a47] transition cursor-pointer"
                >
                  {locale === 'mn' ? 'Сагсанд нэмэх' : 'Add to Cart'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#e05a47]">
              {locale === 'mn' ? 'Ангилал' : 'Categories'}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#14213d]">
              {locale === 'mn' ? 'Ангиллаар сонгох' : 'Shop by Category'}
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold text-[#14213d] hover:text-[#e05a47]"
          >
            {locale === 'mn' ? 'Бүгдийг үзэх →' : 'View all →'}
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.category === cat.id).length;
            return (
              <Link
                key={cat.id}
                href={`/products?category=${cat.id}`}
                className="group rounded-2xl border border-[#e7dfd1] bg-white p-5 transition hover:border-[#e05a47] hover:shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#e05a47]">
                    {cat.erxesCode}
                  </span>
                  <span className="rounded-full bg-[#faf7f2] px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                    {count} {locale === 'mn' ? 'бараа' : 'items'}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-extrabold text-[#14213d] group-hover:text-[#e05a47] transition">
                  {cat.name[locale]}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {cat.description[locale]}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#e05a47]">
              {locale === 'mn' ? 'Онцлох бүтээгдэхүүн' : 'Featured Catalog'}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#14213d]">
              {locale === 'mn' ? 'Хамгийн их эрэлттэй' : 'Parents’ Top Picks'}
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold text-[#14213d] hover:text-[#e05a47]"
          >
            {locale === 'mn' ? 'Бүх 20 бараа →' : 'All 20 products →'}
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onInspect={setSelectedProduct}
            />
          ))}
        </div>
      </section>

      {/* Broadcasts & Official Channels */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-5 md:grid-cols-3">
          {BRAND.broadcasts.map((item) => (
            <div
              key={item.id}
              className="flex flex-col rounded-3xl border border-[#e7dfd1] bg-white p-6"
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
