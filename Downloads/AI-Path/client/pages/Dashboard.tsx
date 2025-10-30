import { useState } from "react";
import Layout from "@/components/Layout";
import {
  TrendingUp,
  Award,
  Users,
  BookOpen,
  Zap,
  Target,
  MessageSquare,
  Settings,
} from "lucide-react";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const userStats = {
    totalPoints: 2450,
    rank: 127,
    completedCourses: 5,
    totalLearners: 12500,
  };

  const recentCourses = [
    {
      id: 1,
      title: "Advanced React Patterns",
      progress: 75,
      instructor: "Dr. Sarah Chen",
      nextDeadline: "in 3 days",
    },
    {
      id: 2,
      title: "Machine Learning Fundamentals",
      progress: 45,
      instructor: "Prof. Marcus Johnson",
      nextDeadline: "in 1 week",
    },
    {
      id: 3,
      title: "Web Design Masterclass",
      progress: 30,
      instructor: "Alex Rodriguez",
      nextDeadline: "in 5 days",
    },
  ];

  const recommendations = [
    {
      id: 1,
      title: "TypeScript for Scalable Web Apps",
      reason: "Based on your React progress",
      difficulty: "Intermediate",
      timeToComplete: "4 weeks",
    },
    {
      id: 2,
      title: "Data Visualization with D3.js",
      reason: "Complements your ML learning",
      difficulty: "Advanced",
      timeToComplete: "6 weeks",
    },
    {
      id: 3,
      title: "Mentoring Essentials",
      reason: "You're ready to mentor others!",
      difficulty: "Beginner",
      timeToComplete: "2 weeks",
    },
  ];

  const mentors = [
    {
      id: 1,
      name: "Dr. Sarah Chen",
      expertise: "React, Frontend Architecture",
      availability: "Online now",
      rating: 4.9,
    },
    {
      id: 2,
      name: "Marcus Johnson",
      expertise: "ML, Data Science",
      availability: "Next: Tomorrow 2PM",
      rating: 5.0,
    },
    {
      id: 3,
      name: "Elena Rodriguez",
      expertise: "Full Stack, DevOps",
      availability: "Online now",
      rating: 4.8,
    },
  ];

  const achievements = [
    { icon: "🔥", label: "Streak Master", desc: "7-day learning streak" },
    { icon: "🎯", label: "Goal Crusher", desc: "Completed 5 courses" },
    { icon: "👥", label: "Team Player", desc: "Mentored 3 students" },
    { icon: "⚡", label: "Speed Learner", desc: "Completed course in record time" },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12">
            <div>
              <h1 className="text-4xl font-bold mb-2">Welcome back, Alex! 👋</h1>
              <p className="text-slate-600 dark:text-slate-400">
                You're making great progress on your learning journey
              </p>
            </div>
            <button className="p-3 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
              <Settings size={24} className="text-slate-700 dark:text-slate-300" />
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              {
                icon: Zap,
                label: "Total Points",
                value: userStats.totalPoints,
                color: "from-primary",
              },
              {
                icon: Award,
                label: "Your Rank",
                value: `#${userStats.rank}`,
                color: "from-secondary",
              },
              {
                icon: BookOpen,
                label: "Courses Completed",
                value: userStats.completedCourses,
                color: "from-violet-500",
              },
              {
                icon: Users,
                label: "Learners Connected",
                value: "12",
                color: "from-amber-500",
              },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-primary/30 transition-all hover:shadow-lg"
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
          <div className="flex gap-2 mb-8 border-b border-slate-200 dark:border-slate-800 overflow-x-auto">
            {["overview", "courses", "mentors", "achievements"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 font-medium transition-all capitalize ${
                  activeTab === tab
                    ? "border-b-2 border-primary text-primary"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Learning Pathways */}
              <div className="lg:col-span-2">
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                      <Target size={24} className="text-primary" />
                      Your Learning Pathways
                    </h2>
                  </div>

                  <div className="space-y-6">
                    {recentCourses.map((course) => (
                      <div
                        key={course.id}
                        className="pb-6 border-b border-slate-200 dark:border-slate-700 last:border-0 last:pb-0"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-semibold text-lg">
                              {course.title}
                            </h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                              Instructor: {course.instructor}
                            </p>
                          </div>
                          <span className="text-sm font-bold text-primary">
                            {course.progress}%
                          </span>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 mb-3">
                          <div
                            className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all"
                            style={{ width: `${course.progress}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          Next deadline: {course.nextDeadline}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 dark:from-primary/5 dark:to-secondary/5 rounded-2xl border border-primary/20 p-6">
                  <h3 className="font-bold text-lg mb-4">Quick Actions</h3>
                  <div className="space-y-3">
                    <button className="w-full px-4 py-3 bg-primary text-white rounded-lg font-medium hover:shadow-lg hover:shadow-primary/50 transition-all flex items-center justify-center gap-2">
                      <BookOpen size={18} />
                      Browse Courses
                    </button>
                    <button className="w-full px-4 py-3 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-lg font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center justify-center gap-2">
                      <MessageSquare size={18} />
                      Find Mentor
                    </button>
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="font-bold text-lg mb-4">AI Insights</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1.5"></div>
                      <p className="text-slate-600 dark:text-slate-400">
                        Your optimal study time is 10-11 AM
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-secondary flex-shrink-0 mt-1.5"></div>
                      <p className="text-slate-600 dark:text-slate-400">
                        You excel in project-based learning
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-violet-500 flex-shrink-0 mt-1.5"></div>
                      <p className="text-slate-600 dark:text-slate-400">
                        Mentor match success: 92%
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "courses" && (
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8">
              <h2 className="text-2xl font-bold mb-6">AI-Recommended Courses</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-8">
                Based on your learning style, progress, and interests
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {recommendations.map((course) => (
                  <div
                    key={course.id}
                    className="p-6 border border-slate-200 dark:border-slate-700 rounded-xl hover:border-primary/30 hover:shadow-lg transition-all"
                  >
                    <h3 className="font-semibold text-lg mb-2">{course.title}</h3>
                    <p className="text-sm text-primary font-medium mb-4">
                      {course.reason}
                    </p>
                    <div className="space-y-2 mb-4 text-sm text-slate-600 dark:text-slate-400">
                      <p>Level: {course.difficulty}</p>
                      <p>Duration: {course.timeToComplete}</p>
                    </div>
                    <button className="w-full px-4 py-2 bg-primary text-white rounded-lg font-medium hover:shadow-lg hover:shadow-primary/50 transition-all">
                      Enroll Now
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "mentors" && (
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8">
              <h2 className="text-2xl font-bold mb-6">Available Mentors</h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {mentors.map((mentor) => (
                  <div
                    key={mentor.id}
                    className="p-6 border border-slate-200 dark:border-slate-700 rounded-xl"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold mb-4">
                      {mentor.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{mentor.name}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                      {mentor.expertise}
                    </p>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-sm">{"⭐".repeat(5)}</span>
                      <span className="text-sm font-medium">{mentor.rating}</span>
                    </div>
                    <p className="text-xs text-primary font-medium mb-4">
                      {mentor.availability}
                    </p>
                    <button className="w-full px-4 py-2 bg-primary text-white rounded-lg font-medium hover:shadow-lg hover:shadow-primary/50 transition-all">
                      Connect
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "achievements" && (
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8">
              <h2 className="text-2xl font-bold mb-6">Your Achievements</h2>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {achievements.map((achievement, idx) => (
                  <div
                    key={idx}
                    className="p-6 border border-slate-200 dark:border-slate-700 rounded-xl text-center hover:border-primary/30 transition-all"
                  >
                    <div className="text-4xl mb-3 text-center">{achievement.icon}</div>
                    <h3 className="font-semibold mb-2">{achievement.label}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {achievement.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-8 bg-gradient-to-r from-primary/10 to-secondary/10 dark:from-primary/5 dark:to-secondary/5 border border-primary/20 rounded-xl text-center">
                <TrendingUp className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Keep the Momentum Going!</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  You're on track to unlock 5 more achievements this month
                </p>
                <button className="px-6 py-2 bg-primary text-white rounded-lg font-medium hover:shadow-lg hover:shadow-primary/50 transition-all">
                  View All Achievements
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
