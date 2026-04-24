import { useMutation } from '@tanstack/react-query';
import { authService, LoginRequest, LoginResponse } from '@/services/authService';
import { useAuthStore } from '@/store/useAuthStore';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

/**
 * 로그인 로직을 담당하는 커스텀 훅 (Mutation)
 */
export const useLoginMutation = () => {
  const router = useRouter();
  const { login } = useAuthStore(); // Zustand의 login 함수

  return useMutation({
    // 1. API 호출 함수 연결
    mutationFn: (data: LoginRequest) => authService.login(data),

    // 2. 성공 시 처리
    onSuccess: (data: LoginResponse) => {
      // 전역 상태(Zustand)에 유저 정보 저장
      login({ name: data.name, email: data.email });
      
      // 브라우저 쿠키나 로컬스토리지에 토큰 저장 (필요 시)
      // document.cookie = `accessToken=${data.accessToken}; path=/`;

      toast.success(`${data.name}님, 환영합니다!`);
      
      // 메인 페이지로 리다이렉트
      router.push('/');
      router.refresh(); // 헤더 상태 갱신을 위해 리프레시
    },

    // 3. 실패 시 처리
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
};