'use client';

import { ReceiptText, CheckCircle2 } from 'lucide-react';
import { EBarimtReceipt } from '@/lib/ebarimt';
import { formatMNT } from '@/lib/erxes';
import { Locale } from '@/data/brand';

interface EBarimtReceiptCardProps {
  locale: Locale;
  receipt: EBarimtReceipt;
}

export function EBarimtReceiptCard({ locale, receipt }: EBarimtReceiptCardProps) {
  return (
    <div className="rounded-2xl border border-[#e7dfd1] bg-white p-4 space-y-3">
      <div className="flex items-center justify-between border-b border-dashed border-[#e7dfd1] pb-3">
        <div className="flex items-center gap-2">
          <ReceiptText className="h-4 w-4 text-[#e05a47]" />
          <div>
            <p className="text-xs font-extrabold text-[#14213d]">
              eBarimt · PosAPI 3.0
            </p>
            <p className="text-[11px] text-slate-500">{receipt.issuedAt}</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
          <CheckCircle2 className="h-3 w-3" />
          {receipt.mode === 'live' ? 'PosAPI Live' : 'Sandbox'}
        </span>
      </div>

      <dl className="space-y-1.5 text-xs">
        <div className="flex justify-between gap-2">
          <dt className="text-slate-500">ДДТД:</dt>
          <dd className="font-mono font-semibold text-[#14213d]">{receipt.ddtd}</dd>
        </div>

        {receipt.recipientType === 'individual' && receipt.lottery && (
          <div className="flex justify-between gap-2">
            <dt className="text-slate-500">
              {locale === 'mn' ? 'Сугалааны дугаар:' : 'Lottery Number:'}
            </dt>
            <dd className="font-mono font-extrabold text-[#e05a47]">
              {receipt.lottery}
            </dd>
          </div>
        )}

        {receipt.recipientType === 'organization' && (
          <>
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">
                {locale === 'mn' ? 'Байгууллагын РД:' : 'Org TIN:'}
              </dt>
              <dd className="font-mono font-bold text-[#14213d]">{receipt.orgTin}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">
                {locale === 'mn' ? 'Байгууллага:' : 'Organization:'}
              </dt>
              <dd className="font-semibold text-[#14213d]">{receipt.orgName}</dd>
            </div>
          </>
        )}

        <div className="border-t border-dashed border-[#e7dfd1] pt-2 mt-2 space-y-1">
          <div className="flex justify-between">
            <dt className="text-slate-500">
              {locale === 'mn' ? 'Барааны дүн:' : 'Subtotal:'}
            </dt>
            <dd className="font-semibold text-[#14213d]">
              {formatMNT(receipt.subtotalMnt)}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">
              {locale === 'mn' ? 'Хүргэлт:' : 'Delivery:'}
            </dt>
            <dd className="font-semibold text-[#14213d]">
              {receipt.deliveryFeeMnt === 0
                ? locale === 'mn'
                  ? 'Үнэгүй'
                  : 'Free'
                : formatMNT(receipt.deliveryFeeMnt)}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">
              {locale === 'mn' ? 'НӨАТ (10%):' : 'VAT (10%):'}
            </dt>
            <dd className="font-semibold text-[#14213d]">
              {formatMNT(receipt.vatMnt)}
            </dd>
          </div>
          <div className="flex justify-between pt-1 text-sm font-extrabold text-[#14213d]">
            <dt>{locale === 'mn' ? 'Нийт дүн:' : 'Total Paid:'}</dt>
            <dd>{formatMNT(receipt.totalMnt)}</dd>
          </div>
        </div>
      </dl>
    </div>
  );
}
