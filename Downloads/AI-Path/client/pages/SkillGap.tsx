import { useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Zap,
  TrendingUp,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import { api } from "@/lib/api";

export default function SkillGap() {
  const location = useLocation();
  const userInput = location.state?.userInput || {
    skills: "",
    location: "",
    targetRole: "",
  };
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSkillGaps = async () => {
      try {
        setLoading(true);
        const json = await api.skillGap();
        setData(json.gaps || json);
      } catch (err: any) {
        setError(`Failed to fetch skill gap analysis: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    if (userInput.skills || userInput.targetRole) {
      fetchSkillGaps();
    } else {
      setLoading(false);
    }
  }, [userInput]);

  const skillGaps = data?.gaps || [];
  const highPriorityGaps = skillGaps.filter(
    (gap: any) => gap.priority === "high",
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition font-semibold"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl mb-4">
            <AlertCircle className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-3">Skill Gap Analysis</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            {userInput.skills
              ? `Personalized analysis for: ${userInput.skills}`
              : "Add your current skills to get personalized gap analysis"}
            {userInput.targetRole && ` targeting ${userInput.targetRole}`}
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl animate-spin mb-4">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <p className="text-lg font-semibold">
              Analyzing your skill gaps...
            </p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-6 mb-8">
            <p className="text-red-700 dark:text-red-300">{error}</p>
          </div>
        )}

        {/* Data Display */}
        {!loading && data && skillGaps.length > 0 && (
          <>
            {/* Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
                <div className="text-3xl font-bold text-amber-600 mb-2">
                  {skillGaps.length}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  Skills Identified
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
                <div className="text-3xl font-bold text-red-600 mb-2">
                  {highPriorityGaps.length}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  High Priority
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  +25k
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  Avg Salary Boost
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  6-16w
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  Time to Master
                </div>
              </div>
            </div>

            {/* Skill Gap Cards */}
            <div className="space-y-6">
              {skillGaps.map((gap: any, idx: number) => (
                <div
                  key={idx}
                  className={`bg-white dark:bg-slate-800 rounded-xl border-2 p-8 transition-all ${
                    gap.priority === "high"
                      ? "border-red-200 dark:border-red-900 bg-red-50/50 dark:bg-red-950/20"
                      : "border-slate-200 dark:border-slate-700"
                  }`}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl font-bold">{gap.skillName}</h3>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            gap.priority === "high"
                              ? "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-100"
                              : gap.priority === "medium"
                                ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-100"
                                : "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-100"
                          }`}
                        >
                          {gap.priority.charAt(0).toUpperCase() +
                            gap.priority.slice(1)}{" "}
                          Priority
                        </span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400">
                        Estimated: {gap.estimatedTimeToMastery || "4-8 weeks"}
                      </p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-amber-600" />
                  </div>

                  {/* Progress and Stats */}
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-6">
                    <div>
                      <div className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                        Your Level
                      </div>
                      <div className="flex items-end gap-1">
                        <div className="text-2xl font-bold">
                          {gap.currentLevel}%
                        </div>
                        <div className="w-24 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mb-1">
                          <div
                            className="h-full bg-blue-500"
                            style={{ width: `${gap.currentLevel}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                        Market Demand
                      </div>
                      <div className="flex items-end gap-1">
                        <div className="text-2xl font-bold">
                          {gap.marketDemand}%
                        </div>
                        <div className="w-24 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mb-1">
                          <div
                            className="h-full bg-green-500"
                            style={{ width: `${gap.marketDemand}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col justify-center">
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        Open Jobs
                      </div>
                      <div className="text-2xl font-bold text-green-600">
                        {gap.jobsRequiring.toLocaleString()}
                      </div>
                    </div>
                    <div className="flex flex-col justify-center">
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        Avg Salary
                      </div>
                      <div className="text-2xl font-bold text-green-600">
                        ${(gap.averageSalary / 1000).toFixed(0)}k
                      </div>
                    </div>
                    <div className="flex flex-col justify-center">
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        Gap
                      </div>
                      <div className="text-2xl font-bold text-orange-600">
                        {gap.marketDemand - gap.currentLevel}%
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Empty State */}
        {!loading && !data && (
          <div className="text-center py-12">
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-4">
              Go back to the dashboard and fill in your skills to get gap
              analysis
            </p>
            <Link
              to="/dashboard"
              className="px-6 py-3 bg-amber-500 text-white rounded-lg font-semibold hover:bg-amber-600 transition"
            >
              Return to Dashboard
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
