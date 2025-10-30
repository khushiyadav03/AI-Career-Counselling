import { useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Users,
  Calendar,
  BarChart3,
  MessageCircle,
  CheckCircle,
  Trophy,
  ArrowLeft,
} from "lucide-react";
import { api } from "@/lib/api";

export default function LearningCohorts() {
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
    const fetchLearningCohorts = async () => {
      try {
        setLoading(true);
        const json = await api.learningCohorts();
        setData(json.cohorts || json);
      } catch (err) {
        setError("Failed to fetch learning cohorts");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchLearningCohorts();
  }, []);

  const cohorts = data || [];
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
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl mb-4">
            <Users className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-3">Learning Cohorts</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            {userInput.skills
              ? `Cohorts for: ${userInput.skills}`
              : "Learn together with peers, stay accountable, and grow as a community"}
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl animate-spin mb-4">
              <Users className="w-6 h-6 text-white" />
            </div>
            <p className="text-lg font-semibold">
              Loading learning cohorts...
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
        {!loading && cohorts.length > 0 && (
          <>

            {/* My Active Cohorts */}
            <h2 className="text-2xl font-bold mb-6">Your Active Cohorts</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              {cohorts.map((cohort) => (
                <div
                  key={cohort.id}
                  className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-xl transition"
                >
                  {/* Header */}
                  <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-6 text-white">
                    <h3 className="text-xl font-bold mb-2">{cohort.name}</h3>
                    <p className="text-cyan-100">{cohort.groupGoal}</p>
                  </div>

                  <div className="p-6">
                    {/* Instructor & Members */}
                    <div className="mb-6">
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-2 font-semibold">
                        Instructor
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-400 to-slate-600 flex items-center justify-center text-white font-bold text-sm">
                          {cohort.instructor.avatar}
                        </div>
                        <div>
                          <p className="font-semibold">
                            {cohort.instructor.fullName}
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-400">
                            {cohort.instructor.expertise.join(", ")}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Progress */}
                    <div className="mb-6">
                      <div className="flex justify-between items-center mb-2">
                        <p className="font-semibold">Cohort Progress</p>
                        <span className="text-2xl font-bold text-cyan-600">
                          {cohort.currentProgress}%
                        </span>
                      </div>
                      <div className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
                          style={{ width: `${cohort.currentProgress}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-3 mb-6">
                      <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-3 text-center">
                        <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                          Members
                        </p>
                        <p className="text-2xl font-bold">
                          {cohort.members.length}
                        </p>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-3 text-center">
                        <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                          Engagement
                        </p>
                        <p className="text-2xl font-bold text-blue-600">
                          {cohort.memberEngagement}%
                        </p>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-3 text-center">
                        <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                          Success
                        </p>
                        <p className="text-2xl font-bold text-green-600">
                          {cohort.successRate}%
                        </p>
                      </div>
                    </div>

                    {/* Members */}
                    <div className="mb-6">
                      <p className="font-semibold mb-3 flex items-center gap-2">
                        <Users size={18} />
                        Cohort Members
                      </p>
                      <div className="space-y-2">
                        {cohort.members.slice(0, 3).map((member) => (
                          <div
                            key={member.id}
                            className="flex items-center gap-2 p-2 bg-slate-50 dark:bg-slate-700 rounded"
                          >
                            <div className="w-8 h-8 rounded-full bg-slate-400 flex items-center justify-center text-white text-xs font-bold">
                              {member.avatar}
                            </div>
                            <span className="text-sm">{member.fullName}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Next Milestone */}
                    {cohort.sharedMilestones.some((m) => !m.completed) && (
                      <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg">
                        <p className="text-sm font-semibold text-blue-700 dark:text-blue-300 mb-2 flex items-center gap-2">
                          <CheckCircle size={16} />
                          Next Milestone
                        </p>
                        <p className="text-sm font-bold">
                          {cohort.sharedMilestones.find((m) => !m.completed)?.title}
                        </p>
                      </div>
                    )}

                    <button className="w-full py-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transition">
                      View Cohort
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Cohort Suggestions */}
            <h2 className="text-2xl font-bold mb-6">Recommended Cohorts</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {[
                {
                  name: "System Design Mastery - March 2024",
                  topic: "Advanced System Design",
                  instructor: "Dr. Lisa Wong",
                  members: 24,
                  startDate: "2024-03-01",
                  matchScore: 94,
                  description:
                    "Deep dive into system design for senior engineer interviews",
                  status: "Starting Soon",
                },
                {
                  name: "DevOps Fundamentals",
                  topic: "Docker, Kubernetes & CI/CD",
                  instructor: "Alex Torres",
                  members: 18,
                  startDate: "2024-03-15",
                  matchScore: 87,
                  description: "Master containerization and orchestration",
                  status: "Coming Soon",
                },
              ].map((cohort, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 hover:shadow-lg transition"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold mb-1">{cohort.name}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                        {cohort.topic}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-cyan-600">
                        {cohort.matchScore}%
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        Match
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-700 dark:text-slate-300 mb-4">
                    {cohort.description}
                  </p>

                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <Users size={16} className="text-slate-600" />
                      <span className="text-sm">{cohort.members} members</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-slate-600" />
                      <span className="text-sm">
                        {new Date(cohort.startDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm mb-4 text-slate-600 dark:text-slate-400">
                    <span className="font-semibold text-cyan-600">Instructor:</span>{" "}
                    {cohort.instructor}
                  </p>

                  <div className="flex gap-2">
                    <button className="flex-1 py-2 border-2 border-cyan-600 text-cyan-600 rounded-lg font-semibold hover:bg-cyan-50 dark:hover:bg-cyan-950 transition">
                      Details
                    </button>
                    <button className="flex-1 py-2 bg-cyan-600 text-white rounded-lg font-semibold hover:bg-cyan-700 transition">
                      Join Waitlist
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Benefits of Cohorts */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 mb-8">
              <h2 className="text-2xl font-bold mb-6">
                Why Join a Learning Cohort?
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    icon: "👥",
                    title: "Accountability Partners",
                    description:
                      "Stay motivated with peers working toward the same goals",
                  },
                  {
                    icon: "🎯",
                    title: "Structured Learning",
                    description:
                      "Follow a curated curriculum with clear milestones",
                  },
                  {
                    icon: "💬",
                    title: "Community Support",
                    description:
                      "Ask questions and learn from peers with diverse perspectives",
                  },
                  {
                    icon: "🏆",
                    title: "Group Achievements",
                    description:
                      "Celebrate milestones together and boost motivation",
                  },
                  {
                    icon: "📈",
                    title: "Peer Learning",
                    description:
                      "Learn from each other's experiences and solutions",
                  },
                  {
                    icon: "🤝",
                    title: "Network Building",
                    description: "Build lasting relationships with fellow learners",
                  },
                ].map((benefit, idx) => (
                  <div
                    key={idx}
                    className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-600 rounded-lg border border-slate-200 dark:border-slate-600"
                  >
                    <div className="text-4xl mb-3">{benefit.icon}</div>
                    <h4 className="font-bold mb-2">{benefit.title}</h4>
                    <p className="text-sm text-slate-700 dark:text-slate-300">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Success Stories */}
            <div className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-950/30 dark:to-blue-950/30 rounded-2xl border border-cyan-200 dark:border-cyan-800 p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Trophy className="w-6 h-6 text-yellow-600" />
                Cohort Success Stories
              </h2>

              <div className="space-y-4">
                {[
                  {
                    name: "React Mastery Circle - Batch 4",
                    story:
                      "Our cohort went from struggling with hooks to shipping production apps. The group accountability was the game-changer!",
                    participants: 16,
                    successRate: 94,
                  },
                  {
                    name: "AWS Solutions Architect Program",
                    story:
                      "12 of 14 cohort members passed the AWS certification exam on their first try. Peer study sessions made all the difference.",
                    participants: 14,
                    successRate: 86,
                  },
                ].map((story, idx) => (
                  <div
                    key={idx}
                    className="p-6 bg-white dark:bg-slate-800 rounded-lg border border-cyan-200 dark:border-cyan-800"
                  >
                    <h4 className="font-bold mb-2">{story.name}</h4>
                    <p className="text-slate-700 dark:text-slate-300 mb-4">
                      "{story.story}"
                    </p>
                    <div className="flex items-center gap-6">
                      <div>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          Participants
                        </p>
                        <p className="font-bold">{story.participants}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          Success Rate
                        </p>
                        <p className="font-bold text-green-600">
                          {story.successRate}%
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Empty State */}
        {!loading && cohorts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-4">
              No learning cohorts available yet. Check back later for new cohorts!
            </p>
            <Link
              to="/dashboard"
              className="px-6 py-3 bg-cyan-500 text-white rounded-lg font-semibold hover:bg-cyan-600 transition"
            >
              Return to Dashboard
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
