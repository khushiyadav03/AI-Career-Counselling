import "dotenv/config";
import express, { Express } from "express";
import cors from "cors";
import { createServer as createHTTPServer } from "http";
import { initializeSocket } from "./socket";

// Import route handlers
import { handleLogin, handleSignup } from "./routes/auth";
import {
  handleGetUserStats,
  handleGetLearningInsights,
  handleGetRecommendations,
} from "./routes/learning";
import {
  handleGetAvailableMentors,
  handleCreateMentorshipConnection,
  handleGetMentorshipSessions,
} from "./routes/mentorship";
import {
  handleGetAchievements,
  handleGetLeaderboard,
  handleGetRewardHistory,
} from "./routes/rewards";
import {
  handleGetFeed,
  handleCreatePost,
  handleLikePost,
  handleCommentOnPost,
  handleGetPostComments,
  handleSharePost,
} from "./routes/feed";
import {
  handleGetTrendingSkills,
  handleAnalyzeSkillGaps,
  handleCareerForecast,
  handleGetJobMarketData,
} from "./routes/realdata";
import { handleGetSkillGaps } from "./routes/skillgap";
import {
  handleGetAdaptivePace,
  handleUpdateLearningPace,
} from "./routes/adaptivelearning";
import {
  handleGetMentorMatches,
  handleConnectWithMentor,
} from "./routes/mentormatching";
import {
  handleGetSocialIntelligence,
  handleGetCommunityMood,
} from "./routes/socialintelligence";
import {
  handleGetCareerForecast,
  handleGetAlternativeCareerPaths,
} from "./routes/careerforecasting";
import {
  handleGetSkillRankings,
  handleGetSkillSpecificLeaderboard,
} from "./routes/skillranking";
import {
  handleGetTrendingTopics,
  handleGetResourcesForTopic,
} from "./routes/trendingtopics";
import {
  handleGetBurnoutAssessment,
  handleGetWellnessInsights,
  handleRequestBreak,
} from "./routes/burnoutprevention";
import {
  handleGetLearningCohorts,
  handleGetCohortDetails,
  handleJoinCohort,
  handleGetCohortSuggestions,
} from "./routes/cohorts";

export function createServer(): {
  app: Express;
  httpServer: ReturnType<typeof createHTTPServer>;
} {
  const app = express();
  const httpServer = createHTTPServer(app);

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Initialize Socket.io for real-time messaging
  initializeSocket(httpServer);

  // ============================================
  // Health Check
  // ============================================
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "pong";
    res.json({ message: ping });
  });

  // ============================================
  // Authentication Routes
  // ============================================
  app.post("/api/auth/login", handleLogin);
  app.post("/api/auth/signup", handleSignup);

  // ============================================
  // Social Feed Routes
  // ============================================
  app.get("/api/feed", handleGetFeed);
  app.post("/api/feed/post", handleCreatePost);
  app.post("/api/feed/post/:postId/like", handleLikePost);
  app.post("/api/feed/post/:postId/comment", handleCommentOnPost);
  app.get("/api/feed/post/:postId/comments", handleGetPostComments);
  app.post("/api/feed/post/:postId/share", handleSharePost);

  // ============================================
  // Learning Routes
  // ============================================
  app.get("/api/learning/stats", handleGetUserStats);
  app.get("/api/learning/insights", handleGetLearningInsights);
  app.get("/api/learning/recommendations", handleGetRecommendations);

  // ============================================
  // Mentorship Routes
  // ============================================
  app.get("/api/mentorship/mentors", handleGetAvailableMentors);
  app.post("/api/mentorship/connect", handleCreateMentorshipConnection);
  app.get("/api/mentorship/sessions", handleGetMentorshipSessions);

  // ============================================
  // Rewards & Gamification Routes
  // ============================================
  app.get("/api/rewards/achievements", handleGetAchievements);
  app.get("/api/rewards/leaderboard", handleGetLeaderboard);
  app.get("/api/rewards/history", handleGetRewardHistory);

  // ============================================
  // Feature 1: Skill Gap Detection Routes
  // ============================================
  app.get("/api/skillgap/gaps", handleGetSkillGaps);

  // ============================================
  // Feature 2: Adaptive Learning Pace Routes
  // ============================================
  app.get("/api/adaptive/pace", handleGetAdaptivePace);
  app.post("/api/adaptive/pace/update", handleUpdateLearningPace);

  // ============================================
  // Feature 3: Mentor Matching Routes
  // ============================================
  app.get("/api/mentors/matches", handleGetMentorMatches);
  app.post("/api/mentors/connect", handleConnectWithMentor);

  // ============================================
  // Feature 4: Social Learning Intelligence Routes
  // ============================================
  app.get("/api/social/intelligence", handleGetSocialIntelligence);
  app.get("/api/social/community-mood", handleGetCommunityMood);

  // ============================================
  // Feature 5: Career Path Forecasting Routes
  // ============================================
  app.get("/api/career/forecast", handleGetCareerForecast);
  app.get("/api/career/alternatives", handleGetAlternativeCareerPaths);

  // ============================================
  // Feature 6: Skill-Based Ranking Routes
  // ============================================
  app.get("/api/skills/rankings", handleGetSkillRankings);
  app.get("/api/skills/leaderboard/:skill", handleGetSkillSpecificLeaderboard);

  // ============================================
  // Feature 7: Trending Topics Routes
  // ============================================
  app.get("/api/trending/topics", handleGetTrendingTopics);
  app.get("/api/trending/resources/:topic", handleGetResourcesForTopic);

  // ============================================
  // Real-Time Data Integration Routes
  // ============================================
  app.get("/api/trending-skills", handleGetTrendingSkills);
  app.post("/api/analyze-skill-gaps", handleAnalyzeSkillGaps);
  app.post("/api/career-forecast", handleCareerForecast);
  app.get("/api/job-market", handleGetJobMarketData);

  // ============================================
  // Feature 8: Burnout Prevention Routes
  // ============================================
  app.get("/api/wellness/assessment", handleGetBurnoutAssessment);
  app.get("/api/wellness/insights", handleGetWellnessInsights);
  app.post("/api/wellness/break", handleRequestBreak);

  // ============================================
  // Feature 9: Learning Cohorts Routes
  // ============================================
  app.get("/api/cohorts", handleGetLearningCohorts);
  app.get("/api/cohorts/:cohortId", handleGetCohortDetails);
  app.post("/api/cohorts/join", handleJoinCohort);
  app.get("/api/cohorts/suggestions", handleGetCohortSuggestions);

  // ============================================
  // Error Handling
  // ============================================
  app.use((_req, res) => {
    res.status(404).json({ error: "Route not found" });
  });

  return { app, httpServer };
}
