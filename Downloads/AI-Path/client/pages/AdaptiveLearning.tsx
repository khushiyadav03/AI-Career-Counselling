import { useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Activity,
  TrendingUp,
  Zap,
  Calendar,
  BarChart3,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import { api } from "@/lib/api";

export default function AdaptiveLearning() {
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
    const fetchAdaptivePace = async () => {
      try {
        setLoading(true);
        const json = await api.adaptivePace();
        setData(json);
      } catch (err) {
        setError("Failed to fetch adaptive learning data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAdaptivePace();
  }, []);

  const profile = data?.profile;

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
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl mb-4">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-3">
            Your Adaptive Learning Profile
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            {userInput.skills
              ? `Personalized for: ${userInput.skills}`
              : "Personalized recommendations based on your learning patterns and performance"}
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl animate-spin mb-4">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <p className="text-lg font-semibold">
              Analyzing your learning patterns...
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
        {!loading && profile && (
          <>

          {/* Current Pace & Adaptive Score */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 rounded-xl border border-purple-200 dark:border-purple-800 p-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Current Pace</h3>
                <Zap className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-4xl font-bold text-purple-600 mb-2 capitalize">
                {profile.currentPace}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {profile.averageTimePerSession} min per session
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 rounded-xl border border-blue-200 dark:border-blue-800 p-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Comprehension</h3>
                <BarChart3 className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {profile.averageComprehension}%
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Average understanding score
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 rounded-xl border border-green-200 dark:border-green-800 p-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Adaptive Score</h3>
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-4xl font-bold text-green-600 mb-2">
                {profile.adaptiveScore}/100
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Overall learning efficiency
              </p>
            </div>
          </div>

        {/* Learning Insights */}
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">📊 Your Learning Profile</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-blue-600" />
                Consistency Metrics
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Learning Streak</span>
                    <span className="text-sm font-bold text-green-600">
                      {profile.consistencyStreak} days
                    </span>
                  </div>
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500"
                      style={{ width: "85%" }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">
                      Session Consistency
                    </span>
                    <span className="text-sm font-bold text-blue-600">92%</span>
                  </div>
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500"
                      style={{ width: "92%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-600" />
                Recommended Adjustments
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span className="text-sm">
                    Keep current pace - excellent performance
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span className="text-sm">
                    45-50 min sessions are optimal for you
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span className="text-sm">
                    Consider taking slightly harder challenges
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Recent Sessions */}
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Calendar className="w-6 h-6" />
            Recent Learning Sessions
          </h2>
          <div className="space-y-4">
            {profile.sessions.map((session, idx) => (
              <div
                key={idx}
                className="p-4 bg-slate-50 dark:bg-slate-700 rounded-lg border border-slate-200 dark:border-slate-600"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-semibold">
                      {session.topicsLearned.join(", ")}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {new Date(session.date).toLocaleDateString()}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      session.engagementLevel === "high"
                        ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-100"
                        : session.engagementLevel === "medium"
                          ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-100"
                          : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-100"
                    }`}
                  >
                    {session.engagementLevel} engagement
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                      Time Spent
                    </p>
                    <p className="font-bold">{session.timeSpent} min</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                      Comprehension
                    </p>
                    <p className="font-bold text-blue-600">
                      {session.comprehensionScore}%
                    </p>
                  </div>
                </div>

                <div className="mt-3">
                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-2">
                    Recommendation
                  </p>
                  <span
                    className={`text-sm font-semibold px-2 py-1 rounded ${
                      session.recommendedNextPace === "faster"
                        ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-100"
                        : session.recommendedNextPace === "same"
                          ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-100"
                          : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-100"
                    }`}
                  >
                    Pace:{" "}
                    {session.recommendedNextPace.charAt(0).toUpperCase() +
                      session.recommendedNextPace.slice(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next Session Tips */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">
            💡 Tips for Your Next Session
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-2xl">⏰</span>
              <span>
                Schedule between 10-11 AM when your learning performance peaks
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">📚</span>
              <span>
                Pair new concepts with practical projects for 95% information
                retention
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">⏱️</span>
              <span>
                Stick to 45-50 minute sessions with 5-minute breaks every 25
                minutes
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🎯</span>
              <span>
                Challenge yourself with slightly harder topics to accelerate
                growth
              </span>
            </li>
          </ul>
        </div>
        </>
        )}

        {/* Empty State */}
        {!loading && !profile && (
          <div className="text-center py-12">
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-4">
              No learning data available yet. Start learning to see your adaptive profile!
            </p>
            <Link
              to="/dashboard"
              className="px-6 py-3 bg-purple-500 text-white rounded-lg font-semibold hover:bg-purple-600 transition"
            >
              Return to Dashboard
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
