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
  Sparkles,
  MapPin,
  Play,
  ShoppingBag,
} from 'lucide-react';
import { BRAND } from '@/data/brand';
import { CATEGORIES, PRODUCTS, Product, getDiscountPercent } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';
import { ProductModal } from '@/components/ProductModal';
import { formatMNT } from '@/lib/erxes';

const SPOTLIGHT_IDS = ['gb-pockit-3x', 'gb-orsa-c4007', 'gb-cs768'];

export default function HomePage() {
  const { locale, addToCart } = useStore();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const spotlightProducts = SPOTLIGHT_IDS.map(
    (id) => PRODUCTS.find((p) => p.id === id) ?? PRODUCTS[0],
  );
  const heroProduct = spotlightProducts[spotlightIndex];
  const heroDiscount = getDiscountPercent(heroProduct);

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 8);
  const saleProducts = PRODUCTS.filter(
    (p) => p.originalPriceMnt && p.originalPriceMnt > p.priceMnt,
  ).slice(0, 4);

  return (
    <div>
      {/* Modern Editorial Hero */}
      <section className="gb-hero-glow gb-pattern border-b border-[#e7dfd1]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-7 space-y-6 animate-gb-fade">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e7dfd1] bg-white/90 px-4 py-1.5 text-xs font-bold text-[#14213d] shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#e05a47]" />
              {locale === 'mn'
                ? 'Монгол дахь цор ганц албан ёсны GB & Happy Dino дэлгүүр'
                : 'Exclusive Official GB & Happy Dino Store in Mongolia'}
            </span>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#14213d] sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
              {locale === 'mn' ? (
                <>
                  Хүүхдийн тань <span className="text-[#e05a47]">аюулгүй</span>,
                  тав тухтай алхам бүрт.
                </>
              ) : (
                <>
                  Engineered for every{' '}
                  <span className="text-[#e05a47]">safe, joyful</span> step with
                  your baby.
                </>
              )}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-600">
              {BRAND.description[locale]}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#e05a47] px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-[#e05a47]/20 hover:bg-[#c44736] transition"
              >
                {locale === 'mn' ? 'Каталог үзэх' : 'Explore Catalog'}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products?sale=true"
                className="inline-flex items-center gap-2 rounded-full border border-[#14213d] bg-white px-6 py-3.5 text-sm font-bold text-[#14213d] hover:bg-[#14213d] hover:text-white transition"
              >
                {locale === 'mn' ? '56% хүртэл хямдрал' : 'Up to 56% Off'}
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
              {[
                {
                  icon: ShieldCheck,
                  title: locale === 'mn' ? 'Албан ёсны баталгаа' : 'Official Warranty',
                  sub: 'GB · Happy Dino',
                },
                {
                  icon: Truck,
                  title: locale === 'mn' ? 'Үнэгүй хүргэлт' : 'Free UB Delivery',
                  sub: '600,000₮+',
                },
                {
                  icon: QrCode,
                  title: locale === 'mn' ? 'QPay шууд төлбөр' : 'Instant QPay',
                  sub: locale === 'mn' ? 'Бүх банкны апп' : 'All MN banks',
                },
                {
                  icon: ReceiptText,
                  title: locale === 'mn' ? 'Автомат eBarimt' : 'Auto eBarimt',
                  sub: 'PosAPI 3.0',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#e7dfd1] bg-white/95 p-3 shadow-xs"
                >
                  <item.icon className="h-4 w-4 text-[#e05a47]" />
                  <p className="mt-1.5 text-xs font-extrabold text-[#14213d]">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-slate-500">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Flagship Spotlight Card */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-[#e7dfd1] bg-white p-6 shadow-xl shadow-[#14213d]/5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#14213d] px-3 py-1 text-xs font-bold text-white">
                    {heroProduct.brand}
                  </span>
                  {heroDiscount && (
                    <span className="rounded-full bg-[#e05a47] px-2.5 py-1 text-xs font-bold text-white">
                      -{heroDiscount}%
                    </span>
                  )}
                </div>
                <span className="text-xs font-semibold text-slate-500">
                  {heroProduct.ageRange[locale]}
                </span>
              </div>

              <div className="my-4 flex aspect-square items-center justify-center rounded-2xl bg-[#faf7f2] p-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={heroProduct.imageUrl}
                  alt={heroProduct.name[locale]}
                  className="max-h-72 w-full object-contain animate-gb-float"
                />
              </div>

              <h2 className="text-xl font-extrabold text-[#14213d]">
                {heroProduct.name[locale]}
              </h2>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                {heroProduct.shortDescription[locale]}
              </p>

              <div className="mt-4 flex items-center justify-between gap-3">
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
                  className="inline-flex items-center gap-2 rounded-full bg-[#14213d] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#e05a47] transition cursor-pointer"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  {locale === 'mn' ? 'Сагслах' : 'Add to Cart'}
                </button>
              </div>

              {/* Switcher dots */}
              <div className="mt-5 flex items-center gap-2 border-t border-[#e7dfd1] pt-4">
                {spotlightProducts.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSpotlightIndex(idx)}
                    className={`flex-1 truncate rounded-xl border px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                      idx === spotlightIndex
                        ? 'border-[#e05a47] bg-[#faf7f2] text-[#e05a47]'
                        : 'border-transparent bg-slate-50 text-slate-500 hover:text-[#14213d]'
                    }`}
                  >
                    {item.name.en.split(' ').slice(0, 2).join(' ')}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Category Cards with Real Product Photos */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#e05a47]">
              {locale === 'mn' ? 'Ангилал' : 'Shop by Category'}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#14213d] sm:text-3xl">
              {locale === 'mn' ? 'Хүүхдийн хэрэгцээ бүхэн нэг дор' : 'Everything for Growing Families'}
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm font-bold text-[#14213d] hover:text-[#e05a47]"
          >
            {locale === 'mn' ? 'Бүгдийг үзэх →' : 'View all →'}
          </Link>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => {
            const catProducts = PRODUCTS.filter((p) => p.category === cat.id);
            const cover = catProducts[0]?.imageUrl;
            return (
              <Link
                key={cat.id}
                href={`/products?category=${cat.id}`}
                className="group flex items-center gap-4 rounded-3xl border border-[#e7dfd1] bg-white p-4 shadow-xs transition hover:-translate-y-0.5 hover:border-[#e05a47] hover:shadow-md"
              >
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-[#faf7f2] p-2">
                  {cover && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={cover}
                      alt={cat.name[locale]}
                      className="h-full w-full object-contain transition duration-300 group-hover:scale-110"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <span className="inline-block rounded-full bg-[#faf7f2] px-2.5 py-0.5 text-[10px] font-bold text-[#e05a47]">
                    {catProducts.length} {locale === 'mn' ? 'загвар' : 'items'}
                  </span>
                  <h3 className="mt-1.5 text-base font-extrabold text-[#14213d] group-hover:text-[#e05a47] transition">
                    {cat.name[locale]}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
                    {cat.description[locale]}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Catalog */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#e05a47]">
              {locale === 'mn' ? 'Онцлох бүтээгдэхүүн' : 'Featured Collection'}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#14213d] sm:text-3xl">
              {locale === 'mn' ? 'Эцэг эхчүүдийн хамгийн их сонголт' : 'Parents’ Top Picks'}
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm font-bold text-[#14213d] hover:text-[#e05a47]"
          >
            {locale === 'mn' ? 'Бүх 20 бараа →' : 'All 20 products →'}
          </Link>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onInspect={setSelectedProduct}
            />
          ))}
        </div>
      </section>

      {/* Official Channels & Flagship Stores Banner */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-[#14213d] text-white shadow-xl">
          <div className="grid gap-8 p-8 lg:grid-cols-12 lg:p-10">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold text-[#f9d8cf]">
                <Play className="h-3.5 w-3.5 fill-current" />
                {locale === 'mn'
                  ? 'Албан ёсны сувгууд & Видео заавар'
                  : 'Official Channels & Video Guides'}
              </span>
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                {locale === 'mn'
                  ? 'Тэрэг эвхэх, суудал суурилуулах заавар & шинэ ирэлтүүд'
                  : 'Stroller Fold Demos, Safety Guides & Live Arrivals'}
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                {locale === 'mn'
                  ? 'Goodbaby & Happy Dino брэндийн бүтээгдэхүүний бодит бичлэгүүдийг YouTube сувгаас, долоо хоног бүрийн хямдралыг Facebook хуудаснаас дагаарай.'
                  : 'Watch real product demos on our official YouTube channel and follow weekly restocks and promotions on Facebook.'}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="https://www.facebook.com/gbMongolia.mn"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#e05a47] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#c44736] transition"
                >
                  Facebook · @gbMongolia.mn
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://www.youtube.com/@goodbabyhappydino"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/20 transition"
                >
                  YouTube · @goodbabyhappydino
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid gap-3 sm:grid-cols-2">
              {BRAND.stores.slice(0, 2).map((store) => (
                <div
                  key={store.code}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-2"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f9d8cf]">
                    <MapPin className="h-3.5 w-3.5 text-[#e05a47]" />
                    {store.code}
                  </span>
                  <h3 className="text-base font-extrabold">{store.name[locale]}</h3>
                  <p className="text-xs leading-relaxed text-slate-300">
                    {store.address[locale]}
                  </p>
                  <p className="pt-1 text-xs font-semibold text-[#f9d8cf]">
                    {store.hours} · {store.phone}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Best Deals Strip */}
      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#e05a47]">
              {locale === 'mn' ? 'Онцгой хямдрал' : 'Limited-Time Offers'}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#14213d]">
              {locale === 'mn' ? 'Хямдралтай загварууд' : 'Best Value Deals'}
            </h2>
          </div>
          <Link
            href="/products?sale=true"
            className="text-sm font-bold text-[#14213d] hover:text-[#e05a47]"
          >
            {locale === 'mn' ? 'Бүх хямдрал →' : 'All deals →'}
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {saleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onInspect={setSelectedProduct}
            />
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
