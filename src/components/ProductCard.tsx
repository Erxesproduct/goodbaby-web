'use client';

import { ShoppingBag, Eye } from 'lucide-react';
import { Product, getDiscountPercent } from '@/data/catalog';
import { formatMNT } from '@/lib/erxes';
import { useStore } from '@/context/StoreContext';

interface ProductCardProps {
  product: Product;
  onInspect: (product: Product) => void;
}

export function ProductCard({ product, onInspect }: ProductCardProps) {
  const { locale, addToCart } = useStore();
  const discount = getDiscountPercent(product);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#e7dfd1] bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-square overflow-hidden bg-[#faf7f2]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.imageUrl}
          alt={product.name[locale]}
          loading="lazy"
          className="h-full w-full object-contain p-4 transition duration-300 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#14213d] px-2.5 py-0.5 text-[11px] font-bold text-white">
            {product.brand}
          </span>
          {discount && (
            <span className="rounded-full bg-[#e05a47] px-2.5 py-0.5 text-[11px] font-bold text-white">
              -{discount}%
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => onInspect(product)}
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#14213d] shadow-xs hover:bg-[#14213d] hover:text-white transition cursor-pointer"
          aria-label={locale === 'mn' ? 'Дэлгэрэнгүй харах' : 'Quick view'}
        >
          <Eye className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748b]">
          {product.ageRange[locale]} · {product.sku}
        </p>
        <h3 className="mt-1 line-clamp-2 text-base font-bold text-[#14213d]">
          {product.name[locale]}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
          {product.shortDescription[locale]}
        </p>

        <div className="mt-auto pt-4 flex items-end justify-between gap-2">
          <div>
            <p className="text-lg font-extrabold text-[#14213d]">
              {formatMNT(product.priceMnt)}
            </p>
            {product.originalPriceMnt && (
              <p className="text-xs text-slate-400 line-through">
                {formatMNT(product.originalPriceMnt)}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#14213d] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#e05a47] transition cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            {locale === 'mn' ? 'Сагслах' : 'Add'}
          </button>
        </div>
      </div>
    </article>
  );
}
