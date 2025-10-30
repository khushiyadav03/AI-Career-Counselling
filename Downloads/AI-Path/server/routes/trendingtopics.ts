import { RequestHandler } from "express";
import { SAMPLE_TRENDING_TOPICS } from "../../shared/mockData";

export interface TrendingTopicsResponse {
  trendingTopics: typeof SAMPLE_TRENDING_TOPICS;
  personalizationInsights: string[];
  recommendedTopicsForYou: Array<{
    topic: string;
    reason: string;
    momentum: number;
  }>;
  upcomingTrends: Array<{
    topic: string;
    predictedMomentum: number;
    timeline: string;
  }>;
}

export const handleGetTrendingTopics: RequestHandler<
  unknown,
  TrendingTopicsResponse
> = (req, res) => {
  const response: TrendingTopicsResponse = {
    trendingTopics: SAMPLE_TRENDING_TOPICS,
    personalizationInsights: [
      "Based on your JavaScript expertise, AI/LLM Integration aligns perfectly with your skills",
      "TypeScript is trending up (88% momentum) and complements your React knowledge",
      "Cloud Architecture (AWS/Azure/GCP) is growing and many Full-Stack roles require it",
    ],
    recommendedTopicsForYou: [
      {
        topic: "AI/LLM Integration",
        reason: "Highest demand + aligns with your web dev skills",
        momentum: 96,
      },
      {
        topic: "TypeScript & Type Safety",
        reason: "Complements your JavaScript and React expertise",
        momentum: 88,
      },
      {
        topic: "Cloud Architecture",
        reason: "Essential for Full-Stack roles you're targeting",
        momentum: 85,
      },
    ],
    upcomingTrends: [
      {
        topic: "Rust for Systems Programming",
        predictedMomentum: 82,
        timeline: "Q2 2024",
      },
      {
        topic: "Edge Computing & CDN",
        predictedMomentum: 79,
        timeline: "Q3 2024",
      },
      {
        topic: "Quantum Computing Basics",
        predictedMomentum: 65,
        timeline: "Q4 2024",
      },
    ],
  };

  res.status(200).json(response);
};

export const handleGetResourcesForTopic: RequestHandler = (req, res) => {
  const { topic } = req.params;

  res.status(200).json({
    topic,
    curatedResources: [
      {
        title: "Comprehensive Guide to the Topic",
        type: "article",
        url: "https://example.com",
        difficulty: "Beginner",
        estimatedTime: "30 minutes",
        rating: 4.8,
      },
      {
        title: "Advanced Practical Course",
        type: "course",
        url: "https://example.com",
        difficulty: "Intermediate",
        estimatedTime: "8 weeks",
        rating: 4.9,
      },
    ],
    relatedCommunityDiscussions: [
      { postId: "post_123", title: "How to get started", engagement: 450 },
      { postId: "post_124", title: "Best practices in 2024", engagement: 320 },
    ],
  });
};
