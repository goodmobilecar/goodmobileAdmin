import type { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value: string;
  icon: ReactNode;
  hint?: string;
  valueClassName?: string;
}

export function StatCard({ label, value, icon, hint, valueClassName }: StatCardProps) {
  return (
    <div className="rounded-[20px] border border-line bg-white px-4 py-4 shadow-soft sm:rounded-[24px] sm:px-5">
      <div className="flex min-h-[88px] items-start gap-3 sm:min-h-[98px]">
        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[14px] bg-slate-50 text-slate-600 sm:h-10 sm:w-10 sm:rounded-[16px]">
          {icon}
        </div>
        <div className="min-w-0">
          <p className="text-[13px] font-medium uppercase tracking-[0.04em] text-slate-400">{label}</p>
          <p className={`mt-2 text-[17px] font-semibold leading-[1.3] text-ink sm:text-[18px] ${valueClassName ?? ''}`}>{value}</p>
        </div>
      </div>
      {hint ? <p className="mt-3 text-sm text-slate-400">{hint}</p> : null}
    </div>
  );
}
