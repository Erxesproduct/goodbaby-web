'use client';

import { ReceiptText, Building2, User } from 'lucide-react';
import { EBarimtSelection, isValidMongolianTin } from '@/lib/ebarimt';
import { Locale } from '@/data/brand';

interface EBarimtSelectorProps {
  locale: Locale;
  value: EBarimtSelection;
  onChange: (next: EBarimtSelection) => void;
}

export function EBarimtSelector({
  locale,
  value,
  onChange,
}: EBarimtSelectorProps) {
  const tinValid =
    value.type === 'individual' || isValidMongolianTin(value.orgTin);

  return (
    <div className="rounded-2xl border border-[#e7dfd1] bg-white p-4 space-y-3">
      <div className="flex items-center gap-2">
        <ReceiptText className="h-4 w-4 text-[#e05a47]" />
        <p className="text-sm font-extrabold text-[#14213d]">
          {locale === 'mn' ? 'eBarimt баримт авах' : 'eBarimt Tax Receipt'}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onChange({ ...value, type: 'individual' })}
          className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition cursor-pointer ${
            value.type === 'individual'
              ? 'border-[#14213d] bg-[#14213d] text-white'
              : 'border-[#e7dfd1] bg-[#faf7f2] text-[#14213d]'
          }`}
        >
          <User className="h-3.5 w-3.5" />
          {locale === 'mn' ? 'Хувь хүн' : 'Individual'}
        </button>

        <button
          type="button"
          onClick={() => onChange({ ...value, type: 'organization' })}
          className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition cursor-pointer ${
            value.type === 'organization'
              ? 'border-[#14213d] bg-[#14213d] text-white'
              : 'border-[#e7dfd1] bg-[#faf7f2] text-[#14213d]'
          }`}
        >
          <Building2 className="h-3.5 w-3.5" />
          {locale === 'mn' ? 'Байгууллага' : 'Organization'}
        </button>
      </div>

      {value.type === 'organization' && (
        <div className="space-y-2 pt-1">
          <div>
            <label className="block text-[11px] font-semibold text-slate-600">
              {locale === 'mn'
                ? 'Байгууллагын РД (7 оронтой тоо)'
                : 'Organization TIN (7 digits)'}
            </label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={7}
              value={value.orgTin}
              onChange={(e) =>
                onChange({
                  ...value,
                  orgTin: e.target.value.replace(/\D/g, '').slice(0, 7),
                })
              }
              placeholder="5012345"
              className={`mt-1 w-full rounded-xl border px-3 py-2 text-xs outline-none ${
                value.orgTin.length > 0 && !tinValid
                  ? 'border-red-400 bg-red-50'
                  : 'border-[#e7dfd1] bg-[#faf7f2] focus:border-[#e05a47]'
              }`}
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-600">
              {locale === 'mn' ? 'Байгууллагын нэр' : 'Organization Name'}
            </label>
            <input
              type="text"
              value={value.orgName}
              onChange={(e) => onChange({ ...value, orgName: e.target.value })}
              placeholder={locale === 'mn' ? 'ХХК нэр' : 'Company LLC'}
              className="mt-1 w-full rounded-xl border border-[#e7dfd1] bg-[#faf7f2] px-3 py-2 text-xs outline-none focus:border-[#e05a47]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
