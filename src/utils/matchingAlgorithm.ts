// Kage App Matching Algorithm Integration
// This file integrates the matching algorithm into the React Native app

import { calculateComprehensiveScore, findTopMatches } from './matchingCore';

// Type definitions
interface User {
  id: string;
  style: string;
  interests: string[];
  semanticVector?: number[];
}

interface MatchResult {
  userId: string;
  score: number;
  breakdown: {
    styleScore: number;
    interestScore: number;
    semanticScore?: number;
  };
}

// Main matching function for the app
export const getMatchRecommendations = async (
  currentUser: User,
  candidateUsers: User[]
): Promise<MatchResult[]> => {
  try {
    // Calculate comprehensive scores for all candidates
    const matchResults = candidateUsers.map(candidate => {
      const score = calculateComprehensiveScore(currentUser, candidate);
      return {
        userId: candidate.id,
        score: score.finalScore,
        breakdown: score
      };
    });

    // Sort by score (descending)
    matchResults.sort((a, b) => b.score - a.score);

    // Return top matches
    return findTopMatches(matchResults, 10);
  } catch (error) {
    console.error('Matching algorithm error:', error);
    return [];
  }
};

// Export core functions for testing
export { calculateComprehensiveScore, findTopMatches };