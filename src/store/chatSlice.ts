import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Types
export interface ChatMessage {
  id: string;
  sender: 'user' | 'kage' | 'other_kage' | 'other_user';
  content: string;
  timestamp: string;
  isKageAuto: boolean;
}

export interface ChatSession {
  id: string;
  otherUserId: string;
  otherUserName: string;
  otherKageStyle: 'anime' | 'chibi' | 'realistic';
  messages: ChatMessage[];
  status: 'kage_handling' | 'user_handling';
  lastActivity: string;
}

interface ChatState {
  sessions: ChatSession[];
  activeSessionId: string | null;
  kageHandlingSessions: string[]; // session IDs that Kage is handling
  userHandlingSessions: string[]; // session IDs that user is handling
}

const initialState: ChatState = {
  sessions: [],
  activeSessionId: null,
  kageHandlingSessions: [],
  userHandlingSessions: [],
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    // Add a new chat session
    addChatSession: (state, action: PayloadAction<ChatSession>) => {
      state.sessions.push(action.payload);
      if (action.payload.status === 'kage_handling') {
        state.kageHandlingSessions.push(action.payload.id);
      } else {
        state.userHandlingSessions.push(action.payload.id);
      }
    },
    
    // Add a message to a session
    addMessageToSession: (state, action: PayloadAction<{ sessionId: string; message: ChatMessage }>) => {
      const session = state.sessions.find(s => s.id === action.payload.sessionId);
      if (session) {
        session.messages.push(action.payload.message);
        session.lastActivity = action.payload.message.timestamp;
      }
    },
    
    // Set active session
    setActiveSession: (state, action: PayloadAction<string | null>) => {
      state.activeSessionId = action.payload;
    },
    
    // Take over a session from Kage
    takeOverSession: (state, action: PayloadAction<string>) => {
      const sessionId = action.payload;
      const session = state.sessions.find(s => s.id === sessionId);
      if (session && session.status === 'kage_handling') {
        session.status = 'user_handling';
        // Move from kageHandling to userHandling
        state.kageHandlingSessions = state.kageHandlingSessions.filter(id => id !== sessionId);
        state.userHandlingSessions.push(sessionId);
      }
    },
    
    // Let Kage handle a session again
    returnSessionToKage: (state, action: PayloadAction<string>) => {
      const sessionId = action.payload;
      const session = state.sessions.find(s => s.id === sessionId);
      if (session && session.status === 'user_handling') {
        session.status = 'kage_handling';
        // Move from userHandling to kageHandling
        state.userHandlingSessions = state.userHandlingSessions.filter(id => id !== sessionId);
        state.kageHandlingSessions.push(sessionId);
      }
    },
    
    // Clear all chat data (for testing or logout)
    clearAllChats: (state) => {
      state.sessions = [];
      state.activeSessionId = null;
      state.kageHandlingSessions = [];
      state.userHandlingSessions = [];
    },
  },
});

export const {
  addChatSession,
  addMessageToSession,
  setActiveSession,
  takeOverSession,
  returnSessionToKage,
  clearAllChats,
} = chatSlice.actions;

export default chatSlice.reducer;