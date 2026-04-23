import { dailyMetrics } from '../mocks/data';
import { SectionCard } from '../components/ui/SectionCard';

export function StatsPage() {
  const totals = dailyMetrics.reduce(
    (acc, item) => {
      acc.visitors += item.visitors;
      acc.pageviews += item.pageviews;
      acc.conversions += item.conversions;
      return acc;
    },
    { visitors: 0, pageviews: 0, conversions: 0 },
  );

  return (
    <div className="space-y-5">
      <SectionCard title="상세 통계" subtitle="운영 판단에 필요한 핵심 수치만 우선 노출합니다.">
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          <SummaryBox label="누적 방문자" value={totals.visitors.toLocaleString()} />
          <SummaryBox label="누적 페이지뷰" value={totals.pageviews.toLocaleString()} />
          <SummaryBox label="누적 전환" value={totals.conversions.toLocaleString()} />
        </div>
      </SectionCard>

      <SectionCard title="키워드별 유입수" subtitle="현재는 광고대행사 분석 기준으로 데이터 없음 상태를 반영합니다.">
        <div className="rounded-[20px] border border-dashed border-line bg-slate-50 px-6 py-10 text-center text-sm text-slate-400">
          집계된 데이터가 없습니다.
        </div>
      </SectionCard>
    </div>
  );
}

function SummaryBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[20px] border border-line bg-slate-50 px-4 py-4 sm:px-5">
      <p className="text-[13px] font-medium text-slate-500">{label}</p>
      <p className="mt-3 text-[24px] font-semibold tracking-[-0.03em] text-ink sm:text-[28px]">{value}</p>
    </div>
  );
}
