import { RequestHandler } from "express";
import { SAMPLE_LEARNING_COHORTS } from "../../shared/mockData";

export interface CohortsResponse {
  cohorts: typeof SAMPLE_LEARNING_COHORTS;
  activeCohorts: number;
  totalMembers: number;
  overallEngagement: number;
}

export const handleGetLearningCohorts: RequestHandler<
  unknown,
  CohortsResponse
> = (req, res) => {
  const response: CohortsResponse = {
    cohorts: SAMPLE_LEARNING_COHORTS,
    activeCohorts: SAMPLE_LEARNING_COHORTS.length,
    totalMembers: 8,
    overallEngagement: 90,
  };

  res.status(200).json(response);
};

export const handleGetCohortDetails: RequestHandler = (req, res) => {
  const { cohortId } = req.params;
  const cohort = SAMPLE_LEARNING_COHORTS.find((c) => c.id === cohortId);

  if (!cohort) {
    return res.status(404).json({ error: "Cohort not found" });
  }

  res.status(200).json({
    ...cohort,
    memberProfiles: cohort.members.map((m) => ({
      id: m.id,
      name: m.fullName,
      avatar: m.avatar,
      role: m.role,
      currentProgress: Math.floor(Math.random() * 100),
      lastActive: new Date(
        Date.now() - Math.random() * 24 * 60 * 60 * 1000,
      ).toISOString(),
    })),
    groupChat: [
      {
        author: "Mike Rodriguez",
        message: "Great progress everyone! Let's keep this momentum going.",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        reactions: 12,
      },
      {
        author: "Alex Johnson",
        message:
          "The hooks workshop was amazing! Really clarified things for me.",
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        reactions: 8,
      },
    ],
    upcomingMilestones: cohort.sharedMilestones.filter((m) => !m.completed),
    groupAchievements: [
      { achievement: "First Week Complete! 🎉", unlockedDate: "2024-01-08" },
      { achievement: "50% Progress Reached! 🚀", unlockedDate: "2024-02-15" },
    ],
  });
};

export const handleJoinCohort: RequestHandler = (req, res) => {
  const { cohortId } = req.body;

  res.status(200).json({
    message: "Successfully joined cohort",
    cohortId,
    welcomeMessage:
      "Welcome to the cohort! Introduce yourself in the group chat.",
    nextSteps: [
      "Review the cohort syllabus and milestones",
      "Introduce yourself to fellow members",
      "Attend the next group session",
    ],
    firstSessionDate: new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000,
    ).toISOString(),
  });
};

export const handleGetCohortSuggestions: RequestHandler = (_req, res) => {
  res.status(200).json({
    recommendedCohorts: [
      {
        id: "cohort_3",
        name: "System Design Mastery - March 2024",
        topic: "Advanced System Design",
        instructor: "Dr. Lisa Wong",
        members: 24,
        startDate: "2024-03-01",
        description:
          "Deep dive into system design for senior engineer interviews",
        matchScore: 94,
      },
      {
        id: "cohort_4",
        name: "DevOps Fundamentals",
        topic: "Docker, Kubernetes & CI/CD",
        instructor: "Alex Torres",
        members: 18,
        startDate: "2024-03-15",
        description: "Master containerization and orchestration",
        matchScore: 87,
      },
    ],
    reasonsForMatch: [
      "Based on your Full-Stack learning path",
      "Aligns with your skill gap in DevOps",
      "Suitable for your current learning pace",
    ],
  });
};
