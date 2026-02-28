import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MatchingAlgorithm } from '../utils/matchingAlgorithm';

interface User {
  id: string;
  name: string;
  avatarStyle: 'anime' | 'realistic' | 'chibi' | 'cyberpunk';
  avatarCustomization: {
    skinTone: string;
    hairColor: string;
    eyeColor: string;
  };
  interestTags: string[];
  personality: string;
  syncRate: number;
}

interface KageState {
  user: User | null;
  onboardingCompleted: boolean;
  setUser: (user: User) => void;
  setOnboardingCompleted: (completed: boolean) => void;
  updateUserInterests: (tags: string[]) => void;
  updateUserPersonality: (personality: string) => void;
  calculateMatchScore: (otherUser: User) => number;
}

export const useAppStore = create<KageState>()(
  persist(
    (set, get) => ({
      user: null,
      onboardingCompleted: false,
      
      setUser: (user) => set({ user }),
      setOnboardingCompleted: (completed) => set({ onboardingCompleted: completed }),
      
      updateUserInterests: (tags) => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, interestTags: tags } });
        }
      },
      
      updateUserPersonality: (personality) => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, personality } });
        }
      },
      
      calculateMatchScore: (otherUser) => {
        const { user } = get();
        if (!user) return 0;
        
        const algorithm = new MatchingAlgorithm();
        return algorithm.calculateComprehensiveScore(user, otherUser);
      }
    }),
    {
      name: 'kage-app-storage',
      partialize: (state) => ({ 
        user: state.user, 
        onboardingCompleted: state.onboardingCompleted 
      })
    }
  )
);