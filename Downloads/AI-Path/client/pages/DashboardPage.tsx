import { useState } from "react";
import {
  TrendingUp,
  Award,
  Users,
  BookOpen,
  Zap,
  Target,
  BarChart3,
  PieChart as PieChartIcon,
  AlertCircle,
  Activity,
  Heart,
  Flame,
  Trophy,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  SAMPLE_ANALYTICS,
  SAMPLE_LEADERBOARD,
  SAMPLE_USERS,
} from "../../shared/mockData";
import { Link, useNavigate } from "react-router-dom";

export default function DashboardPage() {
  const currentUser = SAMPLE_USERS.current_user;
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("features");
  const [userInput, setUserInput] = useState({
    skills: "",
    location: "",
    targetRole: "",
  });

  const colors = ["#9945FF", "#00D4FF", "#8B5CF6", "#EC4899"];

  // 9 Feature Cards Configuration
  const features = [
    {
      id: 1,
      title: "Skill Gap Detection",
      description:
        "Identify gaps between your current skills and market demands",
      icon: AlertCircle,
      path: "/skill-gap",
      color: "from-amber-500 to-orange-500",
      gradient:
        "from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30",
    },
    {
      id: 2,
      title: "Adaptive Learning Pace",
      description:
        "Personalized recommendations based on your learning patterns",
      icon: Activity,
      path: "/adaptive-learning",
      color: "from-purple-500 to-pink-500",
      gradient:
        "from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30",
    },
    {
      id: 3,
      title: "Mentor Matching",
      description: "Find your perfect mentor based on compatibility score",
      icon: Users,
      path: "/mentor-matching",
      color: "from-indigo-500 to-blue-500",
      gradient:
        "from-indigo-50 to-blue-50 dark:from-indigo-950/30 dark:to-blue-950/30",
    },
    {
      id: 4,
      title: "Social Learning Intelligence",
      description: "Discover insights from your community and peers",
      icon: Heart,
      path: "/social-learning",
      color: "from-rose-500 to-pink-500",
      gradient:
        "from-rose-50 to-pink-50 dark:from-rose-950/30 dark:to-pink-950/30",
    },
    {
      id: 5,
      title: "Career Path Forecasting",
      description: "Data-driven insights into your career trajectory",
      icon: TrendingUp,
      path: "/career-forecast",
      color: "from-green-500 to-emerald-500",
      gradient:
        "from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30",
    },
    {
      id: 6,
      title: "Skill-Based Ranking",
      description: "Track expertise levels and compete with peers",
      icon: Trophy,
      path: "/skill-ranking",
      color: "from-yellow-500 to-amber-500",
      gradient:
        "from-yellow-50 to-amber-50 dark:from-yellow-950/30 dark:to-amber-950/30",
    },
    {
      id: 7,
      title: "Trending Topics",
      description: "Stay ahead with real-time tech trends and market insights",
      icon: Flame,
      path: "/trending-content",
      color: "from-red-500 to-orange-500",
      gradient:
        "from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30",
    },
    {
      id: 8,
      title: "Burnout Prevention",
      description: "Monitor learning wellness and prevent burnout",
      icon: Heart,
      path: "/burnout-prevention",
      color: "from-green-500 to-teal-500",
      gradient:
        "from-green-50 to-teal-50 dark:from-green-950/30 dark:to-teal-950/30",
    },
    {
      id: 9,
      title: "Learning Cohorts",
      description: "Learn together with peers for accountability and growth",
      icon: Users,
      path: "/learning-cohorts",
      color: "from-cyan-500 to-blue-500",
      gradient:
        "from-cyan-50 to-blue-50 dark:from-cyan-950/30 dark:to-blue-950/30",
    },
  ];

  const handleNavigateWithInput = (path: string) => {
    // Pass user input as state when navigating
    navigate(path, {
      state: {
        userInput,
      },
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Navigation */}
      <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="font-bold text-xl text-primary">
              MindPath
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <Link to="/home" className="text-slate-700 dark:text-slate-300 hover:text-primary transition">
                Feed
              </Link>
              <Link to="/dashboard" className="text-primary font-semibold">
                Dashboard
              </Link>
              <Link to="/messages" className="text-slate-700 dark:text-slate-300 hover:text-primary transition">
                Messages
              </Link>
              <Link to="/profile" className="text-slate-700 dark:text-slate-300 hover:text-primary transition">
                Profile
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/profile" className="px-4 py-2 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition">
              Edit Profile
            </Link>
          </div>
        </div>
      </nav>

      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Learning Dashboard</h1>
            <p className="text-slate-600 dark:text-slate-400">
              Welcome back, {currentUser.fullName}! Access all 9 AI-powered
              features
            </p>
          </div>
          <Link
            to="/path-generator"
            className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all flex items-center gap-2"
          >
            <Zap size={18} />
            Generate AI Path
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            {
              icon: Zap,
              label: "Points",
              value: currentUser.points,
              color: "from-primary",
            },
            {
              icon: Award,
              label: "Level",
              value: `${currentUser.level}`,
              color: "from-secondary",
            },
            {
              icon: BookOpen,
              label: "Courses Done",
              value: "5",
              color: "from-violet-500",
            },
            {
              icon: Users,
              label: "Connections",
              value: "35",
              color: "from-amber-500",
            },
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-primary/30 transition-all"
              >
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${stat.color} to-primary/50 rounded-lg flex items-center justify-center mb-4`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                  {stat.label}
                </p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-slate-200 dark:border-slate-800 overflow-x-auto">
          {["features", "overview", "skills", "leaderboard"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 px-2 capitalize font-medium transition-all whitespace-nowrap ${
                activeTab === tab
                  ? "border-b-2 border-primary text-primary"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              {tab === "features" ? "🚀 All Features" : tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "features" && (
          <>
            {/* User Input Section */}
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold mb-6">
                Personalize Your Experience
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <input
                  type="text"
                  placeholder="e.g., JavaScript, React, Python"
                  value={userInput.skills}
                  onChange={(e) =>
                    setUserInput({ ...userInput, skills: e.target.value })
                  }
                  className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <input
                  type="text"
                  placeholder="e.g., San Francisco, Remote"
                  value={userInput.location}
                  onChange={(e) =>
                    setUserInput({ ...userInput, location: e.target.value })
                  }
                  className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <input
                  type="text"
                  placeholder="e.g., Full-Stack Developer"
                  value={userInput.targetRole}
                  onChange={(e) =>
                    setUserInput({ ...userInput, targetRole: e.target.value })
                  }
                  className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                💡 Provide your current skills, location, and target role to get
                personalized recommendations across all features
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <button
                    key={feature.id}
                    onClick={() => handleNavigateWithInput(feature.path)}
                    className={`p-6 bg-gradient-to-br ${feature.gradient} border border-slate-200 dark:border-slate-700 rounded-2xl hover:shadow-lg transition-all text-left group`}
                  >
                    <div
                      className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                      {feature.description}
                    </p>
                    <div className="flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
                      <span>Explore</span>
                      <ArrowRight size={18} />
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {activeTab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Weekly Activity Chart */}
            <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-lg mb-6 flex items-center gap-2">
                <BarChart3 size={20} className="text-primary" />
                Weekly Activity
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={SAMPLE_ANALYTICS.weeklyProgress}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="day" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "none",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="hours" fill="#9945FF" name="Hours Studied" />
                  <Bar dataKey="posts" fill="#00D4FF" name="Posts Created" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Achievements */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-lg mb-6 flex items-center gap-2">
                <Award size={20} className="text-primary" />
                Achievements
              </h3>
              <div className="space-y-4">
                {SAMPLE_ANALYTICS.achievements.map((achievement, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-lg ${
                      achievement.achieved
                        ? "bg-primary/10 border border-primary/20"
                        : "bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600"
                    }`}
                  >
                    <div className="text-2xl mb-2">{achievement.icon}</div>
                    <p className="font-semibold text-sm">{achievement.label}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {achievement.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "skills" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-lg mb-6">Skill Progress</h3>
              <div className="space-y-6">
                {SAMPLE_ANALYTICS.skillProgress.map((skill) => (
                  <div key={skill.skill}>
                    <div className="flex justify-between items-center mb-2">
                      <p className="font-semibold">{skill.skill}</p>
                      <span className="text-primary font-bold">
                        {skill.progress}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full transition-all"
                        style={{ width: `${skill.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-lg mb-6">Skill Distribution</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={SAMPLE_ANALYTICS.skillProgress}
                    dataKey="progress"
                    nameKey="skill"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                  >
                    {SAMPLE_ANALYTICS.skillProgress.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={colors[index % colors.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === "leaderboard" && (
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
            <h3 className="font-semibold text-lg mb-6 flex items-center gap-2">
              <TrendingUp size={20} className="text-primary" />
              Global Leaderboard
            </h3>
            <div className="space-y-2">
              {SAMPLE_LEADERBOARD.map((entry) => (
                <div
                  key={entry.userId}
                  className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600 transition"
                >
                  <div className="flex items-center gap-4">
                    <span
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
                      {entry.rank}
                    </span>
                    <div>
                      <p className="font-semibold">{entry.name}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Level {entry.level} • {entry.completedCourses} courses
                      </p>
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-primary">
                    {entry.points}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
