'use client';

import { useAuthStore } from '@/store/useAuthStore';
import { toast } from 'sonner';

export default function MyPage() {
  const { user, logout } = useAuthStore();

  // 활동 요약 가짜 데이터
  const stats = [
    { label: '작성 게시글', value: '12', color: 'text-blue-600' },
    { label: '작성 댓글', value: '48', color: 'text-emerald-600' },
    { label: '포인트', value: '1,250P', color: 'text-amber-600' },
  ];

  const handleUpdateProfile = () => {
    toast.info('프로필 수정 기능은 준비 중입니다.');
  };

  return (
    <div className="mx-auto max-w-4xl py-10 px-4">
      {/* 1. 상단 프로필 섹션 */}
      <section className="mb-8 rounded-3xl bg-white p-8 shadow-sm border border-gray-100">
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* 프로필 이미지 (이니셜) */}
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-3xl font-bold text-white shadow-lg">
            {user?.userNm?.substring(0, 1) || 'U'}
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold text-gray-900">{user?.userNm || '사용자'}님</h2>
            <p className="mt-1 text-gray-500">{user?.userId || 'guest@enterprise.com'}</p>
            <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-2">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">Premium Member</span>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">Developer</span>
            </div>
          </div>

          <button 
            onClick={handleUpdateProfile}
            className="rounded-xl border border-gray-200 px-6 py-2.5 text-sm font-semibold text-gray-700 transition-all hover:bg-gray-50 active:scale-95"
          >
            프로필 수정
          </button>
        </div>
      </section>

      {/* 2. 활동 요약 그리드 */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 text-center transition-all hover:shadow-md">
            <p className="text-sm font-medium text-gray-500">{stat.label}</p>
            <p className={`mt-2 text-2xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* 3. 상세 메뉴 리스트 */}
      <section className="rounded-3xl bg-white shadow-sm border border-gray-100 overflow-hidden">
        <div className="border-b border-gray-50 p-6">
          <h3 className="text-lg font-bold text-gray-900">계정 설정</h3>
        </div>
        
        <div className="divide-y divide-gray-50">
          <MenuLink title="비밀번호 변경" description="보안을 위해 주기적으로 변경해 주세요." />
          <MenuLink title="알림 설정" description="이메일 및 푸시 알림 수신 여부를 관리합니다." />
          <MenuLink title="연동된 계정" description="카카오, 구글 등 소셜 계정 연동 현황입니다." />
          
          <button 
            onClick={() => {
              logout();
              toast.success('로그아웃 되었습니다.');
            }}
            className="flex w-full items-center justify-between p-6 text-left transition-all hover:bg-red-50 group"
          >
            <div>
              <p className="text-base font-semibold text-red-500 group-hover:text-red-600">로그아웃</p>
              <p className="text-sm text-gray-400">현재 기기에서 안전하게 로그아웃합니다.</p>
            </div>
            <span className="text-red-400">→</span>
          </button>
        </div>
      </section>
    </div>
  );
}

// 메뉴 아이템 컴포넌트
function MenuLink({ title, description }: { title: string; description: string }) {
  return (
    <button className="flex w-full items-center justify-between p-6 text-left transition-all hover:bg-gray-50">
      <div>
        <p className="text-base font-semibold text-gray-900">{title}</p>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      <span className="text-gray-300">
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </span>
    </button>
  );
}