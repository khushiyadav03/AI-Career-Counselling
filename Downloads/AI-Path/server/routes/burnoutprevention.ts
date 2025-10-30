import { RequestHandler } from "express";
import { SAMPLE_BURNOUT_ASSESSMENTS } from "../../shared/mockData";

export interface BurnoutPreventionResponse {
  assessment: (typeof SAMPLE_BURNOUT_ASSESSMENTS)[0];
  wellnessScore: number;
  riskFactors: string[];
  supportResources: Array<{
    resource: string;
    description: string;
    link: string;
  }>;
}

export const handleGetBurnoutAssessment: RequestHandler<
  unknown,
  BurnoutPreventionResponse
> = (req, res) => {
  const userAssessment = SAMPLE_BURNOUT_ASSESSMENTS[1];

  const response: BurnoutPreventionResponse = {
    assessment: userAssessment,
    wellnessScore: 78,
    riskFactors: [
      "Sustainable learning pace maintained",
      "Strong consistency in learning habits",
      "Positive community engagement",
    ],
    supportResources: [
      {
        resource: "Mindfulness for Learners",
        description:
          "5-minute daily meditation to maintain focus and reduce stress",
        link: "https://example.com",
      },
      {
        resource: "Study Buddy Network",
        description: "Connect with peers for accountability and motivation",
        link: "https://example.com",
      },
      {
        resource: "Time Management Workshop",
        description: "Learn to balance learning with other life priorities",
        link: "https://example.com",
      },
    ],
  };

  res.status(200).json(response);
};

export const handleGetWellnessInsights: RequestHandler = (_req, res) => {
  res.status(200).json({
    overallWellness: "Great! 🎉",
    energyLevel: "High",
    motivation: "Strong",
    stressLevel: "Low",
    workLifeBalance: "Excellent",
    insights: [
      "Your learning sessions are well-distributed throughout the week",
      "You're taking adequate breaks between study sessions",
      "Community engagement is healthy and positive",
      "No signs of fatigue or burnout detected",
    ],
    suggestions: [
      "Consider becoming a mentor to deepen your knowledge",
      "Join a learning cohort for more structured challenge",
      "Take on complex projects to stay engaged",
    ],
  });
};

export const handleRequestBreak: RequestHandler = (req, res) => {
  const { duration } = req.body;

  res.status(200).json({
    message: "Break request approved",
    duration,
    startDate: new Date().toISOString(),
    endDate: new Date(
      Date.now() + parseInt(duration) * 24 * 60 * 60 * 1000,
    ).toISOString(),
    duringBreak: [
      "Your learning streaks will be paused",
      "No pressure to maintain consistency",
      "You can still browse and explore at your own pace",
      "Return to normal pace whenever you're ready",
    ],
  });
};
