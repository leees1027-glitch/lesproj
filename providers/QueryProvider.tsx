'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'; // 추가ㄴ
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';

export default function QueryProvider({ children }: { children: React.ReactNode }) {

  const pathname = usePathname();
  const router = useRouter();
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000, // 1분간은 신선한 데이터로 간주
        retry: 1, // 실패 시 1번만 재시도
      },
    },
  }));

  useEffect(() => {
    // 로그인 베이스 페이지 패턴 정의 (예: /mypage, /admin 등)
    const protectedPatterns = ['/mypage', '/dashboard', '/settings'];
    const isProtectedRoute = protectedPatterns.some(pattern => pathname.startsWith(pattern));

    if (isProtectedRoute && !isLoggedIn) {
      // 로그인이 필요한데 안 되어 있다면 경고 후 로그인 페이지 이동
      alert('로그인이 필요한 서비스입니다.');
      router.push('/login');
    }
  }, [pathname, isLoggedIn, router]);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
{/* 개발 중에만 화면 오른쪽 하단에 나타나는 쿼리 상태 확인 도구 */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}