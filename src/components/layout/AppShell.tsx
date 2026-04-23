import { useState, type PropsWithChildren } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

export function AppShell({ children }: PropsWithChildren) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface text-ink lg:flex">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="min-w-0 flex-1">
        <Topbar onOpenSidebar={() => setIsSidebarOpen(true)} />
        <main className="px-4 py-4 sm:px-5 sm:py-5 lg:px-8 lg:py-7">{children}</main>
        <footer className="px-4 pb-6 pt-1 text-xs text-slate-400 sm:px-5 lg:px-8 lg:pb-7 lg:text-sm">
          Goodmobilcar Admin Demo Frontend
        </footer>
      </div>
    </div>
  );
}
