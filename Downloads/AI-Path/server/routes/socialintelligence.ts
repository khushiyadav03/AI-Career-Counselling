import { RequestHandler } from "express";
import {
  SAMPLE_POST_INSIGHTS,
  SAMPLE_COMMUNITY_INSIGHTS,
} from "../../shared/mockData";

export interface SocialIntelligenceResponse {
  postInsights: typeof SAMPLE_POST_INSIGHTS;
  communityInsights: typeof SAMPLE_COMMUNITY_INSIGHTS;
  sentimentTrend: string;
  recommendedPosts: Array<{
    postId: string;
    reason: string;
    relevanceScore: number;
  }>;
  peerInsights: Array<{ userId: string; insight: string; helpfulness: number }>;
}

export const handleGetSocialIntelligence: RequestHandler<
  unknown,
  SocialIntelligenceResponse
> = (req, res) => {
  const response: SocialIntelligenceResponse = {
    postInsights: SAMPLE_POST_INSIGHTS,
    communityInsights: SAMPLE_COMMUNITY_INSIGHTS,
    sentimentTrend: "↑ Community sentiment is improving (87% positive)",
    recommendedPosts: [
      {
        postId: "post_1",
        reason: "High learning value and matches your interests in ML",
        relevanceScore: 94,
      },
      {
        postId: "post_2",
        reason: "Great motivation boost and celebration of achievement",
        relevanceScore: 87,
      },
    ],
    peerInsights: [
      {
        userId: "user_student_1",
        insight:
          "Emma just shared that spaced repetition helped her retain 40% more information",
        helpfulness: 89,
      },
      {
        userId: "user_student_2",
        insight:
          "James recommends combining React learning with small projects",
        helpfulness: 85,
      },
    ],
  };

  res.status(200).json(response);
};

export const handleGetCommunityMood: RequestHandler = (_req, res) => {
  res.status(200).json({
    overallMood: "Very Positive 😊",
    positivePercentage: 87,
    neutralPercentage: 10,
    negativePercentage: 3,
    topEmotion: "Excitement about learning",
    strugglingAreas: [
      "Some users struggling with System Design complexity",
      "Career transition anxiety in a few threads",
    ],
    supportNeeded: [
      "System Design mentorship group needed",
      "Career transition support community",
    ],
  });
};
