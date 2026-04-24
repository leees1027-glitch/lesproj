'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useLoginMutation } from '@/hooks/useAuthMutation';

export default function LoginPage() {
  const [userId, setUserId] = useState('');
  const [userPw, setUserPw] = useState('');
    // 훅에서 mutation 객체를 가져옵니다.
  const { mutate: loginRequest, isPending } = useLoginMutation();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 유효성 검사 (기본적인 것만)
    if (!userId || !userPw) return;

    // Mutation 실행
    loginRequest({ userId, userPw });
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="w-full max-w-[400px] space-y-8">
        
        {/* 상단 로고 및 타이틀 */}
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            반가워요! <br />
            <span className="text-blue-600">EnterpriseApp</span> 입니다.
          </h1>
          <p className="mt-3 text-sm text-gray-500">
            서비스 이용을 위해 로그인이 필요합니다.
          </p>
        </div>

        {/* 로그인 폼 */}
        <form onSubmit={handleLogin} className="mt-8 space-y-4">
          <input
            type="text"
            placeholder="아이디"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            disabled={isPending}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
          />
          <input
            type="password"
            placeholder="비밀번호"
            value={userPw}
            onChange={(e) => setUserPw(e.target.value)}
            disabled={isPending}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
          />

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-xl bg-gray-900 py-4 font-semibold text-white transition-all hover:bg-gray-800 active:scale-[0.98] disabled:bg-gray-400"
          >
            {isPending ? '로그인 중...' : '로그인'}
          </button>
        </form>

        {/* 하단 링크 (아이디/비번 찾기, 회원가입) */}
        <div className="flex items-center justify-center space-x-4 text-xs text-gray-400">
          <Link href="/find-id" className="hover:text-gray-600">아이디 찾기</Link>
          <span className="h-3 w-[1px] bg-gray-200" />
          <Link href="/find-pw" className="hover:text-gray-600">비밀번호 찾기</Link>
          <span className="h-3 w-[1px] bg-gray-200" />
          <Link href="/register" className="font-semibold text-gray-600 hover:text-blue-600">회원가입</Link>
        </div>

        {/* 구분선 */}
        <div className="relative my-10">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-100"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-2 text-gray-400">또는 간편 로그인</span>
          </div>
        </div>

        {/* 소셜 로그인 영역 */}
        <div className="space-y-3">
          {/* 카카오 로그인 버튼 - 카카오 브랜드 가이드 준수 컬러 */}
          <button
            type="button"
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#FEE500] py-4 text-sm font-semibold text-[#191919] transition-all hover:bg-[#FADA0A] active:scale-[0.98]"
          >
            {/* 카카오 아이콘 (단순화) */}
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3C6.477 3 2 6.48 2 10.791c0 2.742 1.812 5.154 4.54 6.559-.178.608-.646 2.197-.738 2.556-.115.44.15.434.312.327.13-.086 2.03-1.374 2.846-1.929.369.051.747.078 1.134.078 5.523 0 10-3.48 10-7.791S17.523 3 12 3z" />
            </svg>
            카카오로 시작하기
          </button>

          {/* 추가 소셜 버튼 (필요시) */}
          <button
            type="button"
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white py-4 text-sm font-semibold text-gray-700 transition-all hover:bg-gray-50 active:scale-[0.98]"
          >
            다른 계정으로 로그인
          </button>
        </div>
      </div>
    </div>
  );
}