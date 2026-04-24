'use client';

import { useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { authService } from '@/services/authService';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    userId: '',
    userNm: '',
    userPw: '',
    confirmPw: '',
    birth: '',
    phoneNum: '',
  });

  // 전화번호 자동 하이픈 로직
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    let formatted = value;
    if (value.length > 3 && value.length <= 7) {
      formatted = `${value.slice(0, 3)}-${value.slice(3)}`;
    } else if (value.length > 7) {
      formatted = `${value.slice(0, 3)}-${value.slice(3, 7)}-${value.slice(7, 11)}`;
    }
    setFormData({ ...formData, phoneNum: formatted });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.userPw !== formData.confirmPw) {
      return toast.error('비밀번호가 일치하지 않습니다.');
    }

    try {
      // authService를 통해 백엔드로 데이터 전송
      const result = await authService.register(formData);
      if (result.cd === "200") {
        toast.success('회원가입이 완료되었습니다! 로그인해주세요.');
        router.push('/login');
      } else {
        toast.error(result.msg);
      }
    } catch (error: any) {
      toast.error(error.message || '가입 도중 오류가 발생했습니다.');
    }
  };

  return (
    <div className="flex min-h-[90vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-[450px] space-y-8 rounded-3xl bg-white p-10 shadow-xl border border-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">새로운 시작</h1>
          <p className="mt-2 text-sm text-gray-500">EnterpriseApp의 멤버가 되어보세요.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-400 ml-1">아이디</label>
            <input
              type="text"
              placeholder="아이디를 입력하세요"
              className="w-full rounded-xl border border-gray-100 bg-gray-50 px-4 py-3.5 text-sm outline-none transition-all focus:border-blue-500 focus:bg-white"
              value={formData.userId}
              onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-400 ml-1">이름</label>
            <input
              type="text"
              placeholder="실명을 입력하세요"
              className="w-full rounded-xl border border-gray-100 bg-gray-50 px-4 py-3.5 text-sm outline-none transition-all focus:border-blue-500 focus:bg-white"
              value={formData.userNm}
              onChange={(e) => setFormData({ ...formData, userNm: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              type="password"
              placeholder="비밀번호"
              className="w-full rounded-xl border border-gray-100 bg-gray-50 px-4 py-3.5 text-sm outline-none transition-all focus:border-blue-500"
              value={formData.userPw}
              onChange={(e) => setFormData({ ...formData, userPw: e.target.value })}
              required
            />
            <input
              type="password"
              placeholder="비밀번호 확인"
              className="w-full rounded-xl border border-gray-100 bg-gray-50 px-4 py-3.5 text-sm outline-none transition-all focus:border-blue-500"
              value={formData.confirmPw}
              onChange={(e) => setFormData({ ...formData, confirmPw: e.target.value })}
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-400 ml-1">전화번호</label>
            <input
              type="text"
              placeholder="010-0000-0000"
              className="w-full rounded-xl border border-gray-100 bg-gray-50 px-4 py-3.5 text-sm outline-none transition-all focus:border-blue-500"
              value={formData.phoneNum}
              onChange={handlePhoneChange}
              required
            />
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-xl bg-blue-600 py-4 font-bold text-white shadow-lg transition-all hover:bg-blue-700 active:scale-[0.98]"
          >
            가입 완료하기
          </button>
        </form>

        <div className="text-center text-sm text-gray-500">
          이미 계정이 있으신가요? <Link href="/login" className="font-bold text-blue-600 hover:underline">로그인</Link>
        </div>
      </div>
    </div>
  );
}