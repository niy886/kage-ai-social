import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// 聊天消息类型
interface ChatMessage {
  id: string;
  sender: 'user' | 'kage' | 'other_kage' | 'other_user';
  content: string;
  timestamp: string;
  isKageAuto: boolean; // 是否是Kage自动发送的消息
}

// 聊天会话类型
interface ChatSession {
  id: string;
  otherUserId: string;
  otherUserName: string;
  otherKageStyle: 'anime' | 'chibi' | 'realistic';
  messages: ChatMessage[];
  status: 'kage_handling' | 'user_handling'; // Kage处理中 / 用户处理中
  lastActivity: string;
}

// 聊天状态类型
interface ChatState {
  sessions: ChatSession[];
  activeSessionId: string | null;
  unreadCount: number;
}

// 初始状态
const initialState: ChatState = {
  sessions: [],
  activeSessionId: null,
  unreadCount: 0,
};

// 创建slice
const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    // 添加新会话
    addChatSession: (state, action: PayloadAction<ChatSession>) => {
      state.sessions.push(action.payload);
    },
    
    // 更新会话状态
    updateChatSessionStatus: (state, action: PayloadAction<{ sessionId: string; status: 'kage_handling' | 'user_handling' }>) => {
      const session = state.sessions.find(s => s.id === action.payload.sessionId);
      if (session) {
        session.status = action.payload.status;
        session.lastActivity = new Date().toISOString();
      }
    },
    
    // 添加消息到会话
    addMessageToSession: (state, action: PayloadAction<{ sessionId: string; message: ChatMessage }>) => {
      const session = state.sessions.find(s => s.id === action.payload.sessionId);
      if (session) {
        session.messages.push(action.payload.message);
        session.lastActivity = new Date().toISOString();
        
        // 如果是对方发的消息且当前是Kage处理中，增加未读计数
        if (action.payload.message.sender.startsWith('other_') && session.status === 'kage_handling') {
          state.unreadCount += 1;
        }
      }
    },
    
    // 设置活跃会话
    setActiveSession: (state, action: PayloadAction<string | null>) => {
      state.activeSessionId = action.payload;
      if (action.payload) {
        // 清除该会话的未读计数
        const session = state.sessions.find(s => s.id === action.payload);
        if (session) {
          const unreadInSession = session.messages.filter(
            msg => msg.sender.startsWith('other_') && !msg.isKageAuto
          ).length;
          state.unreadCount = Math.max(0, state.unreadCount - unreadInSession);
        }
      }
    },
    
    // 清除未读计数
    clearUnreadCount: (state) => {
      state.unreadCount = 0;
    },
    
    // 删除会话
    removeChatSession: (state, action: PayloadAction<string>) => {
      state.sessions = state.sessions.filter(s => s.id !== action.payload);
      if (state.activeSessionId === action.payload) {
        state.activeSessionId = null;
      }
    },
  },
});

// 导出actions
export const {
  addChatSession,
  updateChatSessionStatus,
  addMessageToSession,
  setActiveSession,
  clearUnreadCount,
  removeChatSession,
} = chatSlice.actions;

// 导出reducer
export default chatSlice.reducer;