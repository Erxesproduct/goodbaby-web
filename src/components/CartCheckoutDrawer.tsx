'use client';

import { useState } from 'react';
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

export function CartCheckoutDrawer() {
  const {
    locale,
    cart,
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
  const isPickup = zoneId === 'store-pickup';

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

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      onClick={handleResetAndClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col bg-[#faf7f2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#e7dfd1] bg-white px-5 py-4">
          <div className="flex items-center gap-2">
            {step !== 'cart' && step !== 'receipt' && (
              <button
                type="button"
                onClick={() => setStep(step === 'payment' ? 'details' : 'cart')}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#f2ece1] cursor-pointer"
                aria-label="Back"
              >
                <ArrowLeft className="h-4 w-4 text-[#14213d]" />
              </button>
            )}
            <ShoppingBag className="h-5 w-5 text-[#e05a47]" />
            <h2 className="text-base font-extrabold text-[#14213d]">
              {step === 'cart' && (locale === 'mn' ? 'Таны сагс' : 'Your Cart')}
              {step === 'details' &&
                (locale === 'mn' ? 'Хүргэлт & eBarimt' : 'Delivery & eBarimt')}
              {step === 'payment' &&
                (locale === 'mn' ? 'QPay төлбөр' : 'QPay Payment')}
              {step === 'receipt' &&
                (locale === 'mn' ? 'Захиалга баталгаажлаа' : 'Order Confirmed')}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#f2ece1] cursor-pointer"
            aria-label="Close drawer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {step === 'cart' && (
            <>
              {cart.length === 0 ? (
                <div className="flex h-64 flex-col items-center justify-center text-center text-slate-500">
                  <ShoppingBag className="h-10 w-10 text-slate-300" />
                  <p className="mt-3 text-sm font-medium">
                    {locale === 'mn'
                      ? 'Таны сагс хоосон байна'
                      : 'Your cart is empty'}
                  </p>
                </div>
              ) : (
                <>
                  <div className="rounded-2xl border border-[#e7dfd1] bg-white p-3.5 text-xs">
                    <div className="flex items-center gap-2 font-semibold text-[#14213d]">
                      <Truck className="h-4 w-4 text-[#e05a47]" />
                      {remainingForFree === 0 ? (
                        <span className="text-emerald-700">
                          {locale === 'mn'
                            ? 'Та УБ хотод ҮНЭГҮЙ хүргэлтийн эрхтэй боллоо!'
                            : 'You unlocked FREE Ulaanbaatar delivery!'}
                        </span>
                      ) : (
                        <span>
                          {locale === 'mn'
                            ? `Үнэгүй хүргэлтэд ${formatMNT(remainingForFree)} дутуу байна`
                            : `Add ${formatMNT(remainingForFree)} more for free UB delivery`}
                        </span>
                      )}
                    </div>
                  </div>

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
                </>
              )}
            </>
          )}

          {step === 'details' && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-[#e7dfd1] bg-white p-4 space-y-3">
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
                    className="mt-1 w-full rounded-xl border border-[#e7dfd1] bg-[#faf7f2] px-3 py-2 text-xs outline-none focus:border-[#e05a47]"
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
                    className="mt-1 w-full rounded-xl border border-[#e7dfd1] bg-[#faf7f2] px-3 py-2 text-xs outline-none focus:border-[#e05a47]"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-[#e7dfd1] bg-white p-4 space-y-2.5">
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
                          ? 'border-[#e05a47] bg-[#faf7f2]'
                          : 'border-[#e7dfd1] hover:bg-[#faf7f2]/60'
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
                      className="mt-1 w-full rounded-xl border border-[#e7dfd1] bg-[#faf7f2] px-3 py-2 text-xs outline-none focus:border-[#e05a47]"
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
              <div className="rounded-2xl border border-[#e7dfd1] bg-white p-4 text-xs space-y-1.5">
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

        {step === 'cart' && cart.length > 0 && (
          <div className="border-t border-[#e7dfd1] bg-white p-5 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">
                {locale === 'mn' ? 'Барааны дүн' : 'Subtotal'}
              </span>
              <span className="text-lg font-extrabold text-[#14213d]">
                {formatMNT(cartSubtotalMnt)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setStep('details')}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#e05a47] py-3 text-sm font-bold text-white hover:bg-[#c44736] transition cursor-pointer"
            >
              {locale === 'mn' ? 'Захиалга үргэлжлүүлэх' : 'Proceed to Checkout'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {step === 'details' && (
          <div className="border-t border-[#e7dfd1] bg-white p-5 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">
                {locale === 'mn' ? 'Нийт төлөх дүн' : 'Total to Pay'}
              </span>
              <span className="text-lg font-extrabold text-[#14213d]">
                {formatMNT(grandTotal)}
              </span>
            </div>
            <button
              type="button"
              disabled={!canProceedToPayment}
              onClick={startPaymentStep}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#14213d] py-3 text-sm font-bold text-white hover:bg-[#e05a47] disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              {locale === 'mn' ? 'QPay төлбөр рүү шилжих' : 'Continue to QPay'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {step === 'receipt' && (
          <div className="border-t border-[#e7dfd1] bg-white p-5">
            <button
              type="button"
              onClick={handleResetAndClose}
              className="w-full rounded-full bg-[#14213d] py-3 text-sm font-bold text-white hover:bg-[#e05a47] transition cursor-pointer"
            >
              {locale === 'mn' ? 'Дэлгүүр рүү буцах' : 'Back to Store'}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
