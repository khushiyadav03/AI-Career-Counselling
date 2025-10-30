// Existing demo interface
export interface DemoResponse {
  message: string;
}

// Real-time Data Interfaces
export interface TrendingSkill {
  name: string;
  momentum: number;
  jobPostings: number;
  salaryImpact: number;
  popularity: number;
}

export interface JobMarketData {
  role: string;
  location: string;
  averageSalary: number;
  jobCount: number;
  demandTrend: "growing" | "stable" | "declining";
  requiredSkills: string[];
  salaryProgression: Array<{ year: number; salary: number }>;
}

export interface SkillAnalysis {
  skill: string;
  currentLevel: number;
  marketDemand: number;
  jobsRequiring: number;
  averageSalary: number;
  priority: "high" | "medium" | "low";
  trendingDirection: "up" | "down" | "stable";
}

export interface CareerRecommendation {
  currentRole: string;
  targetRole: string;
  timeline: number;
  successProbability: number;
  requiredSkills: SkillAnalysis[];
  salaryProgression: Array<{ year: number; salary: number }>;
  marketOpportunities: number;
  demandTrend: string;
}

export interface MentorRecommendation {
  name: string;
  expertise: string[];
  availability: number;
  compatibilityScore: number;
  successRate: number;
  learningStyleMatch: number;
  bio: string;
  avatar: string;
}

export interface UserLearningProfile {
  skills: string[];
  location: string;
  targetRole: string;
  level: number;
  learningPace: "slow" | "moderate" | "fast";
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  status: "success" | "error";
  message: string;
}

export interface SkillGapResponse {
  gaps: SkillAnalysis[];
  topPriority: SkillAnalysis;
  totalSkillsToLearn: number;
}

export interface TrendingResponse {
  trendingTopics: TrendingSkill[];
  upcomingTrends: TrendingSkill[];
  yourRecommendations: TrendingSkill[];
}

export interface CareerForecastResponse {
  forecast: CareerRecommendation;
  alternativePaths: CareerRecommendation[];
  marketInsights: string[];
}

export interface MentorMatchResponse {
  topMatches: MentorRecommendation[];
  compatibilityFactors: string[];
}
