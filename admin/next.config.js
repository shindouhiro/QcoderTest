/** @type {import('next').NextConfig} */
const nextConfig = {
  // 启用实验性功能
  experimental: {
    // 启用服务器组件中的fetch缓存
    serverComponentsExternalPackages: [],
  },
  
  // 重写规则，用于API代理
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:3001/api/:path*',
      },
    ];
  },
  
  // 重定向规则
  async redirects() {
    return [
      // 可以添加重定向规则
    ];
  },
  
  // 环境变量配置
  env: {
    CUSTOM_KEY: 'my-value',
  },
  
  // 图片域名配置，允许外部图片
  images: {
    domains: [
      'images.unsplash.com',
      'via.placeholder.com',
      'localhost',
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3001',
        pathname: '/**',
      },
    ],
  },
  
  // 开发服务器配置
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET, POST, PUT, DELETE, OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'Content-Type, Authorization' },
          { key: 'Access-Control-Allow-Credentials', value: 'true' },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
        ],
      },
    ];
  },
  
  // 开发服务器配置
  devIndicators: {
    buildActivity: true,
    buildActivityPosition: 'bottom-right',
  },
  
  // 压缩配置
  compress: true,
  
  // 输出配置
  output: 'standalone',
  
  // 类型检查配置
  typescript: {
    // 在生产构建时忽略类型错误
    ignoreBuildErrors: false,
  },
  
  // ESLint配置
  eslint: {
    // 在生产构建时忽略ESLint错误
    ignoreDuringBuilds: false,
  },
};

module.exports = nextConfig;
