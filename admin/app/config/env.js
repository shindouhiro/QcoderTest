// 环境配置
export const config = {
  // API基础URL
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || '/api',
  
  // 应用环境
  appEnv: process.env.NEXT_PUBLIC_APP_ENV || 'development',
  
  // 是否使用代理
  useProxy: process.env.NEXT_PUBLIC_USE_PROXY !== 'false',
  
  // 后端服务器地址（仅在直接连接时使用）
  backendUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001',
};

// 获取完整的API URL
export const getApiUrl = (endpoint) => {
  if (config.useProxy) {
    return `${config.apiBaseUrl}${endpoint}`;
  }
  return `${config.backendUrl}/api${endpoint}`;
};

// 开发环境配置
export const isDevelopment = config.appEnv === 'development';
export const isProduction = config.appEnv === 'production';
