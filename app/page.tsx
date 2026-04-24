'use client'; // 애니메이션 효과를 위해 클라이언트 컴포넌트로 선언

import Link from 'next/link';
import { toast } from 'sonner';

export default function Page() {
  
  // 가짜 데이터를 활용한 서비스 특징 배열
  const features = [
    {
      icon: '🚀',
      title: '압도적인 속도',
      description: 'Next.js와 TanStack Query로 구현한 초고속 데이터 로딩을 경험하세요.',
    },
    {
      icon: '🛡️',
      title: '강력한 보안',
      description: '대기업 기준의 엄격한 인증 시스템과 데이터 암호화로 안전하게 보호합니다.',
    },
    {
      icon: '🎨',
      title: '유연한 디자인',
      description: 'Tailwind CSS 기반의 무한한 확장성과 세련된 UI/UX를 제공합니다.',
    },
  ];

  return (
    <div className="flex flex-col items-center">
      
      {/* --------------------------------------------------------
         1. Hero Section (최상단 강조 영역)
         사용자의 시선을 사로잡고 서비스의 핵심 가치를 전달합니다.
      -------------------------------------------------------- */}
      <section className="w-full py-20 md:py-32 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          
          {/* 배지(Badge) - 트렌디한 디자인 요소 */}
          <div className="inline-flex items-center rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-600 ring-1 ring-inset ring-blue-700/10 mb-8 animate-fade-in-down">
            Version 1.0 출시 🎉
          </div>

          {/* 메인 타이틀 - 그라데이션 효과로 시선 집중 */}
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-gray-900 leading-tight animate-fade-in">
            차세대 엔터프라이즈 <br />
            <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">
              플랫폼의 시작
            </span>
          </h1>
          
          {/* 서브 타이틀 */}
          <p className="mt-8 text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-fade-in-up">
            React, Next.js, 그리고 대기업 수준의 아키텍처로 무장한 초고속 웹 애플리케이션입니다. 
            지금 바로 압도적인 퍼포먼스를 경험해 보세요.
          </p>
          
          {/* 버튼 영역 (CTA) */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-100">
            <Link 
              href="/login" 
              className="w-full sm:w-auto rounded-xl bg-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all hover:bg-blue-700 hover:scale-105 active:scale-95"
            >
              지금 시작하기
            </Link>
            <button 
              onClick={() => toast.info('데모 영상 준비 중입니다.')}
              className="w-full sm:w-auto rounded-xl bg-gray-100 px-8 py-4 text-lg font-semibold text-gray-900 transition-all hover:bg-gray-200"
            >
              데모 보기
            </button>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------
         2. Features Section (서비스 특징 영역)
         서비스의 장점을 카드 형태로 깔끔하게 보여줍니다.
      -------------------------------------------------------- */}
      <section className="w-full py-20 md:py-32 bg-gray-50/50 border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* 섹션 제목 */}
          <div className="text-center mb-16">
            <h2 className="text-base font-semibold text-blue-600">Why Choose Us?</h2>
            <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
              타협하지 않는 퍼포먼스
            </p>
          </div>

          {/* 특징 카드 그리드 (PC에서 3열) */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="relative flex flex-col items-start rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:shadow-lg hover:-translate-y-2"
              >
                {/* 아이콘 */}
                <div className="mb-6 rounded-xl bg-blue-50 p-3 text-3xl">
                  {feature.icon}
                </div>
                {/* 제목 */}
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                {/* 설명 */}
                <p className="text-gray-600 text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------
         3. CTA Section (마지막 행동 유도 영역)
         페이지 하단에서 사용자가 로그인하도록 유도합니다.
      -------------------------------------------------------- */}
      <section className="w-full py-20 bg-blue-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl font-extrabold md:text-4xl tracking-tight">
            지금 바로 엔터프라이즈급 서비스를 경험하세요.
          </h2>
          <p className="mt-6 text-xl text-blue-100 max-w-2xl mx-auto">
            망설이지 마세요. 최신 기술 스택으로 무장한 이 플랫폼은 여러분의 비즈니스를 한 단계 업그레이드시킬 것입니다.
          </p>
          <div className="mt-10 flex justify-center">
            <Link 
              href="/login" 
              className="rounded-xl bg-white px-8 py-4 text-lg font-semibold text-blue-600 shadow-md transition-all hover:bg-gray-50 active:scale-95"
            >
              로그인하고 시작하기 →
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}