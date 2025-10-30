import { useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Users,
  Award,
  TrendingUp,
  CheckCircle,
  MessageCircle,
  ArrowLeft,
} from "lucide-react";
import { api } from "@/lib/api";
import { SAMPLE_MENTOR_MATCHES } from "@shared/mockData";

export default function MentorMatching() {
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
    const fetchMentorMatches = async () => {
      try {
        setLoading(true);
        const json = await api.mentorMatches();
        setData(json.matches || json);
      } catch (err) {
        setError("Failed to fetch mentor matches");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMentorMatches();
  }, []);

  const mentorMatches = data || [];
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
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-2xl mb-4">
            <Users className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-3">Find Your Perfect Mentor</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            {userInput.skills
              ? `AI-powered matching for: ${userInput.skills}`
              : "AI-powered matching based on learning style, expertise, and personality compatibility"}
            {userInput.targetRole && ` targeting ${userInput.targetRole}`}
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-2xl animate-spin mb-4">
              <Users className="w-6 h-6 text-white" />
            </div>
            <p className="text-lg font-semibold">
              Finding your perfect mentor matches...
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
        {!loading && mentorMatches.length > 0 && (
          <>

            {/* Top Match Card */}
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-950/30 dark:to-blue-950/30 rounded-2xl border-2 border-indigo-200 dark:border-indigo-800 p-8 mb-12">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center text-white text-2xl font-bold">
                      {SAMPLE_MENTOR_MATCHES[0].mentor.avatar}
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold">
                        {mentorMatches[0].mentor.fullName}
                      </h2>
                      <p className="text-slate-600 dark:text-slate-400">
                        {mentorMatches[0].mentor.expertise.join(", ")}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-indigo-600 mb-2">
                    {mentorMatches[0].compatibilityScore}%
                  </div>
                  <div className="text-sm font-semibold text-indigo-600">
                    Compatibility Match
                  </div>
                </div>
              </div>

              <p className="text-lg mb-6">
                {mentorMatches[0].mentor.bio}
              </p>

              {/* Match Details */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white dark:bg-slate-800 rounded-lg p-4">
                  <div className="text-2xl font-bold text-indigo-600 mb-1">
                    {mentorMatches[0].learningStyleMatch}%
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Learning Style
                  </div>
                </div>
                <div className="bg-white dark:bg-slate-800 rounded-lg p-4">
                  <div className="text-2xl font-bold text-green-600 mb-1">
                    {mentorMatches[0].expertiseMatch}%
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Expertise Match
                  </div>
                </div>
                <div className="bg-white dark:bg-slate-800 rounded-lg p-4">
                  <div className="text-2xl font-bold text-blue-600 mb-1">
                    {mentorMatches[0].availabilityMatch}%
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Availability
                  </div>
                </div>
                <div className="bg-white dark:bg-slate-800 rounded-lg p-4">
                  <div className="text-2xl font-bold text-purple-600 mb-1">
                    {mentorMatches[0].successRate}%
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Success Rate
                  </div>
                </div>
              </div>

              {/* Mentor Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <Award className="w-5 h-5 text-yellow-500" />
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Level
                    </p>
                    <p className="font-bold">
                      {mentorMatches[0].mentor.level}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-green-500" />
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Points
                    </p>
                    <p className="font-bold">
                      {mentorMatches[0].mentor.points.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-blue-500" />
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Followers
                    </p>
                    <p className="font-bold">
                      {mentorMatches[0].mentor.followers.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-purple-500" />
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Badges
                    </p>
                    <p className="font-bold">
                      {mentorMatches[0].mentor.badges.length}
                    </p>
                  </div>
                </div>
              </div>

              <button className="w-full py-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-indigo-500/50 transition">
                Send Connection Request to{" "}
                {mentorMatches[0].mentor.fullName}
              </button>
            </div>

            {/* Other Matches */}
            <h2 className="text-2xl font-bold mb-6">Other Great Matches for You</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mentorMatches.slice(1).map((match) => (
                <div
                  key={match.mentor.id}
                  className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 hover:shadow-lg transition"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-slate-400 to-slate-600 flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                      {match.mentor.avatar}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-1">
                        {match.mentor.fullName}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                        {match.mentor.expertise.join(", ")}
                      </p>
                      <div className="flex items-center gap-2">
                        <div className="text-3xl font-bold text-indigo-600">
                          {match.compatibilityScore}%
                        </div>
                        <div>
                          <div className="w-32 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-indigo-500"
                              style={{ width: `${match.compatibilityScore}%` }}
                            ></div>
                          </div>
                          <p className="text-xs text-slate-500 mt-1">Match Score</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                    {match.matchReason}
                  </p>

                  <div className="flex gap-3 mb-4">
                    <div className="flex-1">
                      <p className="text-xs text-slate-500 mb-1">Expertise</p>
                      <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-green-500"
                          style={{ width: `${match.expertiseMatch}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-slate-500 mb-1">Availability</p>
                      <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-500"
                          style={{ width: `${match.availabilityMatch}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  <button className="w-full py-2 border-2 border-indigo-600 text-indigo-600 rounded-lg font-semibold hover:bg-indigo-50 dark:hover:bg-indigo-950 transition flex items-center justify-center gap-2">
                    <MessageCircle size={18} />
                    Connect
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Empty State */}
        {!loading && mentorMatches.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-4">
              No mentor matches found. Try updating your skills and preferences in the dashboard.
            </p>
            <Link
              to="/dashboard"
              className="px-6 py-3 bg-indigo-500 text-white rounded-lg font-semibold hover:bg-indigo-600 transition"
            >
              Return to Dashboard
            </Link>
          </div>
        )}

        {/* Success Stories */}
        {!loading && mentorMatches.length > 0 && (
          <div className="mt-16 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-green-600" />
              Success Stories from Mentee Matches
            </h2>
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
                <p className="text-sm text-slate-700 dark:text-slate-300 mb-2">
                  "Being matched with a mentor who understands my learning style
                  was transformational. In 6 months, I went from frustrated junior
                  dev to confident full-stack engineer. The 89% success rate is
                  real!" - Emma W.
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Matched with Dr. Sarah Chen • 6 months ago
                </p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
                <p className="text-sm text-slate-700 dark:text-slate-300 mb-2">
                  "The compatibility assessment was scary accurate. My mentor was
                  available when I needed help and never made me feel dumb. Landed
                  a new job in 4 months!" - James P.
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Matched with Mike Rodriguez • 4 months ago
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
