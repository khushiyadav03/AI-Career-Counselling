import { RequestHandler } from "express";
import { SAMPLE_MENTOR_MATCHES } from "../../shared/mockData";

export interface MentorMatchResponse {
  matches: typeof SAMPLE_MENTOR_MATCHES;
  topMatch: (typeof SAMPLE_MENTOR_MATCHES)[0];
  compatibilityExplanation: string;
}

export const handleGetMentorMatches: RequestHandler<
  unknown,
  MentorMatchResponse
> = (req, res) => {
  const topMatch = SAMPLE_MENTOR_MATCHES[0];

  const response: MentorMatchResponse = {
    matches: SAMPLE_MENTOR_MATCHES,
    topMatch,
    compatibilityExplanation: `${topMatch.mentor.fullName} is your ideal match because you both follow similar learning methodologies, share timezone compatibility, and have complementary personalities. Students matched with ${topMatch.mentor.fullName} show 89% success rate.`,
  };

  res.status(200).json(response);
};

export const handleConnectWithMentor: RequestHandler = (req, res) => {
  const { mentorId } = req.body;

  res.status(200).json({
    message: "Connection request sent successfully",
    mentorId,
    nextSteps: [
      "Mentor will review your profile within 24 hours",
      "You'll receive a notification when they respond",
      "Schedule your first session directly in the messages",
    ],
    estimatedResponseTime: "12-24 hours",
  });
};
