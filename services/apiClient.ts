// 환경변수에서 가져오되, 없으면 기본값 사용
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export const request = async (url: string, options: RequestInit = {}) => {
  // URL이 /로 시작하지 않을 경우를 대비해 처리
  const targetUrl = url.startsWith('/') ? url : `/${url}`;
  
  const res = await fetch(`${API_BASE_URL}/api${targetUrl}`, {
    ...options,
    credentials: 'include', // 🍪 쿠키 전송의 핵심!
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  // 서버 응답이 JSON이 아닐 경우 대비
  const result = await res.json().catch(() => ({ cd: "500", msg: "서버 응답 오류" }));
  
  // 401(만료) 시 자동 재발급 로직 (나중에 여기에 구현)
  if (result.cd === "401" && url !== '/login') {
     console.log("토큰 만료! 재발급 프로세스 필요");
  }

  return result;
};