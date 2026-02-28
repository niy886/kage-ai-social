import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
  id: string | null;
  username: string;
  email: string;
  language: 'ja' | 'en' | 'zh';
  completedOnboarding: boolean;
  createdAt: string | null;
}

const initialState: UserState = {
  id: null,
  username: '',
  email: '',
  language: 'ja',
  completedOnboarding: false,
  createdAt: null,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<Omit<UserState, 'completedOnboarding' | 'createdAt'>>) => {
      state.id = action.payload.id;
      state.username = action.payload.username;
      state.email = action.payload.email;
      state.language = action.payload.language;
    },
    setLanguage: (state, action: PayloadAction<'ja' | 'en' | 'zh'>) => {
      state.language = action.payload;
    },
    setCompletedOnboarding: (state) => {
      state.completedOnboarding = true;
    },
    clearUser: (state) => {
      state.id = null;
      state.username = '';
      state.email = '';
      state.language = 'ja';
      state.completedOnboarding = false;
      state.createdAt = null;
    },
  },
});

export const { setUser, setLanguage, setCompletedOnboarding, clearUser } = userSlice.actions;
export default userSlice.reducer;