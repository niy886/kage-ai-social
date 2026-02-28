import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// 用户状态类型
interface UserState {
  id: string | null;
  username: string;
  email: string;
  isLoggedIn: boolean;
  kageConfig: {
    style: 'anime' | 'chibi' | 'realistic';
    appearance: {
      hairStyle: number;
      eyeShape: number;
      skinTone: number;
      clothingColor: number;
    };
    interestTags: string[];
    personality: {
      speechStyle: 'polite' | 'friendly' | 'cool';
      energyLevel: 'calm' | 'normal' | 'high';
      socialStyle: 'listener' | 'talkative' | 'balanced';
    };
  };
  language: 'ja' | 'en' | 'zh';
}

// 初始状态
const initialState: UserState = {
  id: null,
  username: '',
  email: '',
  isLoggedIn: false,
  kageConfig: {
    style: 'anime',
    appearance: {
      hairStyle: 0,
      eyeShape: 0,
      skinTone: 0,
      clothingColor: 0,
    },
    interestTags: [],
    personality: {
      speechStyle: 'friendly',
      energyLevel: 'normal',
      socialStyle: 'balanced',
    },
  },
  language: 'ja',
};

// 创建slice
const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // 用户登录
    login: (state, action: PayloadAction<{ id: string; username: string; email: string }>) => {
      state.id = action.payload.id;
      state.username = action.payload.username;
      state.email = action.payload.email;
      state.isLoggedIn = true;
    },
    
    // 用户登出
    logout: (state) => {
      state.id = null;
      state.username = '';
      state.email = '';
      state.isLoggedIn = false;
    },
    
    // 更新Kage风格
    updateKageStyle: (state, action: PayloadAction<'anime' | 'chibi' | 'realistic'>) => {
      state.kageConfig.style = action.payload;
    },
    
    // 更新Kage外观
    updateKageAppearance: (state, action: PayloadAction<Partial<UserState['kageConfig']['appearance']>>) => {
      state.kageConfig.appearance = { ...state.kageConfig.appearance, ...action.payload };
    },
    
    // 更新兴趣标签
    updateInterestTags: (state, action: PayloadAction<string[]>) => {
      state.kageConfig.interestTags = action.payload;
    },
    
    // 更新性格设定
    updatePersonality: (state, action: PayloadAction<Partial<UserState['kageConfig']['personality']>>) => {
      state.kageConfig.personality = { ...state.kageConfig.personality, ...action.payload };
    },
    
    // 切换语言
    setLanguage: (state, action: PayloadAction<'ja' | 'en' | 'zh'>) => {
      state.language = action.payload;
    },
  },
});

// 导出actions
export const {
  login,
  logout,
  updateKageStyle,
  updateKageAppearance,
  updateInterestTags,
  updatePersonality,
  setLanguage,
} = userSlice.actions;

// 导出reducer
export default userSlice.reducer;