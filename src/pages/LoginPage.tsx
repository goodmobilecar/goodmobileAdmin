import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login as loginApi } from '../api/auth';
import { useAuthStore } from '../stores/authStore';

export function LoginPage() {
  const navigate = useNavigate();
  const setSession = useAuthStore((state) => state.setSession);
  const [email, setEmail] = useState('super@demo.test');
  const [password, setPassword] = useState('demo1234!');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await loginApi({ email, password });
      setSession({
        user: {
          ...response.admin,
          title:
            response.admin.role === 'SUPER_ADMIN'
              ? '최고 관리자'
              : response.admin.role === 'ADMIN'
                ? '관리자'
                : '조회 전용',
        },
        accessToken: response.accessToken,
      });
      navigate('/dashboard');
    } catch (apiError) {
      setError(apiError instanceof Error ? apiError.message : '로그인에 실패했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid min-h-screen bg-[linear-gradient(180deg,_#f7f8fc_0%,_#eef2f8_100%)] p-4 sm:p-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="hidden flex-col justify-between rounded-[28px] border border-slate-800 bg-slate-900 p-9 text-white shadow-soft lg:flex">
        <div>
          <div className="inline-flex rounded-full bg-white/8 px-4 py-2 text-sm font-medium text-orange-200">
            굿모빌카 관리자 시스템
          </div>
          <h1 className="mt-6 max-w-lg text-[34px] font-semibold leading-[1.25] tracking-[-0.03em]">
            문의 접수부터
            <br />
            담당자 운영까지 한 화면에서 관리합니다
          </h1>
          <p className="mt-4 max-w-md text-[15px] leading-7 text-slate-300">
            문의 내역, 담당자 순번, 캐피탈사 목록, 채널별 유입 통계를 운영 목적에 맞게 정리한 관리자 콘솔입니다.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            ['JWT 로그인', '권한별 접근 제어'],
            ['문의 상세 관리', '상태 변경과 메모'],
            ['담당자 순번', '라이브/필수 수신'],
            ['채널 통계', '당근·메타 중심 추적'],
          ].map(([title, desc]) => (
            <div key={title} className="rounded-[20px] border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-semibold text-white">{title}</p>
              <p className="mt-2 text-[13px] leading-6 text-slate-300">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center">
        <form onSubmit={onSubmit} className="w-full max-w-md rounded-[24px] border border-white/80 bg-white p-5 shadow-soft sm:rounded-[28px] sm:p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">Admin Login</p>
            <h2 className="mt-3 text-[26px] font-semibold tracking-[-0.03em] text-ink sm:text-[30px]">관리자 로그인</h2>
            <p className="mt-2 text-[14px] leading-6 text-slate-500 sm:text-[15px]">
              JWT 기반 인증으로 관리자만 문의 운영 화면에 접근할 수 있습니다.
            </p>
          </div>

          <div className="mt-8 space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">이메일</span>
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="h-12 w-full rounded-[16px] border border-line bg-slate-50 px-4 outline-none ring-0 transition focus:border-accent focus:bg-white"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">비밀번호</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="h-12 w-full rounded-[16px] border border-line bg-slate-50 px-4 outline-none ring-0 transition focus:border-accent focus:bg-white"
              />
            </label>
          </div>

          {error ? <p className="mt-4 text-sm text-rose-500">{error}</p> : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-8 h-12 w-full rounded-[16px] bg-slate-900 px-4 font-semibold text-white transition hover:bg-slate-800"
          >
            {isSubmitting ? '로그인 중...' : '로그인'}
          </button>
        </form>
      </div>
    </div>
  );
}
