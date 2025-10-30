import { useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Award, Trophy, Target, Zap, BarChart3, Medal, ArrowLeft } from "lucide-react";
import { api } from "@/lib/api";

export default function SkillRanking() {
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
    const fetchSkillRankings = async () => {
      try {
        setLoading(true);
        const json = await api.skillRankings();
        setData(json.ranking || json);
      } catch (err) {
        setError("Failed to fetch skill rankings");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSkillRankings();
  }, []);

  const skillRankings = data || {};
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
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-yellow-500 to-amber-500 rounded-2xl mb-4">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-3">Your Skill Rankings</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            {userInput.skills
              ? `Rankings for: ${userInput.skills}`
              : "Track your expertise levels and compete with peers on specific skills"}
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-yellow-500 to-amber-500 rounded-2xl animate-spin mb-4">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <p className="text-lg font-semibold">
              Loading your skill rankings...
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
        {!loading && skillRankings.skills && (
          <>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-950/30 dark:to-amber-950/30 rounded-xl border border-yellow-200 dark:border-yellow-800 p-6">
            <div className="flex items-center gap-3 mb-3">
              <Trophy className="w-6 h-6 text-yellow-600" />
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Overall Rank
              </p>
            </div>
            <p className="text-4xl font-bold text-yellow-600">
              #{skillRankings.overallRank || 127}
            </p>
            <p className="text-xs text-slate-500 mt-2">
              Out of 12,500 learners
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 rounded-xl border border-purple-200 dark:border-purple-800 p-6">
            <div className="flex items-center gap-3 mb-3">
              <Zap className="w-6 h-6 text-purple-600" />
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Total Points
              </p>
            </div>
            <p className="text-4xl font-bold text-purple-600">
              {(skillRankings.overallPoints || 4250).toLocaleString()}
            </p>
            <p className="text-xs text-slate-500 mt-2">+245 this month</p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 rounded-xl border border-blue-200 dark:border-blue-800 p-6">
            <div className="flex items-center gap-3 mb-3">
              <Medal className="w-6 h-6 text-blue-600" />
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Skills Mastered
              </p>
            </div>
            <p className="text-4xl font-bold text-blue-600">
              {skillRankings.skills?.length || 4}
            </p>
            <p className="text-xs text-slate-500 mt-2">Advanced & higher</p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 rounded-xl border border-green-200 dark:border-green-800 p-6">
            <div className="flex items-center gap-3 mb-3">
              <Award className="w-6 h-6 text-green-600" />
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Badges Earned
              </p>
            </div>
            <p className="text-4xl font-bold text-green-600">
              {skillRankings.badges?.length || 2}
            </p>
            <p className="text-xs text-slate-500 mt-2">Special achievements</p>
          </div>
        </div>

        {/* Skills Breakdown */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">
            Your Skills & Mastery Levels
          </h2>

          <div className="space-y-8">
            {(skillRankings.skills || []).map((skill) => (
              <div key={skill.skillName}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-bold mb-1">
                      {skill.skillName}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {skill.projectsCompleted} projects •{" "}
                      {skill.certificationsEarned.length} certifications
                    </p>
                  </div>
                  <div className="text-right">
                    <span
                      className={`px-4 py-2 rounded-full text-sm font-semibold ${
                        skill.masteryLevel === "expert"
                          ? "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-100"
                          : skill.masteryLevel === "advanced"
                            ? "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-100"
                            : skill.masteryLevel === "intermediate"
                              ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-100"
                              : "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-100"
                      }`}
                    >
                      {skill.masteryLevel.charAt(0).toUpperCase() +
                        skill.masteryLevel.slice(1)}
                    </span>
                    <p className="text-2xl font-bold mt-2">
                      #
                      {
                        skillRankings.skillSpecificRanks?.[
                          skill.skillName
                        ] || 89
                      }
                    </p>
                    <p className="text-xs text-slate-500">skill rank</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mb-2">
                  <div
                    className={`h-full transition-all ${
                      skill.masteryLevel === "expert"
                        ? "bg-red-500"
                        : skill.masteryLevel === "advanced"
                          ? "bg-orange-500"
                          : skill.masteryLevel === "intermediate"
                            ? "bg-yellow-500"
                            : "bg-blue-500"
                    }`}
                    style={{ width: `${skill.progress}%` }}
                  ></div>
                </div>

                <div className="flex justify-between items-center">
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {skill.progress}% to next level
                  </p>
                  <p className="text-xs text-slate-500">
                    {skill.peersAtLevel.toLocaleString()} peers at this level
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Badges */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Achievement Badges</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {(skillRankings.badges || []).map((badge) => (
              <div
                key={badge.badge}
                className="text-center p-6 bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-950/30 dark:to-amber-950/30 rounded-lg border border-yellow-200 dark:border-yellow-800"
              >
                <div className="text-5xl mb-3">⭐</div>
                <h4 className="font-bold mb-2">{badge.badge}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {badge.skill}
                  <br />
                  {new Date(badge.awardedDate).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Skill-Specific Leaderboards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {["JavaScript", "React"].map((skill) => (
            <div
              key={skill}
              className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8"
            >
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <BarChart3 className="w-6 h-6" />
                {skill} Leaderboard
              </h3>

              <div className="space-y-3">
                {[
                  { rank: 1, name: "Alex Kim", level: "Expert", points: 8750 },
                  {
                    rank: 2,
                    name: "Jordan Smith",
                    level: "Advanced",
                    points: 7890,
                  },
                  {
                    rank: 3,
                    name: "Casey Taylor",
                    level: "Advanced",
                    points: 7120,
                  },
                  {
                    rank: 127,
                    name: "You",
                    level: "Advanced",
                    points: 4250,
                    highlight: true,
                  },
                ].map((entry) => (
                  <div
                    key={entry.rank}
                    className={`p-4 rounded-lg border transition ${
                      entry.highlight
                        ? "bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 border-blue-200 dark:border-blue-800"
                        : "bg-slate-50 dark:bg-slate-700 border-slate-200 dark:border-slate-600"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                            entry.rank === 1
                              ? "bg-yellow-500"
                              : entry.rank === 2
                                ? "bg-gray-400"
                                : entry.rank === 3
                                  ? "bg-orange-600"
                                  : "bg-slate-400"
                          }`}
                        >
                          {entry.rank <= 3
                            ? ["🥇", "🥈", "🥉"][entry.rank - 1]
                            : entry.rank}
                        </div>
                        <div>
                          <p className="font-bold">{entry.name}</p>
                          <p className="text-xs text-slate-600 dark:text-slate-400">
                            {entry.level}
                          </p>
                        </div>
                      </div>
                      <p className="text-lg font-bold">
                        {entry.points.toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Next Milestone */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-8 text-white">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">🎯 Next Milestone</h2>
              <p className="text-purple-100">
                You're on track to reach the next level
              </p>
            </div>
            <Target className="w-12 h-12 opacity-30" />
          </div>

          <div className="bg-white/20 rounded-lg p-6 backdrop-blur">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-purple-100 text-sm mb-2">Current Level</p>
                <p className="text-3xl font-bold">Advanced</p>
                <p className="text-xs text-purple-100 mt-2">JavaScript</p>
              </div>
              <div>
                <p className="text-purple-100 text-sm mb-2">
                  Progress to Expert
                </p>
                <div className="w-full h-3 bg-white/30 rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full bg-white"
                    style={{ width: "82%" }}
                  ></div>
                </div>
                <p className="text-sm font-bold">82% complete</p>
              </div>
              <div>
                <p className="text-purple-100 text-sm mb-2">
                  Estimated Timeline
                </p>
                <p className="text-3xl font-bold">4-6 weeks</p>
                <p className="text-xs text-purple-100 mt-2">At current pace</p>
              </div>
            </div>
          </div>
        </div>
        </>
        )}

        {/* Empty State */}
        {!loading && !skillRankings.skills && (
          <div className="text-center py-12">
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-4">
              No skill rankings available yet. Start learning to see your rankings!
            </p>
            <Link
              to="/dashboard"
              className="px-6 py-3 bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 transition"
            >
              Return to Dashboard
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
