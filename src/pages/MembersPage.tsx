import { Search } from 'lucide-react';
import { members } from '../mocks/data';
import { SectionCard } from '../components/ui/SectionCard';

export function MembersPage() {
  return (
    <SectionCard
      title="담당자 관리"
      subtitle="순번, 라이브 수신, 필수 수신 여부를 실무 흐름에 맞게 관리합니다."
      action={
        <button className="inline-flex h-10 w-full items-center justify-center rounded-[16px] bg-slate-900 px-4 text-sm font-semibold text-white sm:w-auto">
          멤버 생성
        </button>
      }
    >
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <label className="relative min-w-[260px] flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            placeholder="이름, 직급, 연락처, 이메일 검색"
            className="h-11 w-full rounded-[16px] border border-line bg-slate-50 py-3 pl-11 pr-4 text-[15px] outline-none transition focus:border-accent focus:bg-white"
          />
        </label>
        <select className="h-11 rounded-[16px] border border-line bg-white px-4 text-sm text-slate-600">
          <option>전체 상태</option>
          <option>라이브 ON</option>
          <option>라이브 OFF</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-[22px] border border-line">
        <div className="overflow-x-auto">
        <table className="min-w-[860px] bg-white">
          <thead className="bg-slate-50 text-left text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
            <tr>
              {['순번', '이름', '직급', '연락처', '이메일', '필수 수신', '라이브', '관리'].map((head) => (
                <th key={head} className="px-4 py-3.5">
                  {head}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member.id} className="border-t border-line text-[14px]">
                <td className="px-4 py-3.5">
                  <div className="inline-flex min-w-[46px] items-center justify-center rounded-[14px] bg-slate-100 px-3 py-2 font-semibold text-ink">
                    {member.orderPriority}
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  <div className="font-medium text-ink">{member.name}</div>
                  {member.isMustReceive ? (
                    <div className="mt-1 text-[12px] font-medium text-brand">필수 수신</div>
                  ) : null}
                </td>
                <td className="px-4 py-3.5 text-slate-600">{member.title}</td>
                <td className="px-4 py-3.5 text-slate-600">{member.phone}</td>
                <td className="px-4 py-3.5 text-slate-600">{member.email}</td>
                <td className="px-4 py-3.5">
                  <Toggle enabled={member.isMustReceive} />
                </td>
                <td className="px-4 py-3.5">
                  <Toggle enabled={member.isLive} />
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex gap-2">
                    <button className="rounded-[14px] border border-line px-3 py-2 text-[13px] font-medium text-slate-600">
                      수정
                    </button>
                    <button className="rounded-[14px] border border-line px-3 py-2 text-[13px] font-medium text-slate-600">
                      순번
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

function Toggle({ enabled }: { enabled: boolean }) {
  return (
    <div
      className={`flex h-7 w-12 items-center rounded-full p-1 transition ${
        enabled ? 'bg-slate-900' : 'bg-slate-200'
      }`}
    >
      <div className={`h-5 w-5 rounded-full bg-white transition ${enabled ? 'translate-x-5' : ''}`} />
    </div>
  );
}
