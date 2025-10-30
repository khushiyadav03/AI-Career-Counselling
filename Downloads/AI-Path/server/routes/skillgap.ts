import { RequestHandler } from "express";
import { SAMPLE_SKILL_GAPS } from "../../shared/mockData";

export interface SkillGapResponse {
  gaps: typeof SAMPLE_SKILL_GAPS;
  averagePriority: string;
  totalSkillsToLearn: number;
  estimatedTotalTime: string;
}

export const handleGetSkillGaps: RequestHandler<unknown, SkillGapResponse> = (
  req,
  res,
) => {
  const highPriorityGaps = SAMPLE_SKILL_GAPS.filter(
    (gap) => gap.priority === "high",
  );

  const response: SkillGapResponse = {
    gaps: SAMPLE_SKILL_GAPS,
    averagePriority: "high",
    totalSkillsToLearn: SAMPLE_SKILL_GAPS.length,
    estimatedTotalTime: "6-12 months for mastery of top 3 skills",
  };

  res.status(200).json(response);
};
