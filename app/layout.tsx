import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/common/Header';
import GlobalModal from '@/components/common/GlobalModal';
import QueryProvider from '@/providers/QueryProvider';
import { Toaster } from 'sonner'; // '머시기프로바이더' 대용: 알림 시스템

export const metadata: Metadata = {
  title: 'Enterprise Framework',
  description: '대기업 수준의 프론트엔드 설계',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="antialiased">
        <QueryProvider>
          {/* 공통 헤더 (PC/M 반응형) */}
          <Header />
          
          {/* 메인 컨텐츠 영역 (헤더 높이만큼 패딩 확보) */}
          <main className="min-h-screen bg-gray-50 pt-16">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
              {children}
            </div>
          </main>

          {/* 공통 모달 시스템 */}
          <GlobalModal />

          {/* 토스트 알림 (머시기프로바이더 추천: 전역 알림) */}
          <Toaster position="top-center" richColors />
        </QueryProvider>
      </body>
    </html>
  );
}