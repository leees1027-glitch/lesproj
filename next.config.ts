/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*', // /api로 시작하는 모든 요청을
        destination: 'http://localhost:8080/api/:path*', // 8080 포트로 전달
      },
    ];
  },
};

export default nextConfig;