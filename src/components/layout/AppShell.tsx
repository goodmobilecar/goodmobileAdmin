import type { PropsWithChildren } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

export function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="flex min-h-screen bg-surface text-ink">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <Topbar />
        <main className="px-8 py-7">{children}</main>
        <footer className="px-8 pb-7 pt-1 text-sm text-slate-400">
          Goodmobilcar Admin Demo Frontend · API 연결 전 목업 상태
        </footer>
      </div>
    </div>
  );
}
