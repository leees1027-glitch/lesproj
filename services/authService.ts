import { request } from './apiClient';

/**
 * 인증 관련 타입 정의
 */
export interface LoginRequest {
  userId: string;
  userPw: string;
}

export interface LoginResponse {
  accessToken: string;
  name: string;
  email: string;
}

// ✅ 회원가입 요청 타입 추가
export interface RegisterRequest {
  userId: string;
  userNm: string;
  userPw: string;
  birth?: string;
  phoneNum: string;
}

// ✅ 공통 응답 규격 타입 (필요시)
export interface CommonResponse {
  cd: string;
  msg: string;
  data?: any;
}

export const authService = {
  // 로그인
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    const result = await request('/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (result.cd !== "200") {
      throw new Error(result.msg || '아이디 또는 비밀번호를 확인해주세요.');
    }

    return result.data;
  },

  // ✅ 추가: 회원가입 API 호출
  register: async (data: RegisterRequest): Promise<CommonResponse> => {
    const result = await request('/register', { // 백엔드 엔드포인트에 맞춰 수정 (/signup 등)
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    // 백엔드 공통 규격(cd, msg)에 따른 결과 반환
    return result; 
  },
};