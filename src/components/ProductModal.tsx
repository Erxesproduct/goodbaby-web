'use client';

import { X, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';
import { Product, getDiscountPercent } from '@/data/catalog';
import { formatMNT } from '@/lib/erxes';
import { useStore } from '@/context/StoreContext';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const { locale, addToCart } = useStore();
  if (!product) return null;

  const discount = getDiscountPercent(product);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-2xl overflow-hidden rounded-3xl border border-[#e7dfd1] bg-white shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#14213d] shadow-xs hover:bg-[#14213d] hover:text-white transition cursor-pointer"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center justify-center bg-[#faf7f2] p-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.imageUrl}
            alt={product.name[locale]}
            className="max-h-72 w-full object-contain"
          />
        </div>

        <div className="flex flex-col p-6">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#14213d] px-2.5 py-0.5 text-xs font-bold text-white">
              {product.brand}
            </span>
            {discount && (
              <span className="rounded-full bg-[#e05a47] px-2.5 py-0.5 text-xs font-bold text-white">
                -{discount}%
              </span>
            )}
          </div>

          <h2 className="mt-3 text-xl font-extrabold text-[#14213d]">
            {product.name[locale]}
          </h2>
          <p className="mt-1 text-xs font-semibold text-slate-500">
            SKU: {product.sku} · {product.ageRange[locale]}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {product.shortDescription[locale]}
          </p>

          <div className="mt-4 space-y-2 rounded-2xl bg-[#faf7f2] p-3 text-xs text-slate-700">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#e05a47]" />
              <span>
                {locale === 'mn'
                  ? 'Албан ёсны GB & Happy Dino баталгаатай'
                  : 'Official GB & Happy Dino Mongolia warranty'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-[#e05a47]" />
              <span>
                {locale === 'mn'
                  ? 'УБ хотод 24–48 цагт хүргэлттэй (600,000₮+ үнэгүй)'
                  : '24–48h Ulaanbaatar delivery (free over 600,000₮)'}
              </span>
            </div>
          </div>

          <div className="mt-auto pt-5 flex items-end justify-between">
            <div>
              <p className="text-2xl font-extrabold text-[#14213d]">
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
              onClick={() => {
                addToCart(product);
                onClose();
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#e05a47] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#c44736] transition cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              {locale === 'mn' ? 'Сагсанд нэмэх' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
