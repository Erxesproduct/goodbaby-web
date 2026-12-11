'use client';

import { useMemo } from 'react';
import { QrCode, CheckCircle2, Smartphone, ShieldCheck } from 'lucide-react';
import { createQPayInvoice } from '@/lib/qpay';
import { formatMNT } from '@/lib/erxes';
import { Locale } from '@/data/brand';

interface QPayPanelProps {
  locale: Locale;
  orderNumber: string;
  amountMnt: number;
  isPaid: boolean;
  onConfirmPayment: (invoiceId: string) => void;
}

export function QPayPanel({
  locale,
  orderNumber,
  amountMnt,
  isPaid,
  onConfirmPayment,
}: QPayPanelProps) {
  const invoice = useMemo(
    () => createQPayInvoice({ orderNumber, amountMnt }),
    [orderNumber, amountMnt],
  );

  // Deterministic pseudo-QR matrix derived from invoiceId for visual clarity
  const cells = useMemo(() => {
    const size = 11;
    const grid: boolean[] = [];
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const isFinder =
          (r < 3 && c < 3) || (r < 3 && c >= size - 3) || (r >= size - 3 && c < 3);
        if (isFinder) {
          grid.push(true);
        } else {
          const code = invoice.invoiceId.charCodeAt((r * size + c) % invoice.invoiceId.length);
          grid.push(((code + r * 7 + c * 13) % 3) !== 0);
        }
      }
    }
    return grid;
  }, [invoice.invoiceId]);

  return (
    <div className="rounded-2xl border border-[#e7dfd1] bg-white p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <QrCode className="h-5 w-5 text-[#e05a47]" />
          <div>
            <p className="text-sm font-extrabold text-[#14213d]">QPay V2</p>
            <p className="text-[11px] text-slate-500">
              {invoice.mode === 'live'
                ? 'erxes Live Gateway'
                : locale === 'mn'
                  ? 'Sandbox горим (erxes QPay холболт хүлээгдэж байна)'
                  : 'Sandbox mode (awaiting erxes QPay credentials)'}
            </p>
          </div>
        </div>
        <span className="rounded-full bg-[#faf7f2] px-2.5 py-1 text-xs font-extrabold text-[#14213d]">
          {formatMNT(invoice.amountMnt)}
        </span>
      </div>

      <div className="flex flex-col items-center rounded-2xl bg-[#faf7f2] p-4">
        <div className="grid grid-cols-11 gap-1 rounded-xl bg-white p-3 shadow-xs border border-[#e7dfd1]">
          {cells.map((filled, idx) => (
            <span
              key={idx}
              className={`h-2.5 w-2.5 rounded-[2px] ${
                filled ? 'bg-[#14213d]' : 'bg-transparent'
              }`}
            />
          ))}
        </div>
        <p className="mt-2.5 text-[11px] font-mono text-slate-500">
          {invoice.invoiceId} · {locale === 'mn' ? 'Хүчинтэй:' : 'Valid until'}{' '}
          {invoice.expiresAt}
        </p>
      </div>

      <div>
        <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-600">
          <Smartphone className="h-3.5 w-3.5 text-[#e05a47]" />
          {locale === 'mn'
            ? 'Банкны апп-аар төлөх (Deep link):'
            : 'Pay via Mongolian banking app:'}
        </p>
        <div className="grid grid-cols-4 gap-1.5">
          {invoice.bankApps.map((bank) => (
            <span
              key={bank.id}
              className="truncate rounded-lg border border-[#e7dfd1] bg-[#faf7f2] px-2 py-1.5 text-center text-[11px] font-semibold text-[#14213d]"
              title={bank.name}
            >
              {bank.shortName}
            </span>
          ))}
        </div>
      </div>

      {isPaid ? (
        <div className="flex items-center justify-center gap-2 rounded-xl bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-700 border border-emerald-200">
          <CheckCircle2 className="h-4 w-4" />
          {locale === 'mn' ? 'QPay төлбөр баталгаажсан' : 'QPay Payment Confirmed'}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => onConfirmPayment(invoice.invoiceId)}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#e05a47] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#c44736] transition cursor-pointer"
        >
          <ShieldCheck className="h-4 w-4" />
          {locale === 'mn'
            ? 'Төлбөр шалгах / Баталгаажуулах (QPay)'
            : 'Verify & Confirm QPay Payment'}
        </button>
      )}
    </div>
  );
}
