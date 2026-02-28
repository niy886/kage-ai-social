import apiClient from './apiClient';

// 用户API服务
export const userApi = {
  // 用户登录
  login: async (credentials: { email: string; password: string }) => {
    const response = await apiClient.post('/auth/login', credentials);
    return response.data;
  },
  
  // 用户注册
  register: async (userData: { username: string; email: string; password: string }) => {
    const response = await apiClient.post('/auth/register', userData);
    return response.data;
  },
  
  // 获取用户信息
  getUserProfile: async (userId: string) => {
    const response = await apiClient.get(`/users/${userId}`);
    return response.data;
  },
  
  // 更新用户配置
  updateUserConfig: async (userId: string, config: any) => {
    const response = await apiClient.put(`/users/${userId}/config`, config);
    return response.data;
  },
  
  // 保存Kage配置
  saveKageConfig: async (userId: string, kageConfig: any) => {
    const response = await apiClient.post(`/users/${userId}/kage`, kageConfig);
    return response.data;
  },
};