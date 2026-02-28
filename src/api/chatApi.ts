import apiClient from './apiClient';

// 聊天API服务
export const chatApi = {
  // 获取聊天会话列表
  getChatSessions: async (userId: string) => {
    const response = await apiClient.get(`/users/${userId}/chats`);
    return response.data;
  },
  
  // 发送消息
  sendMessage: async (chatId: string, message: { content: string; sender: string }) => {
    const response = await apiClient.post(`/chats/${chatId}/messages`, message);
    return response.data;
  },
  
  // 接管聊天
  takeOverChat: async (chatId: string, userId: string) => {
    const response = await apiClient.post(`/chats/${chatId}/takeover`, { userId });
    return response.data;
  },
  
  // 获取聊天历史
  getChatHistory: async (chatId: string) => {
    const response = await apiClient.get(`/chats/${chatId}/history`);
    return response.data;
  },
  
  // Kage自动回复
  kageAutoReply: async (chatId: string, context: any) => {
    const response = await apiClient.post(`/chats/${chatId}/kage-reply`, context);
    return response.data;
  },
};