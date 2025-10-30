import { useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Heart,
  Zap,
  BarChart3,
  MessageCircle,
  CheckCircle,
  ArrowLeft,
} from "lucide-react";
import { api } from "@/lib/api";

export default function BurnoutPrevention() {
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
    const fetchBurnoutAssessment = async () => {
      try {
        setLoading(true);
        const json = await api.burnoutAssessment();
        setData(json.assessment || json);
      } catch (err) {
        setError("Failed to fetch burnout assessment");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBurnoutAssessment();
  }, []);

  const assessment = data || { riskLevel: "low", riskScore: 22 };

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
            <Heart className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-3">
            Learning Wellness & Burnout Prevention
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            {userInput.skills
              ? `Wellness monitoring for: ${userInput.skills}`
              : "We monitor your learning health and provide personalized support"}
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl animate-spin mb-4">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <p className="text-lg font-semibold">
              Analyzing your wellness data...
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
        {!loading && (
          <>

        {/* Wellness Score */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8">
            <h2 className="text-2xl font-bold mb-6">
              Your Wellness Assessment
            </h2>

            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">Burnout Risk Level</h3>
                <span
                  className={`px-4 py-2 rounded-full font-semibold ${
                    assessment.riskLevel === "low"
                      ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-100"
                      : assessment.riskLevel === "medium"
                        ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-100"
                        : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-100"
                  }`}
                >
                  {assessment.riskLevel.charAt(0).toUpperCase() +
                    assessment.riskLevel.slice(1)}
                </span>
              </div>
              <div className="w-full h-4 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                  className={`h-full ${
                    assessment.riskLevel === "low"
                      ? "bg-green-500"
                      : assessment.riskLevel === "medium"
                        ? "bg-yellow-500"
                        : "bg-red-500"
                  }`}
                  style={{ width: `${assessment.riskScore}%` }}
                ></div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                Risk Score: {assessment.riskScore}/100
              </p>
            </div>

            <div className="space-y-3">
              {[
                { metric: "Energy Level", value: "High", status: "good" },
                { metric: "Motivation", value: "Strong", status: "good" },
                { metric: "Stress Level", value: "Low", status: "good" },
                {
                  metric: "Work-Life Balance",
                  value: "Excellent",
                  status: "good",
                },
              ].map((item) => (
                <div
                  key={item.metric}
                  className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700 rounded-lg"
                >
                  <span className="text-sm font-medium">{item.metric}</span>
                  <span
                    className={`text-sm font-bold ${item.status === "good" ? "text-green-600" : "text-red-600"}`}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 rounded-2xl border border-green-200 dark:border-green-800 p-8">
            <h2 className="text-2xl font-bold mb-6">✨ Great News!</h2>

            <div className="space-y-4">
              {[
                "Your learning sessions are well-distributed throughout the week",
                "You're taking adequate breaks between study sessions",
                "Community engagement is healthy and positive",
                "No signs of fatigue or burnout detected",
                "Maintaining consistent progress without overload",
              ].map((point, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-700 dark:text-slate-300">{point}</p>
                </div>
              ))}
            </div>

            <button className="w-full mt-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition">
              Continue Learning with Confidence
            </button>
          </div>
        </div>

        {/* Wellness Recommendations */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Zap className="w-6 h-6 text-amber-600" />
            Personalized Wellness Suggestions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Become a Mentor",
                description:
                  "Share your knowledge with others to deepen understanding",
                icon: "👥",
                benefit: "Builds confidence & reinforces learning",
              },
              {
                title: "Join a Learning Cohort",
                description: "Connect with peers for structured group learning",
                icon: "🎯",
                benefit: "Increases accountability & motivation",
              },
              {
                title: "Take on Complex Projects",
                description: "Challenge yourself with real-world applications",
                icon: "🚀",
                benefit: "Accelerates growth & prevents stagnation",
              },
              {
                title: "Explore New Topics",
                description: "Diversify your learning to stay engaged",
                icon: "🌟",
                benefit: "Keeps learning fresh & exciting",
              },
            ].map((suggestion, idx) => (
              <div
                key={idx}
                className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-600 rounded-lg border border-slate-200 dark:border-slate-600"
              >
                <div className="text-4xl mb-3">{suggestion.icon}</div>
                <h3 className="font-bold mb-2">{suggestion.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                  {suggestion.description}
                </p>
                <p className="text-xs font-semibold text-green-600 dark:text-green-400">
                  💡 {suggestion.benefit}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Support Resources */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Heart className="w-6 h-6 text-rose-600" />
            Wellness Resources
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Mindfulness for Learners",
                description:
                  "5-minute daily meditation to maintain focus and reduce stress",
                duration: "5-10 min",
              },
              {
                title: "Study Buddy Network",
                description:
                  "Connect with peers for accountability and motivation",
                duration: "Ongoing",
              },
              {
                title: "Time Management Workshop",
                description:
                  "Learn to balance learning with other life priorities",
                duration: "2 hours",
              },
              {
                title: "Healthy Study Habits",
                description:
                  "Build sustainable learning routines that prevent burnout",
                duration: "3 sessions",
              },
              {
                title: "One-on-One Wellness Coaching",
                description:
                  "Personalized guidance from a learning wellness expert",
                duration: "30 min",
              },
              {
                title: "Peer Support Group",
                description:
                  "Weekly check-ins with fellow learners facing similar challenges",
                duration: "1 hour/week",
              },
            ].map((resource, idx) => (
              <div
                key={idx}
                className="p-6 bg-slate-50 dark:bg-slate-700 rounded-lg border border-slate-200 dark:border-slate-600 hover:shadow-lg transition"
              >
                <h4 className="font-bold mb-2">{resource.title}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  {resource.description}
                </p>
                <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                  ⏱️ {resource.duration}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Warning Signs Detection */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-orange-600" />
            Early Warning Signs We Monitor
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                sign: "Declining Engagement",
                indicator: "Decreased login frequency or session time",
                action: "Personalized encouragement & break recommendations",
              },
              {
                sign: "Task Abandonment",
                indicator: "Starting courses but not completing them",
                action: "Pair with peer buddy & adjust pace",
              },
              {
                sign: "Negative Sentiment",
                indicator: "Frustrated or discouraged comments",
                action:
                  "Connect with mentor & suggest lower-pressure activities",
              },
              {
                sign: "Irregular Patterns",
                indicator: "Unusual study schedule changes",
                action: "Reach out with support options & wellness resources",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-6 border border-orange-200 dark:border-orange-800 rounded-lg bg-orange-50/50 dark:bg-orange-950/20"
              >
                <h4 className="font-bold text-orange-700 dark:text-orange-300 mb-2">
                  {item.sign}
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">
                  {item.indicator}
                </p>
                <p className="text-xs bg-white dark:bg-slate-800 p-2 rounded text-slate-600 dark:text-slate-400">
                  <MessageCircle className="w-3 h-3 inline mr-1" />
                  {item.action}
                </p>
              </div>
            ))}
          </div>
        </div>
        </>
        )}
      </div>
    </div>
  );
}
