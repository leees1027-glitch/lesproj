'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useAuthStore } from '@/store/useAuthStore'; // 아까 만든 Zustand 스토어

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Zustand에서 로그인 상태와 사용자 정보를 가져옵니다.
  const { isLoggedIn, user, logout } = useAuthStore();

  return (
    <header className="fixed top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* 1. 왼쪽: 로고 */}
          <Link href="/" className="text-xl font-bold tracking-tighter text-blue-600">
            Enterprise<span className="text-gray-900">App</span>
          </Link>

          {/* 2. 중앙/우측: PC 메뉴 (태블릿 이상에서만 보임) */}
          <nav className="hidden items-center space-x-8 md:flex">
            <Link href="/services" className="text-sm font-medium text-gray-600 hover:text-blue-600">서비스</Link>
            <Link href="/board" className="text-sm font-medium text-gray-600 hover:text-blue-600">게시판</Link>
            
            {/* PC 로그인 상태별 분기 */}
            {isLoggedIn ? (
              <div className="flex items-center space-x-4 border-l pl-4">
                <Link href="/mypage" className="text-sm font-medium text-gray-600 hover:text-blue-600">마이페이지</Link>
                <span className="text-sm text-gray-400">
                  <strong className="font-semibold text-gray-900">{user?.name || '사용자'}</strong>님
                </span>
                <button 
                  onClick={logout}
                  className="text-sm font-medium text-red-500 hover:text-red-600"
                >
                  로그아웃
                </button>
              </div>
            ) : (
              <Link 
                href="/login" 
                className="rounded-full bg-blue-600 px-5 py-2 text-sm font-medium text-white transition-all hover:bg-blue-700"
              >
                로그인
              </Link>
            )}
          </nav>

          {/* 3. 모바일 우측 버튼 영역 (로그인 | 햄버거) */}
          <div className="flex items-center space-x-2 md:hidden">
            {!isLoggedIn && (
              <Link 
                href="/login" 
                className="px-3 py-2 text-sm font-bold text-gray-900"
              >
                로그인
              </Link>
            )}
            
            {/* 구분선 (로그인 안했을 때만 표시) */}
            {!isLoggedIn && <div className="h-4 w-[1px] bg-gray-300" />}

            {/* 햄버거 메뉴 아이콘 (3줄줄) */}
            <button 
              className="p-2 text-gray-600 focus:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg 
                className="h-6 w-6" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* 모바일 전체 화면 메뉴 (오버레이 스타일) */}
      {isMobileMenuOpen && (
        <div className="absolute inset-x-0 top-16 z-50 bg-white p-6 shadow-xl animate-fade-in-down md:hidden">
          <nav className="flex flex-col space-y-4">
            <Link href="/services" className="text-lg font-semibold" onClick={() => setIsMobileMenuOpen(false)}>서비스 소개</Link>
            <Link href="/board" className="text-lg font-semibold" onClick={() => setIsMobileMenuOpen(false)}>자유게시판</Link>
            {isLoggedIn ? (
              <>
                <Link href="/mypage" className="text-lg font-semibold" onClick={() => setIsMobileMenuOpen(false)}>마이페이지</Link>
                <div className="h-[1px] bg-gray-100" />
                <button onClick={() => { logout(); setIsMobileMenuOpen(false); }} className="text-left text-lg font-semibold text-red-500">
                  로그아웃
                </button>
              </>
            ) : (
              <Link href="/login" className="text-lg font-semibold text-blue-600" onClick={() => setIsMobileMenuOpen(false)}>로그인 하러가기</Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}