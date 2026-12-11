'use client';

import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatMNT } from '@/lib/erxes';

export function CartCheckoutDrawer() {
  const {
    locale,
    cart,
    updateQuantity,
    removeFromCart,
    cartSubtotalMnt,
    isCartOpen,
    closeCart,
  } = useStore();

  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      onClick={closeCart}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col bg-[#faf7f2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#e7dfd1] bg-white px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#e05a47]" />
            <h2 className="text-base font-extrabold text-[#14213d]">
              {locale === 'mn' ? 'Таны сагс' : 'Your Cart'}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#f2ece1] cursor-pointer"
            aria-label="Close cart"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-slate-500">
              <ShoppingBag className="h-10 w-10 text-slate-300" />
              <p className="mt-3 text-sm font-medium">
                {locale === 'mn' ? 'Таны сагс хоосон байна' : 'Your cart is empty'}
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {cart.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex gap-3 rounded-2xl border border-[#e7dfd1] bg-white p-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.imageUrl}
                    alt={product.name[locale]}
                    className="h-16 w-16 rounded-xl bg-[#faf7f2] object-contain p-1"
                  />
                  <div className="flex-1">
                    <p className="line-clamp-2 text-sm font-bold text-[#14213d]">
                      {product.name[locale]}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#e05a47]">
                      {formatMNT(product.priceMnt)}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#e7dfd1]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="p-1.5 hover:bg-[#f2ece1] rounded-l-full cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-3 text-xs font-bold">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="p-1.5 hover:bg-[#f2ece1] rounded-r-full cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="text-slate-400 hover:text-red-600 cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-[#e7dfd1] bg-white p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">
                {locale === 'mn' ? 'Барааны дүн' : 'Subtotal'}
              </span>
              <span className="text-lg font-extrabold text-[#14213d]">
                {formatMNT(cartSubtotalMnt)}
              </span>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
