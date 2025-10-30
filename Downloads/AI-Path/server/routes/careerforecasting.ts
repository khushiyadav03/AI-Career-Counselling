import { RequestHandler } from "express";
import { SAMPLE_CAREER_FORECASTS } from "../../shared/mockData";

export interface CareerForecastResponse {
  forecast: typeof SAMPLE_CAREER_FORECASTS.frontend_to_fullstack;
  personalizedInsights: string[];
  marketOpportunities: Array<{ role: string; demand: string; salary: number }>;
  skillGapAnalysis: Array<{ skill: string; gap: number; priority: string }>;
}

export const handleGetCareerForecast: RequestHandler<
  unknown,
  CareerForecastResponse
> = (req, res) => {
  const forecast = SAMPLE_CAREER_FORECASTS.frontend_to_fullstack;

  const response: CareerForecastResponse = {
    forecast,
    personalizedInsights: [
      "Your current trajectory suggests you'll reach Full-Stack Developer level in 12-14 months",
      "Market demand for Full-Stack developers is growing at 15% annually",
      "Your learning pace and consistency indicate 94% probability of success",
      "Salary progression shows +60% increase over 3 years",
      "Alternative paths available: Specializing in Backend or moving to Tech Lead role",
    ],
    marketOpportunities: [
      {
        role: "Full-Stack Engineer",
        demand: "Very High (4,500+ jobs)",
        salary: 135000,
      },
      {
        role: "Backend Engineer",
        demand: "High (3,200+ jobs)",
        salary: 145000,
      },
      { role: "Tech Lead", demand: "Medium (1,800+ jobs)", salary: 165000 },
    ],
    skillGapAnalysis: [
      { skill: "Node.js/Backend", gap: 35, priority: "Critical" },
      { skill: "Database Design", gap: 40, priority: "Critical" },
      { skill: "System Design", gap: 55, priority: "High" },
      { skill: "DevOps Basics", gap: 70, priority: "Medium" },
    ],
  };

  res.status(200).json(response);
};

export const handleGetAlternativeCareerPaths: RequestHandler = (_req, res) => {
  res.status(200).json({
    alternatives: [
      {
        path: "Backend Specialist",
        timeline: "10 months",
        difficulty: "Medium",
        salary: "145k+",
        demand: "High",
      },
      {
        path: "Tech Lead / Engineering Manager",
        timeline: "18 months",
        difficulty: "High",
        salary: "165k+",
        demand: "Medium-High",
      },
      {
        path: "Solutions Architect",
        timeline: "24 months",
        difficulty: "High",
        salary: "185k+",
        demand: "Medium",
      },
    ],
  });
};
