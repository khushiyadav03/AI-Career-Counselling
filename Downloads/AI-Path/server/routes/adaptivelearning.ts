import { RequestHandler } from "express";
import { SAMPLE_ADAPTIVE_PACE } from "../../shared/mockData";

export interface AdaptivePaceResponse {
  profile: typeof SAMPLE_ADAPTIVE_PACE;
  recommendation: string;
  nextSessionTips: string[];
}

export const handleGetAdaptivePace: RequestHandler<
  unknown,
  AdaptivePaceResponse
> = (req, res) => {
  const response: AdaptivePaceResponse = {
    profile: SAMPLE_ADAPTIVE_PACE,
    recommendation:
      "Your comprehension is excellent and engagement is high. Consider speeding up to maximize learning efficiency.",
    nextSessionTips: [
      "Your peak learning time is 10-11 AM, schedule complex topics then",
      "You learn best with 45-50 minute sessions, stick to this",
      "Pair new concepts with practical projects for 95% retention",
      "Take 5-minute breaks every 25 minutes to maintain focus",
    ],
  };

  res.status(200).json(response);
};

export const handleUpdateLearningPace: RequestHandler = (req, res) => {
  const { newPace } = req.body;

  res.status(200).json({
    message: "Learning pace updated successfully",
    newPace,
    adjustmentReason: "Based on your recent performance metrics",
    nextReviewDate: new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000,
    ).toISOString(),
  });
};
