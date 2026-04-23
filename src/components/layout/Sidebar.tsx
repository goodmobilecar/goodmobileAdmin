import { BarChart3, Building2, FileText, LayoutDashboard, Users2 } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';

const menus = [
  { to: '/dashboard', label: '대시보드', icon: LayoutDashboard },
  { to: '/leads', label: '문의 내역', icon: FileText },
  { to: '/members', label: '담당자 관리', icon: Users2 },
  { to: '/capital-partners', label: '캐피탈사', icon: Building2 },
  { to: '/stats', label: '통계 보기', icon: BarChart3 },
];

export function Sidebar() {
  const user = useAuthStore((state) => state.user);

  return (
    <aside className="flex h-screen w-[258px] flex-col border-r border-line bg-white">
      <div className="border-b border-line px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-[18px] bg-brand text-base font-bold text-white">
            G
          </div>
          <div>
            <p className="text-[17px] font-semibold leading-none text-ink">굿모빌카</p>
            <p className="mt-1 text-sm text-slate-500">관리자 페이지</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1.5 px-4 py-5">
        {menus.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-[16px] px-4 py-3 text-[15px] font-medium transition ${
                isActive
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-ink'
              }`
            }
          >
            <Icon size={17} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-line px-4 py-4">
        <div className="rounded-[18px] bg-slate-50 px-4 py-3">
          <p className="text-sm font-semibold text-ink">{user?.name}</p>
          <p className="mt-1 text-xs text-slate-500">
            {user?.title ? `${user.title} · ` : ''}
            {user?.role}
          </p>
        </div>
      </div>
    </aside>
  );
}
