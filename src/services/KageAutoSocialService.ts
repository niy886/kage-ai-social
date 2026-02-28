// Kage 自动社交服务
import axios from 'axios';

interface InterestCircle {
  id: string;
  name: string; // 日文名称，如 "アニメ", "ゲーム"
  description: string;
}

interface UserKageProfile {
  userId: string;
  kageStyle: 'anime' | 'chibi' | 'realistic';
  interestTags: string[];
  personality: {
    speechStyle: 'polite' | 'friendly' | 'cool';
    energyLevel: 'calm' | 'normal' | 'high';
    socialStyle: 'listener' | 'talkative' | 'balanced';
  };
}

class KageAutoSocialService {
  private apiUrl = 'https://api.openai.com/v1'; // 实际使用时替换为你的API端点
  
  // 在兴趣圈子中自动浏览
  async browseInterestCircles(circles: InterestCircle[], userKage: UserKageProfile) {
    const activities = [];
    
    for (const circle of circles) {
      // 检查用户兴趣标签是否匹配圈子
      if (this.isCircleRelevant(circle, userKage.interestTags)) {
        // 生成浏览活动报告
        const activity = await this.generateBrowseActivity(circle, userKage);
        activities.push(activity);
      }
    }
    
    return activities;
  }
  
  // 自动点赞逻辑
  async autoLikeContent(content: any, userKage: UserKageProfile): Promise<boolean> {
    // 基于兴趣匹配度和内容相关性决定是否点赞
    const relevanceScore = this.calculateContentRelevance(content, userKage);
    return relevanceScore > 0.7; // 阈值可调整
  }
  
  // 自动生成评论
  async generateComment(content: any, userKage: UserKageProfile): Promise<string> {
    // 使用LLM生成符合用户Kage性格的评论
    const prompt = this.buildCommentPrompt(content, userKage);
    const response = await this.callLLM(prompt);
    return response.trim();
  }
  
  // 计算内容相关性
  private calculateContentRelevance(content: any, userKage: UserKageProfile): number {
    // 简化的相关性计算逻辑
    let score = 0;
    
    // 检查兴趣标签匹配
    if (content.tags && Array.isArray(content.tags)) {
      const matchingTags = content.tags.filter(tag => 
        userKage.interestTags.includes(tag)
      );
      score += matchingTags.length * 0.2;
    }
    
    // 检查风格匹配
    if (content.authorKageStyle === userKage.kageStyle) {
      score += 0.3;
    }
    
    return Math.min(score, 1.0);
  }
  
  // 构建评论生成提示
  private buildCommentPrompt(content: any, userKage: UserKageProfile): string {
    let personalityDesc = '';
    
    switch (userKage.personality.speechStyle) {
      case 'polite':
        personalityDesc = '丁寧な敬語を使い、礼儀正しい';
        break;
      case 'friendly':
        personalityDesc = '親しみやすく、フレンドリー';
        break;
      case 'cool':
        personalityDesc = 'クールで簡潔';
        break;
    }
    
    return `あなたは${personalityDesc}Kageです。以下の投稿に対して自然なコメントを日本語で生成してください：
    
投稿内容: ${content.text || ''}
投稿タグ: ${content.tags?.join(', ') || 'なし'}

コメントは短く、1-2文でお願いします。`;
  }
  
  // 调用LLM API
  private async callLLM(prompt: string): Promise<string> {
    try {
      const response = await axios.post(
        `${this.apiUrl}/chat/completions`,
        {
          model: 'gpt-4o-mini',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 100,
          temperature: 0.7,
        },
        {
          headers: {
            'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('LLM API call failed:', error);
      // 返回默认评论作为后备
      return '興味深い投稿ですね！';
    }
  }
  
  // 检查圈子相关性
  private isCircleRelevant(circle: InterestCircle, userTags: string[]): boolean {
    // 简单的关键词匹配
    const circleKeywords = circle.name.toLowerCase();
    return userTags.some(tag => 
      tag.toLowerCase().includes(circleKeywords) || 
      circleKeywords.includes(tag.toLowerCase())
    );
  }
  
  // 生成浏览活动报告
  private async generateBrowseActivity(circle: InterestCircle, userKage: UserKageProfile): Promise<any> {
    return {
      type: 'circle_activity',
      circleId: circle.id,
      circleName: circle.name,
      message: `${circle.name}サークルで他のユーザーと交流しました！`,
      timestamp: new Date().toISOString(),
      interactions: Math.floor(Math.random() * 5) + 1 // 随机互动次数
    };
  }
}

export default new KageAutoSocialService();