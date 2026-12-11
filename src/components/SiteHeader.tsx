'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Globe, Home } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { formatMNT } from '@/lib/erxes';
import { useStore } from '@/context/StoreContext';

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, toggleLocale, cartCount, cartSubtotalMnt, openCart } = useStore();

  const navItems = [
    { href: '/', label: locale === 'mn' ? 'Нүүр' : 'Home', isHome: true },
    { href: '/products', label: locale === 'mn' ? 'Бүтээгдэхүүн' : 'Products' },
    {
      href: '/products?category=strollers',
      label: locale === 'mn' ? 'Тэрэг' : 'Strollers',
    },
    {
      href: '/products?category=car-seats',
      label: locale === 'mn' ? 'Суудал' : 'Car Seats',
    },
    {
      href: '/products?sale=true',
      label: locale === 'mn' ? 'Хямдрал' : 'Deals',
    },
    { href: '/about', label: locale === 'mn' ? 'Бидний тухай' : 'About Us' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#e7dfd1] bg-[#faf7f2]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1560px] items-center justify-between gap-4 px-4 py-3 sm:px-8 lg:px-10">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND.logoUrl}
            alt="GOODBABY Mongolia"
            className="h-10 w-10 rounded-xl border border-[#e7dfd1] object-cover bg-white"
          />
          <span className="text-lg font-extrabold tracking-tight text-[#14213d]">
            {BRAND.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : item.href === '/products'
                  ? pathname === '/products'
                  : pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                  active
                    ? 'bg-[#14213d] text-white'
                    : 'text-[#14213d] hover:bg-[#f2ece1]'
                }`}
              >
                {item.isHome && <Home className="h-3.5 w-3.5" />}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex items-center gap-1 rounded-full border border-[#e7dfd1] bg-white px-3 py-2 text-xs font-bold text-[#14213d] hover:bg-[#f2ece1] transition cursor-pointer"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-[#e05a47]" />
            {locale === 'mn' ? 'EN' : 'MN'}
          </button>

          <button
            type="button"
            onClick={openCart}
            className="inline-flex items-center gap-2 rounded-full bg-[#e05a47] px-4 py-2 text-sm font-bold text-white shadow-xs hover:bg-[#c44736] transition cursor-pointer"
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

      {/* Compact mobile nav */}
      <nav className="flex items-center gap-1.5 overflow-x-auto border-t border-[#e7dfd1]/70 px-4 py-2 lg:hidden">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#14213d] border border-[#e7dfd1]"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
