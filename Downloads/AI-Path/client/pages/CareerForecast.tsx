import { useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  TrendingUp,
  Target,
  Calendar,
  DollarSign,
  ArrowRight,
  BarChart3,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";

export default function CareerForecast() {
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
    const fetchForecast = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/career-forecast", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userInput),
        });
        const json = await response.json();
        if (json.status === "success") {
          setData(json.data);
        } else {
          setError(json.message);
        }
      } catch (err) {
        setError("Failed to fetch career forecast");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (userInput.targetRole) {
      fetchForecast();
    } else {
      setLoading(false);
    }
  }, [userInput]);

  const forecast = data;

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
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl mb-4">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-3">Your Career Path Forecast</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            {userInput.targetRole
              ? `Data-driven insights for: ${userInput.targetRole} in ${userInput.location || "your area"}`
              : "Data-driven insights into your career trajectory"}
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl animate-spin mb-4">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <p className="text-lg font-semibold">
              Generating your career forecast...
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
        {!loading && data && (
          <>
            {/* Main Forecast Card */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 mb-8">
              <div className="flex items-start justify-between mb-8">
                <div>
                  <p className="text-slate-600 dark:text-slate-400 mb-2">
                    Current Role
                  </p>
                  <h2 className="text-3xl font-bold mb-4">
                    {data.currentRole}
                  </h2>
                  <div className="flex items-center gap-2 text-green-600 font-semibold">
                    <ArrowRight size={20} />
                    <span>Target: {data.targetRole}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-5xl font-bold text-green-600 mb-2">
                    {data.successProbability}%
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Success Probability
                  </p>
                </div>
              </div>

              <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mb-8">
                <div
                  className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                  style={{ width: `${data.successProbability}%` }}
                ></div>
              </div>

              {/* Timeline & Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                    <Calendar className="w-8 h-8 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Timeline
                    </p>
                    <p className="text-3xl font-bold">{data.timeline} months</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                    <TrendingUp className="w-8 h-8 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Market Trend
                    </p>
                    <p className="text-3xl font-bold capitalize">
                      {data.marketTrend}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
                    <Target className="w-8 h-8 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Difficulty
                    </p>
                    <p className="text-3xl font-bold">Medium</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Salary Progression */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 mb-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <DollarSign className="w-6 h-6 text-green-600" />
                Salary Progression
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                {data.salaryProgression.map((prog: any) => (
                  <div
                    key={prog.year}
                    className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 rounded-lg p-6 border border-green-200 dark:border-green-800"
                  >
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                      Year {prog.year}
                    </p>
                    <p className="text-3xl font-bold text-green-600 mb-2">
                      ${(prog.salary / 1000).toFixed(0)}k
                    </p>
                    {prog.year > 0 && (
                      <p className="text-sm text-green-600 font-semibold">
                        +$
                        {(
                          (prog.salary - data.salaryProgression[0].salary) /
                          1000
                        ).toFixed(0)}
                        k vs start
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="h-96 bg-slate-50 dark:bg-slate-700 rounded-lg p-6 flex items-end justify-around">
                {data.salaryProgression.map((prog: any) => (
                  <div key={prog.year} className="text-center">
                    <div
                      className="w-16 bg-gradient-to-t from-green-500 to-emerald-500 rounded-t-lg mx-auto mb-2"
                      style={{
                        height: `${(prog.salary / Math.max(...data.salaryProgression.map((p: any) => p.salary))) * 300}px`,
                      }}
                    ></div>
                    <p className="text-sm font-semibold">Year {prog.year}</p>
                    <p className="text-xs text-slate-500">
                      ${(prog.salary / 1000).toFixed(0)}k
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills & Opportunities */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8">
                <h2 className="text-2xl font-bold mb-6">Skills You'll Need</h2>
                <div className="space-y-4">
                  {data.requiredSkills.map((skill: any) => (
                    <div key={skill}>
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-semibold">{skill}</h4>
                      </div>
                      <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-red-500"
                          style={{ width: "70%" }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8">
                <h2 className="text-2xl font-bold mb-6">
                  Market Opportunities
                </h2>
                <div className="space-y-4">
                  {data.alternativePaths.slice(0, 3).map((opp: any) => (
                    <div
                      key={opp.role}
                      className="p-4 bg-slate-50 dark:bg-slate-700 rounded-lg"
                    >
                      <h4 className="font-semibold mb-2">{opp.role}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                        Success: {opp.probability}% | Timeline: {opp.timeline}{" "}
                        months
                      </p>
                      <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-600 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-500"
                          style={{ width: `${opp.probability}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Insights */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 rounded-2xl border border-blue-200 dark:border-blue-800 p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <BarChart3 className="w-6 h-6 text-blue-600" />
                Personalized Insights
              </h2>
              <div className="space-y-4">
                {data.insights.map((insight: string, idx: number) => (
                  <div
                    key={idx}
                    className="p-4 bg-white dark:bg-slate-800 rounded-lg"
                  >
                    <p className="text-slate-700 dark:text-slate-300">
                      {insight}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Empty State */}
        {!loading && !data && (
          <div className="text-center py-12">
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-4">
              Go back to the dashboard and fill in your target role to get a
              career forecast
            </p>
            <Link
              to="/dashboard"
              className="px-6 py-3 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition"
            >
              Return to Dashboard
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
