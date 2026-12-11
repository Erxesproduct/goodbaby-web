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
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#e2d7c5] bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[4/3.6] overflow-hidden bg-[#f7f2ea]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.imageUrl}
          alt={product.name[locale]}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        {discount && (
          <span className="absolute left-3 top-3 rounded-full bg-[#e05a47] px-2.5 py-0.5 text-[11px] font-bold text-white shadow-xs">
            -{discount}%
          </span>
        )}
        <button
          type="button"
          onClick={() => onInspect(product)}
          className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#14213d] shadow-xs hover:bg-[#14213d] hover:text-white transition cursor-pointer"
          aria-label={locale === 'mn' ? 'Харах' : 'Quick view'}
        >
          <Eye className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-sm font-bold text-[#14213d]">
          {product.name[locale]}
        </h3>

        <div className="mt-auto pt-3 flex items-end justify-between gap-2">
          <div>
            <p className="text-base font-extrabold text-[#14213d]">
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
