import { useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Heart,
  MessageCircle,
  Share2,
  TrendingUp,
  Lightbulb,
  Users,
  ArrowLeft,
} from "lucide-react";
import { api } from "@/lib/api";

export default function SocialIntelligence() {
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
    const fetchSocialIntelligence = async () => {
      try {
        setLoading(true);
        const json = await api.socialIntelligence();
        setData(json.communityInsights || json);
      } catch (err) {
        setError("Failed to fetch social intelligence data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSocialIntelligence();
  }, []);

  const communityInsights = data?.insights || [];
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
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-500 rounded-2xl mb-4">
            <Heart className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-3">
            Social Learning Intelligence
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            {userInput.skills
              ? `Community insights for: ${userInput.skills}`
              : "Discover insights from your community and connect with peers who share your learning journey"}
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-500 rounded-2xl animate-spin mb-4">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <p className="text-lg font-semibold">
              Analyzing community insights...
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

          {/* Community Health Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {communityInsights.map((insight, idx) => (
            <div
              key={idx}
              className={`rounded-xl border p-6 ${
                insight.metric === "Positive Sentiment"
                  ? "bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800"
                  : insight.metric === "Peer Help Rate"
                    ? "bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800"
                    : "bg-purple-50 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800"
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-semibold text-lg">{insight.metric}</h3>
                <TrendingUp
                  className={`w-5 h-5 ${
                    insight.trend === "up"
                      ? "text-green-600 transform"
                      : insight.trend === "down"
                        ? "text-red-600 transform scale-y-[-1]"
                        : "text-slate-600"
                  }`}
                  style={{
                    transform: insight.trend === "down" ? "scaleY(-1)" : "none",
                  }}
                />
              </div>
              <div className="text-4xl font-bold mb-3">
                {insight.metric === "Question Resolution Time"
                  ? `${insight.value}h`
                  : `${insight.value}%`}
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                {insight.insight}
              </p>
            </div>
          ))}
        </div>

        {/* Recommended Posts for You */}
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Lightbulb className="w-6 h-6 text-amber-600" />
            Posts Recommended for You
          </h2>

          <div className="space-y-6">
            {[
              {
                author: "Dr. Sarah Chen",
                avatar: "SC",
                time: "2 hours ago",
                content:
                  "Just published a comprehensive guide on K-Means clustering! 🎯 The algorithm breaks down complex data into meaningful groups.",
                relevance: 94,
                tags: ["ML", "AI", "DataScience"],
                engagement: { likes: 342, comments: 28, shares: 45 },
              },
              {
                author: "Emma Wilson",
                avatar: "EW",
                time: "4 hours ago",
                content:
                  "Completed my first machine learning course! 🚀 The journey from 'What is ML?' to building actual models was challenging but rewarding.",
                relevance: 87,
                tags: ["Achievement", "ML"],
                engagement: { likes: 156, comments: 12, shares: 8 },
              },
            ].map((post, idx) => (
              <div
                key={idx}
                className="p-6 bg-slate-50 dark:bg-slate-700 rounded-lg border border-slate-200 dark:border-slate-600"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-400 to-slate-600 flex items-center justify-center text-white font-bold">
                      {post.avatar}
                    </div>
                    <div>
                      <h3 className="font-bold">{post.author}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {post.time}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600">
                      {post.relevance}%
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Relevance
                    </p>
                  </div>
                </div>

                <p className="text-slate-800 dark:text-slate-200 mb-4">
                  {post.content}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white dark:bg-slate-600 rounded-full text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex gap-6">
                    <button className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-red-500 transition">
                      <Heart size={18} />
                      <span className="text-sm">{post.engagement.likes}</span>
                    </button>
                    <button className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-blue-500 transition">
                      <MessageCircle size={18} />
                      <span className="text-sm">
                        {post.engagement.comments}
                      </span>
                    </button>
                    <button className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-green-500 transition">
                      <Share2 size={18} />
                      <span className="text-sm">{post.engagement.shares}</span>
                    </button>
                  </div>
                  <button className="px-4 py-2 bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-100 rounded-lg text-sm font-semibold hover:bg-blue-200 dark:hover:bg-blue-800 transition">
                    View Post
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Peer Insights */}
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Users className="w-6 h-6 text-indigo-600" />
            Valuable Insights from Your Peers
          </h2>

          <div className="space-y-4">
            {[
              {
                peer: "Emma Wilson",
                insight:
                  "Spaced repetition helped me retain 40% more information. I now review notes after 1, 3, and 7 days.",
                skill: "Learning Technique",
                helpfulness: 89,
              },
              {
                peer: "James Park",
                insight:
                  "Building small projects alongside learning React really solidified my understanding. Try the 'Learn by Building' approach.",
                skill: "Frontend Development",
                helpfulness: 85,
              },
              {
                peer: "Alex Kim",
                insight:
                  "Joining a learning cohort doubled my motivation. Having peers to discuss with makes learning so much fun!",
                skill: "Community Support",
                helpfulness: 92,
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-4 bg-slate-50 dark:bg-slate-700 rounded-lg border border-slate-200 dark:border-slate-600"
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold">{item.peer}</h4>
                  <span className="text-sm font-bold text-green-600">
                    👍 {item.helpfulness}% found helpful
                  </span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 mb-2">
                  "{item.insight}"
                </p>
                <span className="text-xs bg-white dark:bg-slate-600 px-2 py-1 rounded text-slate-700 dark:text-slate-200">
                  {item.skill}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Community Sentiment */}
        <div className="bg-gradient-to-r from-rose-50 to-pink-50 dark:from-rose-950/30 dark:to-pink-950/30 rounded-xl border border-rose-200 dark:border-rose-800 p-8">
          <h2 className="text-2xl font-bold mb-6">
            🎯 Community Sentiment Analysis
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-5xl font-bold text-green-600 mb-2">87%</div>
              <p className="font-semibold mb-2">Positive Sentiment</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Community morale is high! More users are celebrating
                achievements.
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">10%</div>
              <p className="font-semibold mb-2">Neutral Sentiment</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Users sharing learning progress and experiences.
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-amber-600 mb-2">3%</div>
              <p className="font-semibold mb-2">Struggling Areas</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                System Design complexity, Career transition anxiety.
              </p>
            </div>
          </div>

          <div className="mt-8 p-4 bg-white dark:bg-slate-800 rounded-lg">
            <h3 className="font-semibold mb-3">
              💡 How We're Supporting Struggling Learners
            </h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span className="text-sm">
                  Launching a System Design Mentorship Group next week
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span className="text-sm">
                  Creating a Career Transition Support Community
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span className="text-sm">
                  Pairing struggling learners with peer buddies
                </span>
              </li>
            </ul>
          </div>
        </div>
        </>
        )}

        {/* Empty State */}
        {!loading && communityInsights.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-4">
              No community insights available yet. Join the community to see social intelligence data!
            </p>
            <Link
              to="/dashboard"
              className="px-6 py-3 bg-rose-500 text-white rounded-lg font-semibold hover:bg-rose-600 transition"
            >
              Return to Dashboard
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
