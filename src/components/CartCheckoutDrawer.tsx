'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowLeft,
  ArrowRight,
  Truck,
  CheckCircle2,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatMNT } from '@/lib/erxes';
import {
  DELIVERY_ZONES,
  FREE_DELIVERY_THRESHOLD_MNT,
  OrderStatusKey,
  calculateDeliveryFee,
} from '@/data/delivery';
import {
  EBarimtReceipt,
  EBarimtSelection,
  buildEBarimtReceipt,
  isValidMongolianTin,
} from '@/lib/ebarimt';
import { EBarimtSelector } from '@/components/EBarimtSelector';
import { EBarimtReceiptCard } from '@/components/EBarimtReceiptCard';
import { QPayPanel } from '@/components/QPayPanel';
import { OrderStatusTracker } from '@/components/OrderStatusTracker';

type CheckoutStep = 'cart' | 'details' | 'payment' | 'receipt';

interface CompletedOrder {
  orderNumber: string;
  customerName: string;
  phone: string;
  zoneId: string;
  address: string;
  qpayInvoiceId: string;
  receipt: EBarimtReceipt;
  status: OrderStatusKey;
}

const STEP_ORDER: CheckoutStep[] = ['cart', 'details', 'payment', 'receipt'];

export function CartCheckoutDrawer() {
  const {
    locale,
    cart,
    cartCount,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartSubtotalMnt,
    isCartOpen,
    closeCart,
  } = useStore();

  const [step, setStep] = useState<CheckoutStep>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [zoneId, setZoneId] = useState<string>(DELIVERY_ZONES[0].id);
  const [address, setAddress] = useState('');
  const [ebarimt, setEBarimt] = useState<EBarimtSelection>({
    type: 'individual',
    orgTin: '',
    orgName: '',
  });
  const [draftOrderNumber, setDraftOrderNumber] = useState<string>('GB-20261211-1001');
  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(null);

  if (!isCartOpen) return null;

  const deliveryFee = calculateDeliveryFee(zoneId, cartSubtotalMnt);
  const grandTotal = cartSubtotalMnt + deliveryFee;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD_MNT - cartSubtotalMnt);
  const freeProgressPct = Math.min(
    100,
    Math.round((cartSubtotalMnt / FREE_DELIVERY_THRESHOLD_MNT) * 100),
  );
  const isPickup = zoneId === 'store-pickup';
  const activeStepIdx = STEP_ORDER.indexOf(step);

  const canProceedToPayment =
    customerName.trim().length >= 2 &&
    phone.trim().length >= 8 &&
    (isPickup || address.trim().length >= 5) &&
    (ebarimt.type === 'individual' || isValidMongolianTin(ebarimt.orgTin));

  const startPaymentStep = () => {
    const suffix = String(Math.floor(1000 + Math.random() * 9000));
    setDraftOrderNumber(`GB-20261211-${suffix}`);
    setStep('payment');
  };

  const handleConfirmQPay = (invoiceId: string) => {
    const receipt = buildEBarimtReceipt({
      orderNumber: draftOrderNumber,
      selection: ebarimt,
      subtotalMnt: cartSubtotalMnt,
      deliveryFeeMnt: deliveryFee,
    });
    setCompletedOrder({
      orderNumber: draftOrderNumber,
      customerName: customerName.trim(),
      phone: phone.trim(),
      zoneId,
      address: isPickup ? 'Flagship Store Pickup' : address.trim(),
      qpayInvoiceId: invoiceId,
      receipt,
      status: 'paid',
    });
    clearCart();
    setStep('receipt');
  };

  const handleResetAndClose = () => {
    if (step === 'receipt') {
      setStep('cart');
      setCompletedOrder(null);
    }
    closeCart();
  };

  const stepLabels = [
    locale === 'mn' ? 'Сагс' : 'Cart',
    locale === 'mn' ? 'Хүргэлт' : 'Delivery',
    'QPay',
    locale === 'mn' ? 'Баримт' : 'Receipt',
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#14213d]/55 backdrop-blur-xs"
      onClick={handleResetAndClose}
    >
      <aside
        className="flex h-full w-full max-w-[460px] flex-col bg-[#f7f2ea] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cohesive Dark Navy Header */}
        <div className="bg-[#14213d] px-5 pt-4 pb-3.5 text-white">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              {step !== 'cart' && step !== 'receipt' && (
                <button
                  type="button"
                  onClick={() => setStep(step === 'payment' ? 'details' : 'cart')}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition cursor-pointer"
                  aria-label="Back"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
              )}
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e05a47]">
                <ShoppingBag className="h-4 w-4 text-white" />
              </div>
              <div>
                <h2 className="text-sm font-extrabold tracking-tight">
                  {step === 'cart' &&
                    (locale === 'mn' ? 'Таны сагс' : 'Shopping Basket')}
                  {step === 'details' &&
                    (locale === 'mn' ? 'Хүргэлт & eBarimt' : 'Delivery & eBarimt')}
                  {step === 'payment' &&
                    (locale === 'mn' ? 'QPay төлбөр' : 'QPay Payment')}
                  {step === 'receipt' &&
                    (locale === 'mn' ? 'Захиалга баталгаажлаа' : 'Order Confirmed')}
                </h2>
                <p className="text-[11px] text-slate-300">
                  {step === 'receipt'
                    ? completedOrder?.orderNumber
                    : `${cartCount} ${locale === 'mn' ? 'ширхэг бараа' : 'items'}`}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleResetAndClose}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition cursor-pointer"
              aria-label="Close drawer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Step progress indicator */}
          <div className="mt-3.5 grid grid-cols-4 gap-1.5">
            {stepLabels.map((label, idx) => (
              <div key={label} className="space-y-1">
                <div
                  className={`h-1 rounded-full transition ${
                    idx <= activeStepIdx ? 'bg-[#e05a47]' : 'bg-white/20'
                  }`}
                />
                <p
                  className={`text-center text-[10px] font-bold ${
                    idx <= activeStepIdx ? 'text-white' : 'text-slate-400'
                  }`}
                >
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {step === 'cart' && (
            <>
              {cart.length === 0 ? (
                <div className="flex h-72 flex-col items-center justify-center rounded-3xl border border-dashed border-[#e2d7c5] bg-white p-8 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f7f2ea]">
                    <ShoppingBag className="h-7 w-7 text-[#e05a47]" />
                  </div>
                  <p className="mt-4 text-sm font-extrabold text-[#14213d]">
                    {locale === 'mn'
                      ? 'Таны сагс хоосон байна'
                      : 'Your basket is empty'}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {locale === 'mn'
                      ? 'Хүссэн бүтээгдэхүүнээ сонгоод сагсандаа нэмээрэй.'
                      : 'Explore our catalog and add items to get started.'}
                  </p>
                  <Link
                    href="/products"
                    onClick={closeCart}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#14213d] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#e05a47] transition"
                  >
                    {locale === 'mn' ? 'Бүтээгдэхүүн үзэх' : 'Browse Products'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <>
                  {/* Free Delivery Visual Progress Bar */}
                  <div className="rounded-2xl border border-[#e2d7c5] bg-white p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span className="flex items-center gap-1.5 text-[#14213d]">
                        <Truck className="h-4 w-4 text-[#e05a47]" />
                        {remainingForFree === 0
                          ? locale === 'mn'
                            ? 'Үнэгүй хүргэлтийн эрх нээгдлээ!'
                            : 'Free UB delivery unlocked!'
                          : locale === 'mn'
                            ? `Үнэгүй хүргэлтэд ${formatMNT(remainingForFree)} дутуу`
                            : `${formatMNT(remainingForFree)} away from free delivery`}
                      </span>
                      <span className="text-[#e05a47]">{freeProgressPct}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[#eee5d8]">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          remainingForFree === 0 ? 'bg-emerald-500' : 'bg-[#e05a47]'
                        }`}
                        style={{ width: `${freeProgressPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Cart Items */}
                  <ul className="space-y-3">
                    {cart.map(({ product, quantity }) => (
                      <li
                        key={product.id}
                        className="flex gap-3.5 rounded-2xl border border-[#e2d7c5] bg-white p-3.5 shadow-2xs"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.imageUrl}
                          alt={product.name[locale]}
                          className="h-20 w-20 shrink-0 rounded-xl bg-[#f7f2ea] object-cover"
                        />
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <p className="line-clamp-2 text-sm font-bold leading-snug text-[#14213d]">
                              {product.name[locale]}
                            </p>
                            <button
                              type="button"
                              onClick={() => removeFromCart(product.id)}
                              className="shrink-0 rounded-lg p-1 text-slate-400 hover:bg-red-50 hover:text-red-600 transition cursor-pointer"
                              aria-label="Remove item"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-auto pt-2 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center rounded-full border border-[#e2d7c5] bg-[#f7f2ea]">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(product.id, quantity - 1)
                                }
                                className="p-1.5 text-[#14213d] hover:text-[#e05a47] cursor-pointer"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-6 text-center text-xs font-extrabold text-[#14213d]">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(product.id, quantity + 1)
                                }
                                className="p-1.5 text-[#14213d] hover:text-[#e05a47] cursor-pointer"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <div className="text-right">
                              <p className="text-sm font-extrabold text-[#14213d]">
                                {formatMNT(product.priceMnt * quantity)}
                              </p>
                              {quantity > 1 && (
                                <p className="text-[11px] text-slate-400">
                                  {formatMNT(product.priceMnt)} × {quantity}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </>
          )}

          {step === 'details' && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-[#e2d7c5] bg-white p-4 space-y-3">
                <p className="text-sm font-extrabold text-[#14213d]">
                  {locale === 'mn' ? 'Хүлээн авагчийн мэдээлэл' : 'Customer Details'}
                </p>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600">
                    {locale === 'mn' ? 'Нэр *' : 'Full Name *'}
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={locale === 'mn' ? 'Б. Болд' : 'Full name'}
                    className="mt-1 w-full rounded-xl border border-[#e2d7c5] bg-[#f7f2ea] px-3 py-2 text-xs outline-none focus:border-[#e05a47]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600">
                    {locale === 'mn' ? 'Утасны дугаар *' : 'Phone Number *'}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="88166688"
                    className="mt-1 w-full rounded-xl border border-[#e2d7c5] bg-[#f7f2ea] px-3 py-2 text-xs outline-none focus:border-[#e05a47]"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-[#e2d7c5] bg-white p-4 space-y-2.5">
                <p className="text-sm font-extrabold text-[#14213d]">
                  {locale === 'mn' ? 'Хүргэлтийн бүс сонгох' : 'Delivery Zone'}
                </p>
                {DELIVERY_ZONES.map((zone) => {
                  const fee = calculateDeliveryFee(zone.id, cartSubtotalMnt);
                  const selected = zone.id === zoneId;
                  return (
                    <label
                      key={zone.id}
                      className={`flex items-start gap-2.5 rounded-xl border p-3 text-xs cursor-pointer transition ${
                        selected
                          ? 'border-[#e05a47] bg-[#f7f2ea]'
                          : 'border-[#e2d7c5] hover:bg-[#f7f2ea]/60'
                      }`}
                    >
                      <input
                        type="radio"
                        name="deliveryZone"
                        checked={selected}
                        onChange={() => setZoneId(zone.id)}
                        className="mt-0.5 accent-[#e05a47]"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-[#14213d]">
                            {zone.name[locale]}
                          </span>
                          <span className="font-extrabold text-[#e05a47]">
                            {fee === 0
                              ? locale === 'mn'
                                ? 'Үнэгүй'
                                : 'Free'
                              : formatMNT(fee)}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          {zone.districts[locale]} · {zone.eta[locale]}
                        </p>
                      </div>
                    </label>
                  );
                })}

                {!isPickup && (
                  <div className="pt-1">
                    <label className="block text-[11px] font-semibold text-slate-600">
                      {locale === 'mn' ? 'Дэлгэрэнгүй хаяг *' : 'Delivery Address *'}
                    </label>
                    <textarea
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={
                        locale === 'mn'
                          ? 'Дүүрэг, хороо, хотхон, байр, орц, тоот…'
                          : 'District, khoroo, building, apartment…'
                      }
                      className="mt-1 w-full rounded-xl border border-[#e2d7c5] bg-[#f7f2ea] px-3 py-2 text-xs outline-none focus:border-[#e05a47]"
                    />
                  </div>
                )}
              </div>

              <EBarimtSelector
                locale={locale}
                value={ebarimt}
                onChange={setEBarimt}
              />
            </div>
          )}

          {step === 'payment' && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-[#e2d7c5] bg-white p-4 text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">
                    {locale === 'mn' ? 'Захиалгын дугаар:' : 'Order #:'}
                  </span>
                  <span className="font-mono font-bold text-[#14213d]">
                    {draftOrderNumber}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">
                    {locale === 'mn' ? 'Барааны дүн:' : 'Subtotal:'}
                  </span>
                  <span className="font-semibold">{formatMNT(cartSubtotalMnt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">
                    {locale === 'mn' ? 'Хүргэлт:' : 'Delivery:'}
                  </span>
                  <span className="font-semibold">
                    {deliveryFee === 0
                      ? locale === 'mn'
                        ? 'Үнэгүй'
                        : 'Free'
                      : formatMNT(deliveryFee)}
                  </span>
                </div>
              </div>

              <QPayPanel
                locale={locale}
                orderNumber={draftOrderNumber}
                amountMnt={grandTotal}
                isPaid={false}
                onConfirmPayment={handleConfirmQPay}
              />
            </div>
          )}

          {step === 'receipt' && completedOrder && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-center space-y-1">
                <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600" />
                <p className="text-sm font-extrabold text-emerald-900">
                  {locale === 'mn'
                    ? 'Таны захиалга амжилттай баталгаажлаа!'
                    : 'Your order is confirmed!'}
                </p>
                <p className="text-xs font-mono font-bold text-emerald-700">
                  {completedOrder.orderNumber} · {completedOrder.qpayInvoiceId}
                </p>
              </div>

              <EBarimtReceiptCard locale={locale} receipt={completedOrder.receipt} />

              <OrderStatusTracker
                locale={locale}
                currentStatus={completedOrder.status}
                onAdvanceStatus={(next) =>
                  setCompletedOrder((prev) =>
                    prev ? { ...prev, status: next } : null,
                  )
                }
              />
            </div>
          )}
        </div>

        {/* Sticky Footer */}
        {step === 'cart' && cart.length > 0 && (
          <div className="border-t border-[#e2d7c5] bg-white p-5 space-y-3">
            <div className="space-y-1 text-xs">
              <div className="flex items-center justify-between text-slate-500">
                <span>{locale === 'mn' ? 'Хүргэлт (УБ)' : 'Est. Delivery (UB)'}</span>
                <span className="font-semibold text-[#14213d]">
                  {deliveryFee === 0
                    ? locale === 'mn'
                      ? 'Үнэгүй'
                      : 'Free'
                    : formatMNT(deliveryFee)}
                </span>
              </div>
              <div className="flex items-center justify-between pt-1 text-sm">
                <span className="font-bold text-[#14213d]">
                  {locale === 'mn' ? 'Нийт дүн' : 'Total'}
                </span>
                <span className="text-xl font-extrabold text-[#14213d]">
                  {formatMNT(grandTotal)}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setStep('details')}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#e05a47] py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#c44736] transition cursor-pointer"
            >
              {locale === 'mn' ? 'Захиалга үргэлжлүүлэх' : 'Proceed to Checkout'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {step === 'details' && (
          <div className="border-t border-[#e2d7c5] bg-white p-5 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="font-bold text-[#14213d]">
                {locale === 'mn' ? 'Нийт төлөх дүн' : 'Total to Pay'}
              </span>
              <span className="text-xl font-extrabold text-[#14213d]">
                {formatMNT(grandTotal)}
              </span>
            </div>
            <button
              type="button"
              disabled={!canProceedToPayment}
              onClick={startPaymentStep}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#14213d] py-3.5 text-sm font-bold text-white hover:bg-[#e05a47] disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              {locale === 'mn' ? 'QPay төлбөр рүү шилжих' : 'Continue to QPay'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {step === 'receipt' && (
          <div className="border-t border-[#e2d7c5] bg-white p-5">
            <button
              type="button"
              onClick={handleResetAndClose}
              className="w-full rounded-full bg-[#14213d] py-3.5 text-sm font-bold text-white hover:bg-[#e05a47] transition cursor-pointer"
            >
              {locale === 'mn' ? 'Дэлгүүр рүү буцах' : 'Back to Store'}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
