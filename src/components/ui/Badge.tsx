import clsx from 'clsx';
import type { LeadStatus } from '../../types';

const statusMap: Record<LeadStatus, string> = {
  NEW: 'bg-amber-50 text-amber-700 ring-amber-200',
  CONTACTED: 'bg-blue-50 text-blue-700 ring-blue-200',
  CONVERTED: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  REJECTED: 'bg-slate-100 text-slate-600 ring-slate-200',
};

const labelMap: Record<LeadStatus, string> = {
  NEW: '신규',
  CONTACTED: '상담 중',
  CONVERTED: '계약 완료',
  REJECTED: '이탈',
};

export function StatusBadge({ status }: { status: LeadStatus }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset',
        statusMap[status],
      )}
    >
      {labelMap[status]}
    </span>
  );
}
