import { useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  TrendingUp,
  Flame,
  BookOpen,
  Users,
  Target,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { api } from "@/lib/api";

export default function TrendingContent() {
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
    const fetchTrendingTopics = async () => {
      try {
        setLoading(true);
        const json = await api.trendingTopics();
        setData(json.trendingTopics || json);
      } catch (err) {
        setError("Failed to fetch trending topics");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingTopics();
  }, []);

  const trendingTopics = data || [];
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
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl mb-4">
            <Flame className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-3">Trending Topics in Tech</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            {userInput.skills
              ? `Trending topics relevant to: ${userInput.skills}`
              : "Stay ahead of the curve with real-time market trends and emerging skills"}
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl animate-spin mb-4">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <p className="text-lg font-semibold">
              Loading trending topics...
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
        {!loading && trendingTopics.length > 0 && (
          <>

          {/* Trend Cards */}
          <div className="space-y-6 mb-12">
            {trendingTopics.map((topic) => (
            <div
              key={topic.topic}
              className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-xl transition-all"
            >
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h2 className="text-2xl font-bold">{topic.topic}</h2>
                      <Flame className="w-6 h-6 text-red-500 animate-pulse" />
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Trending until{" "}
                      {new Date(topic.trendingUntil).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-5xl font-bold text-orange-600 mb-2">
                      {topic.momentum}%
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Momentum
                    </p>
                  </div>
                </div>

                {/* Momentum Bar */}
                <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mb-6">
                  <div
                    className="h-full bg-gradient-to-r from-orange-500 to-red-500"
                    style={{ width: `${topic.momentum}%` }}
                  ></div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
                    <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                      Job Postings
                    </p>
                    <p className="text-2xl font-bold text-blue-600">
                      {topic.jobsPosted.toLocaleString()}
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 rounded-lg p-4 border border-green-200 dark:border-green-800">
                    <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                      Salary Impact
                    </p>
                    <p className="text-2xl font-bold text-green-600">
                      +${(topic.salaryImpact / 1000).toFixed(0)}k
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 rounded-lg p-4 border border-purple-200 dark:border-purple-800">
                    <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                      Community Posts
                    </p>
                    <p className="text-2xl font-bold text-purple-600">
                      {topic.communityPosts.toLocaleString()}
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-950/30 dark:to-amber-950/30 rounded-lg p-4 border border-yellow-200 dark:border-yellow-800">
                    <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                      Engagement
                    </p>
                    <p className="text-2xl font-bold text-yellow-600">
                      {topic.engagementRate}%
                    </p>
                  </div>
                </div>

                {/* Skills */}
                <div className="mb-6">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Target size={18} className="text-slate-600" />
                    Related Skills to Learn
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {topic.relatedSkills.map((skill) => (
                      <span
                        key={skill}
                        className="px-4 py-2 bg-gradient-to-r from-orange-100 to-red-100 dark:from-orange-900 dark:to-red-900 text-orange-700 dark:text-orange-100 rounded-full text-sm font-semibold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Resources */}
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <BookOpen size={18} className="text-slate-600" />
                    Top Learning Resources
                  </h3>
                  <div className="space-y-2">
                    {topic.resources.map((resource) => (
                      <a
                        key={resource.id}
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block p-3 bg-slate-50 dark:bg-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600 transition border border-slate-200 dark:border-slate-600 group"
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium group-hover:text-orange-600 transition">
                              {resource.title}
                            </p>
                            <p className="text-xs text-slate-600 dark:text-slate-400 capitalize">
                              {resource.type}
                            </p>
                          </div>
                          <ArrowRight
                            size={18}
                            className="text-slate-400 group-hover:text-orange-600 transition"
                          />
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Upcoming Trends */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-blue-600" />
            Predicted Trends (Next 6 months)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                topic: "Rust for Systems Programming",
                momentum: 82,
                timeline: "Q2 2024",
                reason: "Growing adoption for performance-critical systems",
              },
              {
                topic: "Edge Computing & CDN",
                momentum: 79,
                timeline: "Q3 2024",
                reason: "Decentralized computing gaining traction",
              },
              {
                topic: "Quantum Computing Basics",
                momentum: 65,
                timeline: "Q4 2024",
                reason: "Early adopters preparing for quantum era",
              },
            ].map((trend) => (
              <div
                key={trend.topic}
                className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-600 rounded-lg border border-slate-200 dark:border-slate-600"
              >
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  <p className="text-sm font-bold text-blue-600">
                    {trend.timeline}
                  </p>
                </div>
                <h4 className="font-bold mb-2">{trend.topic}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  {trend.reason}
                </p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-slate-300 dark:bg-slate-500 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500"
                      style={{ width: `${trend.momentum}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-bold">{trend.momentum}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Your Personalized Recommendations */}
        <div className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/30 dark:to-red-950/30 rounded-2xl border border-orange-200 dark:border-orange-800 p-8">
          <h2 className="text-2xl font-bold mb-6">
            🎯 Personalized Trend Recommendations for You
          </h2>

          <div className="space-y-4">
            {[
              {
                trend: "AI/LLM Integration",
                reason: "Highest demand + aligns with your web dev skills",
                action: "Start learning LLM APIs",
              },
              {
                trend: "TypeScript & Type Safety",
                reason: "Complements your JavaScript and React expertise",
                action: "Upgrade your React projects to TypeScript",
              },
              {
                trend: "Cloud Architecture",
                reason: "Essential for Full-Stack roles you're targeting",
                action: "Get AWS Solutions Architect certified",
              },
            ].map((rec, idx) => (
              <div
                key={idx}
                className="p-4 bg-white dark:bg-slate-800 rounded-lg"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-bold text-lg">{rec.trend}</h4>
                  <Flame className="w-5 h-5 text-red-500" />
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                  {rec.reason}
                </p>
                <button className="px-4 py-2 bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-100 rounded-lg text-sm font-semibold hover:bg-orange-200 dark:hover:bg-orange-800 transition">
                  {rec.action}
                </button>
              </div>
            ))}
          </div>
        </div>
        </>
        )}

        {/* Empty State */}
        {!loading && trendingTopics.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-4">
              No trending topics available at the moment. Check back later!
            </p>
            <Link
              to="/dashboard"
              className="px-6 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition"
            >
              Return to Dashboard
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
