'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Phone, Globe } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { useStore } from '@/context/StoreContext';

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, toggleLocale, cartCount, openCart } = useStore();

  const navItems = [
    { href: '/', label: locale === 'mn' ? 'Нүүр' : 'Home' },
    { href: '/products', label: locale === 'mn' ? 'Бүтээгдэхүүн' : 'Products' },
    { href: '/products?sale=true', label: locale === 'mn' ? 'Хямдрал' : 'Sale' },
    { href: '/about', label: locale === 'mn' ? 'Салбар & Бидний тухай' : 'Stores & About' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#e7dfd1] bg-[#faf7f2]/95 backdrop-blur">
      <div className="bg-[#14213d] text-white text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6">
          <p className="truncate">
            {locale === 'mn'
              ? '600,000₮-өөс дээш захиалга УБ хотод үнэгүй хүргэлттэй · Албан ёсны GB & Happy Dino'
              : 'Free Ulaanbaatar delivery over 600,000₮ · Official GB & Happy Dino Mongolia'}
          </p>
          <a
            href={`tel:${BRAND.phone}`}
            className="hidden items-center gap-1.5 font-medium text-[#f9d8cf] hover:text-white sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" />
            {BRAND.phone}
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND.logoUrl}
            alt="GOODBABY Mongolia"
            className="h-10 w-10 rounded-xl border border-[#e7dfd1] object-cover bg-white"
          />
          <div>
            <span className="block text-lg font-extrabold tracking-tight text-[#14213d]">
              {BRAND.name}
            </span>
            <span className="block text-[11px] font-medium text-[#64748b]">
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
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? 'bg-[#14213d] text-white'
                    : 'text-[#14213d] hover:bg-[#f2ece1]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#e7dfd1] bg-white px-3 py-2 text-xs font-semibold text-[#14213d] hover:bg-[#f2ece1] transition cursor-pointer"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-[#e05a47]" />
            {locale === 'mn' ? 'EN' : 'MN'}
          </button>

          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex items-center gap-2 rounded-full bg-[#e05a47] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#c44736] transition cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">
              {locale === 'mn' ? 'Сагс' : 'Cart'}
            </span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-xs font-bold text-[#14213d]">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      <nav className="flex items-center gap-2 overflow-x-auto border-t border-[#e7dfd1] px-4 py-2 md:hidden">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-medium text-[#14213d] border border-[#e7dfd1]"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
