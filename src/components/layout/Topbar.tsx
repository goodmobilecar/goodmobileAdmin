import { Bell, ChevronRight, LogOut, Menu, Moon, Sun, ExternalLink } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';

const titles: Record<string, string> = {
  '/dashboard': '대시보드',
  '/leads': '문의 내역',
  '/members': '담당자 관리',
  '/capital-partners': '캐피탈사 관리',
  '/stats': '상세 통계',
};

export function Topbar({ onOpenSidebar }: { onOpenSidebar: () => void }) {
  const location = useLocation();
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  const title = titles[location.pathname] ?? '굿모빌카 어드민';

  return (
    <header className="flex items-center justify-between border-b border-line bg-white px-4 py-3 sm:px-5 lg:px-8 lg:py-4">
      <div className="flex min-w-0 items-center gap-3 text-[14px] text-slate-500">
        <button
          onClick={onOpenSidebar}
          className="flex h-10 w-10 items-center justify-center rounded-[14px] border border-line text-slate-600 lg:hidden"
          aria-label="메뉴 열기"
        >
          <Menu size={18} />
        </button>
        <div className="hidden items-center gap-3 sm:flex">
          <span>관리자 메뉴</span>
          <ChevronRight size={16} />
        </div>
        <span className="truncate font-semibold text-ink">{title}</span>
      </div>

      <div className="flex items-center gap-2">
        <button className="hidden h-10 items-center gap-2 rounded-[16px] border border-line px-4 text-sm font-medium text-slate-700 xl:inline-flex">
          <ExternalLink size={16} />
          웹사이트 바로가기
        </button>
        <button className="hidden h-10 w-10 items-center justify-center rounded-[16px] border border-line text-slate-500 sm:flex">
          <Sun size={16} />
        </button>
        <button className="hidden h-10 w-10 items-center justify-center rounded-[16px] border border-line text-slate-500 sm:flex">
          <Moon size={16} />
        </button>
        <button className="hidden h-10 w-10 items-center justify-center rounded-[16px] border border-line text-slate-500 sm:flex">
          <Bell size={16} />
        </button>
        <button
          onClick={() => {
            logout();
            navigate('/login');
          }}
          className="flex h-10 w-10 items-center justify-center rounded-[16px] border border-line text-slate-500"
        >
          <LogOut size={16} />
        </button>
      </div>
    </header>
  );
}
