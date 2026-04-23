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
    <div className="rounded-[24px] border border-line bg-white px-5 py-4 shadow-soft">
      <div className="flex min-h-[98px] items-start gap-3">
        <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[16px] bg-slate-50 text-slate-600">
          {icon}
        </div>
        <div className="min-w-0">
          <p className="text-[13px] font-medium uppercase tracking-[0.04em] text-slate-400">{label}</p>
          <p className={`mt-2 text-[18px] font-semibold leading-[1.3] text-ink ${valueClassName ?? ''}`}>{value}</p>
        </div>
      </div>
      {hint ? <p className="mt-3 text-sm text-slate-400">{hint}</p> : null}
    </div>
  );
}
