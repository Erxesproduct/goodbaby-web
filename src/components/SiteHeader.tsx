'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Phone, Globe, Search, Sparkles } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { CATEGORIES } from '@/data/catalog';
import { formatMNT } from '@/lib/erxes';
import { useStore } from '@/context/StoreContext';

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, toggleLocale, cartCount, cartSubtotalMnt, openCart } = useStore();

  const navItems = [
    { href: '/', label: locale === 'mn' ? 'Нүүр' : 'Home' },
    { href: '/products', label: locale === 'mn' ? 'Бүтээгдэхүүн' : 'Products' },
    { href: '/products?sale=true', label: locale === 'mn' ? 'Хямдрал' : 'Deals' },
    { href: '/about', label: locale === 'mn' ? 'Салбар & Бидний тухай' : 'Stores & About' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#e7dfd1] bg-[#faf7f2]/92 backdrop-blur-md">
      {/* Top announcement bar */}
      <div className="bg-[#14213d] text-white text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <p className="flex items-center gap-2 truncate">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#f6a597]" />
            <span className="truncate">
              {locale === 'mn'
                ? '600,000₮-өөс дээш захиалга УБ хотод ҮНЭГҮЙ хүргэлттэй · Албан ёсны GB & Happy Dino'
                : 'Free Ulaanbaatar delivery on orders ≥ 600,000₮ · Official GB & Happy Dino Mongolia'}
            </span>
          </p>
          <div className="hidden items-center gap-4 sm:flex shrink-0">
            <a
              href="https://www.facebook.com/gbMongolia.mn"
              target="_blank"
              rel="noreferrer"
              className="text-slate-300 hover:text-white transition"
            >
              Facebook
            </a>
            <a
              href="https://www.youtube.com/@goodbabyhappydino"
              target="_blank"
              rel="noreferrer"
              className="text-slate-300 hover:text-white transition"
            >
              YouTube
            </a>
            <a
              href={`tel:${BRAND.phone}`}
              className="inline-flex items-center gap-1.5 font-semibold text-[#f9d8cf] hover:text-white"
            >
              <Phone className="h-3.5 w-3.5" />
              {BRAND.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main header row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3 group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND.logoUrl}
            alt="GOODBABY Mongolia"
            className="h-11 w-11 rounded-2xl border border-[#e7dfd1] object-cover bg-white shadow-xs transition group-hover:scale-105"
          />
          <div>
            <span className="block text-lg font-extrabold tracking-tight text-[#14213d]">
              {BRAND.name}
            </span>
            <span className="block text-[11px] font-semibold text-[#e05a47]">
              {BRAND.subtitle}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href.split('?')[0]) &&
                  !item.href.includes('?sale');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? 'bg-[#14213d] text-white shadow-xs'
                    : 'text-[#14213d] hover:bg-[#f2ece1]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/products"
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-[#e7dfd1] bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 hover:border-[#14213d] hover:text-[#14213d] transition"
          >
            <Search className="h-3.5 w-3.5 text-[#e05a47]" />
            {locale === 'mn' ? 'Хайх…' : 'Search…'}
          </Link>

          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#e7dfd1] bg-white px-3 py-2 text-xs font-bold text-[#14213d] hover:bg-[#f2ece1] transition cursor-pointer"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-[#e05a47]" />
            {locale === 'mn' ? 'EN' : 'MN'}
          </button>

          <button
            type="button"
            onClick={openCart}
            className="inline-flex items-center gap-2 rounded-full bg-[#e05a47] px-4 py-2 text-sm font-bold text-white shadow-sm hover:bg-[#c44736] transition cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">
              {cartCount > 0 ? formatMNT(cartSubtotalMnt) : locale === 'mn' ? 'Сагс' : 'Cart'}
            </span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-xs font-extrabold text-[#14213d]">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Category shortcut strip */}
      <div className="border-t border-[#e7dfd1]/80 bg-white/70">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-2 sm:px-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.id}`}
              className="whitespace-nowrap rounded-full border border-transparent bg-[#faf7f2] px-3.5 py-1 text-xs font-semibold text-[#14213d] hover:border-[#e05a47] hover:text-[#e05a47] transition"
            >
              {cat.name[locale]}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
