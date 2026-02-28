// Kage 匹配推荐算法
interface UserKageProfile {
  userId: string;
  kageStyle: 'anime' | 'chibi' | 'realistic';
  interestTags: string[];
}

interface MatchScore {
  styleScore: number;
  interestScore: number;
  totalScore: number;
  matchLevel: 'high' | 'medium' | 'low';
}

class MatchingAlgorithm {
  // 风格匹配矩阵
  private styleMatchMatrix: Record<string, Record<string, number>> = {
    anime: { anime: 1.0, chibi: 0.6, realistic: 0.2 },
    chibi: { anime: 0.6, chibi: 1.0, realistic: 0.3 },
    realistic: { anime: 0.2, chibi: 0.3, realistic: 1.0 }
  };
  
  // 计算匹配分数
  calculateMatchScore(user1: UserKageProfile, user2: UserKageProfile): MatchScore {
    const styleScore = this.calculateStyleScore(user1.kageStyle, user2.kageStyle);
    const interestScore = this.calculateInterestScore(user1.interestTags, user2.interestTags);
    
    // 权重：冷启动期风格和兴趣各占50%
    const totalScore = (styleScore * 0.5) + (interestScore * 0.5);
    
    let matchLevel: 'high' | 'medium' | 'low' = 'low';
    if (totalScore >= 0.8) {
      matchLevel = 'high';
    } else if (totalScore >= 0.5) {
      matchLevel = 'medium';
    }
    
    return {
      styleScore,
      interestScore,
      totalScore,
      matchLevel
    };
  }
  
  // 计算风格分数
  private calculateStyleScore(style1: string, style2: string): number {
    return this.styleMatchMatrix[style1]?.[style2] || 0;
  }
  
  // 计算兴趣分数（Jaccard相似度）
  private calculateInterestScore(tags1: string[], tags2: string[]): number {
    if (tags1.length === 0 || tags2.length === 0) return 0;
    
    const set1 = new Set(tags1);
    const set2 = new Set(tags2);
    
    const intersection = new Set([...set1].filter(x => set2.has(x)));
    const union = new Set([...set1, ...set2]);
    
    return intersection.size / union.size;
  }
  
  // 获取高匹配度用户
  getHighMatchUsers(currentUser: UserKageProfile, allUsers: UserKageProfile[]): UserKageProfile[] {
    const matches = allUsers
      .filter(user => user.userId !== currentUser.userId)
      .map(user => ({
        user,
        score: this.calculateMatchScore(currentUser, user)
      }))
      .filter(item => item.score.matchLevel === 'high')
      .sort((a, b) => b.score.totalScore - a.score.totalScore);
    
    return matches.map(item => item.user);
  }
}

export default new MatchingAlgorithm();