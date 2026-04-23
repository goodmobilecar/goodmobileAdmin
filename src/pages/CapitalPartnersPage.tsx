import { capitalPartners } from '../mocks/data';
import { SectionCard } from '../components/ui/SectionCard';

export function CapitalPartnersPage() {
  return (
    <SectionCard
      title="캐피탈사 관리"
      subtitle="랜딩페이지와 개인정보처리방침에 노출되는 캐피탈사 목록을 관리합니다."
      action={
        <button className="inline-flex h-10 w-full items-center justify-center rounded-[16px] bg-slate-900 px-4 text-sm font-semibold text-white sm:w-auto">
          캐피탈사 추가
        </button>
      }
    >
      <div className="overflow-hidden rounded-[22px] border border-line">
        <div className="overflow-x-auto">
        <table className="min-w-[760px] bg-white">
          <thead className="bg-slate-50 text-left text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
            <tr>
              {['순번', '캐피탈사명', '상태', '로고 경로', '관리'].map((head) => (
                <th key={head} className="px-4 py-3.5">
                  {head}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {capitalPartners.map((partner) => (
              <tr key={partner.id} className="border-t border-line text-[14px]">
                <td className="px-4 py-3.5">
                  <div className="inline-flex min-w-[46px] items-center justify-center rounded-[14px] bg-slate-100 px-3 py-2 font-semibold text-ink">
                    {partner.displayOrder}
                  </div>
                </td>
                <td className="px-4 py-3.5 font-medium text-ink">{partner.name}</td>
                <td className="px-4 py-3.5">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-[12px] font-semibold ${
                      partner.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {partner.isActive ? '활성' : '비활성'}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-slate-500">{partner.logoUrl}</td>
                <td className="px-4 py-3.5">
                  <div className="flex gap-2">
                    <button className="rounded-[14px] border border-line px-3 py-2 text-[13px] font-medium text-slate-600">
                      수정
                    </button>
                    <button className="rounded-[14px] border border-rose-200 px-3 py-2 text-[13px] font-medium text-rose-500">
                      비활성화
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </SectionCard>
  );
}
