import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface p-6">
      <div className="rounded-[32px] border border-line bg-white p-10 text-center shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">404</p>
        <h1 className="mt-4 text-3xl font-semibold text-ink">페이지를 찾을 수 없습니다</h1>
        <Link to="/dashboard" className="mt-6 inline-flex rounded-2xl bg-slate-900 px-5 py-3 text-white">
          대시보드로 이동
        </Link>
      </div>
    </div>
  );
}
