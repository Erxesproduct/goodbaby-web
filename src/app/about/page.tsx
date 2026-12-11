'use client';

import { MapPin, Clock, Phone, ExternalLink } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { useStore } from '@/context/StoreContext';

export default function AboutPage() {
  const { locale } = useStore();

  return (
    <div className="mx-auto max-w-[1560px] px-4 py-12 sm:px-8 lg:px-10 space-y-10">
      <section className="rounded-3xl border border-[#e7dfd1] bg-white p-8">
        <p className="text-xs font-bold uppercase tracking-wider text-[#e05a47]">
          {locale === 'mn' ? 'Бидний тухай' : 'About Us'}
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-[#14213d]">
          {BRAND.tagline[locale]}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          {BRAND.description[locale]}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {BRAND.social.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#e7dfd1] bg-[#faf7f2] px-4 py-2 text-xs font-bold text-[#14213d] hover:border-[#e05a47] transition"
            >
              {item.label}: {item.handle}
              <ExternalLink className="h-3.5 w-3.5 text-[#e05a47]" />
            </a>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-extrabold text-[#14213d]">
          {locale === 'mn' ? 'Салбар дэлгүүрүүд' : 'Our Stores'}
        </h2>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {BRAND.stores.map((store) => (
            <div
              key={store.code}
              className="rounded-2xl border border-[#e7dfd1] bg-white p-5 space-y-2.5"
            >
              <h3 className="text-base font-extrabold text-[#14213d]">
                {store.name[locale]}
              </h3>
              <p className="flex items-start gap-2 text-xs text-slate-600">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e05a47]" />
                <span>{store.address[locale]}</span>
              </p>
              <p className="flex items-center gap-2 text-xs text-slate-600">
                <Clock className="h-4 w-4 shrink-0 text-[#e05a47]" />
                <span>{store.hours}</span>
              </p>
              <p className="flex items-center gap-2 text-xs font-semibold text-[#14213d]">
                <Phone className="h-4 w-4 shrink-0 text-[#e05a47]" />
                <span>{store.phone}</span>
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
