import { BarChart3, FileText, MousePointerClick, Users } from 'lucide-react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  BarChart,
  Bar,
} from 'recharts';
import { dailyMetrics } from '../mocks/data';
import { SectionCard } from '../components/ui/SectionCard';
import { StatCard } from '../components/ui/StatCard';

export function DashboardPage() {
  const today = dailyMetrics[dailyMetrics.length - 1];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[20px] font-semibold tracking-[-0.02em] text-ink sm:text-[22px]">운영 대시보드</h1>
        <p className="mt-2 text-[14px] text-slate-500 sm:text-[15px]">오늘 수치와 최근 30일 유입 흐름을 빠르게 확인합니다.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="TODAY"
          value="2026.04.24 (금)"
          icon={<BarChart3 size={18} />}
          valueClassName="whitespace-nowrap text-[16px] tracking-[-0.03em]"
        />
        <StatCard label="방문자 수" value={`${today.visitors}`} icon={<Users size={18} />} />
        <StatCard label="페이지뷰" value={`${today.pageviews}`} icon={<MousePointerClick size={18} />} />
        <StatCard label="전환 수" value={`${today.conversions}`} icon={<FileText size={18} />} />
      </div>

      <SectionCard title="페이지뷰 / 방문자수" subtitle="최근 30일 흐름">
        <div className="h-[280px] sm:h-[330px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dailyMetrics} margin={{ top: 10, right: 6, left: -16, bottom: 0 }}>
              <CartesianGrid stroke="#edf1f6" vertical={false} />
              <XAxis dataKey="date" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="pageviews" stroke="#ff8a3d" strokeWidth={2.2} dot={false} name="페이지뷰" />
              <Line type="monotone" dataKey="visitors" stroke="#7a8cff" strokeWidth={2.2} dot={false} name="방문자 수" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </SectionCard>

      <div className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <SectionCard title="광고 매체별 유입수" subtitle="당근 / 메타 / 구글">
          <div className="h-[260px] sm:h-[290px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyMetrics} margin={{ top: 10, right: 6, left: -16, bottom: 0 }}>
                <CartesianGrid stroke="#edf1f6" vertical={false} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="google" stackId="a" fill="#77b7ff" name="구글" radius={[6, 6, 0, 0]} />
                <Bar dataKey="karrot" stackId="a" fill="#ff944d" name="당근" radius={[6, 6, 0, 0]} />
                <Bar dataKey="meta" stackId="a" fill="#6d82ff" name="메타" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="네트워크별 유입수" subtitle="최근 30일 요약">
          <div className="space-y-3">
            {[
              ['당근', '93.4%', '13,266건'],
              ['메타', '5.9%', '836건'],
              ['북마크', '0.7%', '94건'],
              ['일반 접속', '0%', '2건'],
              ['구글(검색)', '0%', '1건'],
            ].map(([label, ratio, count]) => (
              <div key={label} className="flex items-center justify-between rounded-[18px] bg-slate-50 px-4 py-3">
                <div>
                  <p className="font-medium text-ink">{label}</p>
                  <p className="mt-1 text-sm text-slate-400">{ratio}</p>
                </div>
                <p className="text-sm font-semibold text-slate-600">{count}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
