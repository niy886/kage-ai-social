import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Kage Style Types
export type KageStyle = 'anime' | 'chibi' | 'realistic';

// Appearance customization
interface Appearance {
  hairstyle: string; // 髪型
  eyeShape: string;  // 目の形  
  skinColor: string; // 肌色
  clothingColor: string; // 服装カラー
}

// Personality settings
interface Personality {
  speechStyle: 'polite' | 'friendly' | 'cool';     // 話し方
  energyLevel: 'calm' | 'normal' | 'high';         // テンション
  socialStyle: 'listener' | 'talkative' | 'balanced'; // 社交スタイル
}

// Interest tags
type InterestTag = 
  | 'anime' | 'game' | 'music' | 'manga' | 'movie' | 'cooking' 
  | 'travel' | 'sports' | 'reading' | 'tech' | 'fashion' | 'photography'
  | 'pets' | 'cafe' | 'boardgames';

interface KageState {
  id: string;
  name: string;
  style: KageStyle;
  appearance: Appearance;
  personality: Personality;
  interestTags: InterestTag[];
  syncRate: number; // シンクロ率 (0-100)
  status: 'exploring' | 'found_match' | 'idle'; // 状態
}

const initialState: KageState = {
  id: '',
  name: '',
  style: 'anime',
  appearance: {
    hairstyle: 'default',
    eyeShape: 'default', 
    skinColor: 'default',
    clothingColor: 'default'
  },
  personality: {
    speechStyle: 'friendly',
    energyLevel: 'normal',
    socialStyle: 'balanced'
  },
  interestTags: [],
  syncRate: 0,
  status: 'idle'
};

export const kageSlice = createSlice({
  name: 'kage',
  initialState,
  reducers: {
    setKageId: (state, action: PayloadAction<string>) => {
      state.id = action.payload;
    },
    setKageName: (state, action: PayloadAction<string>) => {
      state.name = action.payload;
    },
    setKageStyle: (state, action: PayloadAction<KageStyle>) => {
      state.style = action.payload;
    },
    updateAppearance: (state, action: PayloadAction<Partial<Appearance>>) => {
      state.appearance = { ...state.appearance, ...action.payload };
    },
    updatePersonality: (state, action: PayloadAction<Partial<Personality>>) => {
      state.personality = { ...state.personality, ...action.payload };
    },
    setInterestTags: (state, action: PayloadAction<InterestTag[]>) => {
      state.interestTags = action.payload;
    },
    addInterestTag: (state, action: PayloadAction<InterestTag>) => {
      if (!state.interestTags.includes(action.payload)) {
        state.interestTags.push(action.payload);
      }
    },
    removeInterestTag: (state, action: PayloadAction<InterestTag>) => {
      state.interestTags = state.interestTags.filter(tag => tag !== action.payload);
    },
    updateSyncRate: (state, action: PayloadAction<number>) => {
      state.syncRate = Math.min(100, Math.max(0, action.payload));
    },
    updateStatus: (state, action: PayloadAction<'exploring' | 'found_match' | 'idle'>) => {
      state.status = action.payload;
    },
    resetKage: () => initialState
  }
});

export const {
  setKageId,
  setKageName,
  setKageStyle,
  updateAppearance,
  updatePersonality,
  setInterestTags,
  addInterestTag,
  removeInterestTag,
  updateSyncRate,
  updateStatus,
  resetKage
} = kageSlice.actions;

export default kageSlice.reducer;