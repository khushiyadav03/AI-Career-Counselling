import { RequestHandler } from "express";

export interface Achievement {
  id: string;
  icon: string;
  label: string;
  description: string;
  unlockedAt?: string;
  progress?: number; // 0-100 for in-progress achievements
}

export const handleGetAchievements: RequestHandler<
  unknown,
  Achievement[]
> = (req, res) => {
  // TODO: Query database for user's achievements
  // Track gamification milestones and awards

  const mockAchievements: Achievement[] = [
    {
      id: "ach_1",
      icon: "🔥",
      label: "Streak Master",
      description: "Maintained a 7-day learning streak",
      unlockedAt: "2024-01-10",
    },
    {
      id: "ach_2",
      icon: "🎯",
      label: "Goal Crusher",
      description: "Completed 5 courses",
      unlockedAt: "2024-01-08",
    },
    {
      id: "ach_3",
      icon: "👥",
      label: "Team Player",
      description: "Mentored 3 students",
      unlockedAt: "2024-01-05",
    },
    {
      id: "ach_4",
      icon: "⚡",
      label: "Speed Learner",
      description: "Completed a course in record time",
      unlockedAt: "2023-12-28",
    },
    {
      id: "ach_5",
      icon: "🏆",
      label: "Top Contributor",
      description: "Help 10 other learners",
      progress: 60,
    },
  ];

  res.status(200).json(mockAchievements);
};

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  points: number;
  level: number;
  courseCount: number;
}

export const handleGetLeaderboard: RequestHandler<
  unknown,
  LeaderboardEntry[]
> = (req, res) => {
  // TODO: Query database and implement real-time leaderboard
  // Use efficient sorting and pagination for large datasets

  const mockLeaderboard: LeaderboardEntry[] = [
    {
      rank: 1,
      userId: "user_456",
      name: "Alex Kim",
      points: 5240,
      level: 12,
      courseCount: 15,
    },
    {
      rank: 2,
      userId: "user_789",
      name: "Jordan Smith",
      points: 4890,
      level: 11,
      courseCount: 13,
    },
    {
      rank: 3,
      userId: "user_101",
      name: "Casey Taylor",
      points: 4650,
      level: 10,
      courseCount: 12,
    },
    {
      rank: 127,
      userId: "current_user",
      name: "You (Alex)",
      points: 2450,
      level: 7,
      courseCount: 5,
    },
  ];

  res.status(200).json(mockLeaderboard);
};

export interface RewardActivity {
  id: string;
  action: "lesson_completed" | "course_completed" | "mentor_match" | "achievement_unlocked";
  pointsEarned: number;
  description: string;
  timestamp: string;
}

export const handleGetRewardHistory: RequestHandler<
  unknown,
  RewardActivity[]
> = (req, res) => {
  // TODO: Query database for user's reward history
  // Show all point-earning activities in chronological order

  const mockHistory: RewardActivity[] = [
    {
      id: "reward_1",
      action: "lesson_completed",
      pointsEarned: 50,
      description: 'Completed lesson "React Hooks"',
      timestamp: new Date().toISOString(),
    },
    {
      id: "reward_2",
      action: "course_completed",
      pointsEarned: 500,
      description: "Completed course: Advanced React Patterns",
      timestamp: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: "reward_3",
      action: "mentor_match",
      pointsEarned: 100,
      description: "Connected with mentor Dr. Sarah Chen",
      timestamp: new Date(Date.now() - 172800000).toISOString(),
    },
    {
      id: "reward_4",
      action: "achievement_unlocked",
      pointsEarned: 250,
      description: 'Unlocked achievement: "Streak Master"',
      timestamp: new Date(Date.now() - 259200000).toISOString(),
    },
  ];

  res.status(200).json(mockHistory);
};
