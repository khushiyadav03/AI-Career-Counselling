import { RequestHandler } from "express";
import { SAMPLE_SKILL_RANKINGS } from "../../shared/mockData";

export interface SkillRankingResponse {
  ranking: typeof SAMPLE_SKILL_RANKINGS;
  skillLeaderboards: Array<{
    skill: string;
    rank: number;
    percentile: number;
    peers: number;
  }>;
  nextMilestone: { skill: string; level: string; progress: number };
}

export const handleGetSkillRankings: RequestHandler<
  unknown,
  SkillRankingResponse
> = (req, res) => {
  const response: SkillRankingResponse = {
    ranking: SAMPLE_SKILL_RANKINGS,
    skillLeaderboards: [
      { skill: "JavaScript", rank: 89, percentile: 95, peers: 2150 },
      { skill: "React", rank: 76, percentile: 92, peers: 1680 },
      { skill: "Node.js", rank: 234, percentile: 78, peers: 3200 },
      { skill: "Python", rank: 456, percentile: 65, peers: 4500 },
    ],
    nextMilestone: { skill: "JavaScript", level: "Expert", progress: 82 },
  };

  res.status(200).json(response);
};

export const handleGetSkillSpecificLeaderboard: RequestHandler = (req, res) => {
  const { skill } = req.params;

  res.status(200).json({
    skill,
    leaderboard: [
      {
        rank: 1,
        name: "Alex Kim",
        level: "Expert",
        points: 8750,
        projects: 25,
      },
      {
        rank: 2,
        name: "Jordan Smith",
        level: "Advanced",
        points: 7890,
        projects: 22,
      },
      {
        rank: 3,
        name: "Casey Taylor",
        level: "Advanced",
        points: 7120,
        projects: 20,
      },
      {
        rank: 127,
        name: "Alex Johnson",
        level: "Advanced",
        points: 4250,
        projects: 12,
      },
    ],
    yourRank: 127,
    yourLevel: "Advanced",
    yourPoints: 4250,
    projectsCompleted: 12,
    nextLevelProgress: 82,
  });
};
