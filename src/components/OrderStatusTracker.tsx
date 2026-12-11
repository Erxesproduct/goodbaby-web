'use client';

import { CheckCircle2, Circle } from 'lucide-react';
import { ORDER_STATUSES, OrderStatusKey } from '@/data/delivery';
import { Locale } from '@/data/brand';

interface OrderStatusTrackerProps {
  locale: Locale;
  currentStatus: OrderStatusKey;
  onAdvanceStatus?: (next: OrderStatusKey) => void;
}

export function OrderStatusTracker({
  locale,
  currentStatus,
  onAdvanceStatus,
}: OrderStatusTrackerProps) {
  const currentIndex = ORDER_STATUSES.findIndex((s) => s.key === currentStatus);
  const nextStatus =
    currentIndex >= 0 && currentIndex < ORDER_STATUSES.length - 1
      ? ORDER_STATUSES[currentIndex + 1]
      : null;

  return (
    <div className="rounded-2xl border border-[#e7dfd1] bg-white p-4 space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#14213d]">
          {locale === 'mn' ? 'Захиалгын төлөв' : 'Order Status'}
        </p>
        {nextStatus && onAdvanceStatus && (
          <button
            type="button"
            onClick={() => onAdvanceStatus(nextStatus.key)}
            className="rounded-full bg-[#faf7f2] border border-[#e7dfd1] px-2.5 py-1 text-[11px] font-bold text-[#e05a47] hover:bg-[#e05a47] hover:text-white transition cursor-pointer"
          >
            {locale === 'mn' ? 'Дараагийн шат →' : 'Simulate Next →'}
          </button>
        )}
      </div>

      <ol className="space-y-2.5">
        {ORDER_STATUSES.map((status, idx) => {
          const completed = idx <= currentIndex;
          const active = idx === currentIndex;
          return (
            <li key={status.key} className="flex items-start gap-2.5">
              {completed ? (
                <CheckCircle2
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    active ? 'text-[#e05a47]' : 'text-emerald-600'
                  }`}
                />
              ) : (
                <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />
              )}
              <div>
                <p
                  className={`text-xs font-bold ${
                    completed ? 'text-[#14213d]' : 'text-slate-400'
                  }`}
                >
                  {status.label[locale]}
                </p>
                <p className="text-[11px] text-slate-500">
                  {status.description[locale]}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
