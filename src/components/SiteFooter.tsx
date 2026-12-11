'use client';

import Link from 'next/link';
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { useStore } from '@/context/StoreContext';

export function SiteFooter() {
  const { locale } = useStore();

  return (
    <footer className="mt-16 border-t border-[#e7dfd1] bg-[#14213d] text-white">
      <div className="mx-auto grid max-w-[1560px] gap-10 px-4 py-12 sm:px-8 lg:px-10 md:grid-cols-4">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BRAND.logoUrl}
              alt="GOODBABY"
              className="h-10 w-10 rounded-xl object-cover bg-white"
            />
            <div>
              <p className="text-lg font-extrabold tracking-tight">{BRAND.name}</p>
              <p className="text-xs text-slate-300">{BRAND.subtitle}</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-slate-300">
            {BRAND.tagline[locale]}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#f9d8cf]">
            {locale === 'mn' ? 'Салбар дэлгүүрүүд' : 'Flagship Stores'}
          </h3>
          <ul className="mt-3 space-y-3 text-sm text-slate-300">
            {BRAND.stores.slice(0, 2).map((store) => (
              <li key={store.code} className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e05a47]" />
                <div>
                  <p className="font-semibold text-white">{store.name[locale]}</p>
                  <p className="text-xs text-slate-300">{store.address[locale]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#f9d8cf]">
            {locale === 'mn' ? 'Холбоо барих' : 'Contact'}
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#e05a47]" />
              <span>
                {BRAND.phone}, {BRAND.extraPhones.slice(0, 2).join(', ')}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#e05a47]" />
              <a href={`mailto:${BRAND.email}`} className="hover:text-white">
                {BRAND.email}
              </a>
            </li>
            <li className="pt-2">
              <Link
                href="/products"
                className="text-xs font-semibold text-[#f9d8cf] hover:text-white underline underline-offset-4"
              >
                {locale === 'mn' ? 'Бүх бүтээгдэхүүн үзэх →' : 'Browse full catalog →'}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#f9d8cf]">
            {locale === 'mn' ? 'Сошиал сувгууд' : 'Official Channels'}
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm">
            {BRAND.social.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition"
                >
                  <span>
                    {item.label}: <strong className="text-white">{item.handle}</strong>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#e05a47]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} GOODBABY Mongolia · Powered by erxes 3.0 Storefront
      </div>
    </footer>
  );
}
