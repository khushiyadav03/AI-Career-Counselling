import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import {
  Brain,
  Zap,
  Users,
  TrendingUp,
  Shield,
  Smartphone,
  ArrowRight,
  Star,
  CheckCircle,
  Sparkles,
} from "lucide-react";

export default function Index() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Learning Analysis",
      description:
        "Advanced machine learning algorithms analyze your learning behavior, engagement patterns, and performance in real-time to understand your unique learning style.",
      gradient: "from-primary",
    },
    {
      icon: Sparkles,
      title: "Personalized Learning Pathways",
      description:
        "Get customized course recommendations tailored to your learning speed, style, and engagement level. Your education adapts to you, not the other way around.",
      gradient: "from-secondary",
    },
    {
      icon: Users,
      title: "Peer Mentorship Ecosystem",
      description:
        "Connect with experienced mentors and guide junior learners. Our intelligent matching system pairs students with complementary expertise for collaborative growth.",
      gradient: "from-violet-500",
    },
    {
      icon: TrendingUp,
      title: "Gamified Reward System",
      description:
        "Earn points for activity, progress, and mentoring. Climb leaderboards, unlock badges, and access exclusive perks as you advance in your learning journey.",
      gradient: "from-amber-500",
    },
    {
      icon: Shield,
      title: "Enterprise-Grade Security",
      description:
        "Your data is protected with JWT authentication and bcrypt encryption. Industry-standard security practices ensure your information stays safe.",
      gradient: "from-emerald-500",
    },
    {
      icon: Zap,
      title: "Real-Time Recommendations",
      description:
        "Our ML models deploy seamlessly to production, analyzing student cohorts and generating intelligent recommendations that update in real-time.",
      gradient: "from-cyan-500",
    },
  ];

  const stats = [
    { number: "100K+", label: "Active Learners" },
    { number: "500+", label: "Expert Mentors" },
    { number: "1000+", label: "Courses Available" },
    { number: "95%", label: "Success Rate" },
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Computer Science Student",
      quote:
        "MindPath's personalized learning path helped me improve my coding skills 5x faster. The mentorship matches were perfect!",
      avatar: "SC",
    },
    {
      name: "Marcus Johnson",
      role: "ML Engineer & Mentor",
      quote:
        "As a mentor, I love how the platform matches me with students who need exactly what I can teach. It's incredibly rewarding.",
      avatar: "MJ",
    },
    {
      name: "Elena Rodriguez",
      role: "Data Science Enthusiast",
      quote:
        "The gamified reward system keeps me motivated. I've earned 5,000 points and unlocked exclusive advanced courses!",
      avatar: "ER",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse-subtle"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-pulse-subtle" style={{ animationDelay: "1s" }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6 border border-primary/20">
                <Sparkles size={16} className="text-primary" />
                <span className="text-sm font-medium text-primary">
                  Powered by Machine Learning
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                Your Intelligent Learning Mentor
              </h1>

              <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                Experience adaptive education powered by AI. Get personalized learning pathways, connect with mentors, and grow faster with intelligent recommendations.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link
                  to="/signup"
                  className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all flex items-center justify-center gap-2 group"
                >
                  Start Learning Free
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="px-8 py-4 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                  Watch Demo
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {stats.map((stat, idx) => (
                  <div key={idx} className="animate-slide-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                    <p className="text-2xl md:text-3xl font-bold text-primary">
                      {stat.number}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative h-96 lg:h-full animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl border border-primary/10 backdrop-blur-sm p-8 flex flex-col justify-center items-center">
                <div className="text-center space-y-6">
                  <div className="inline-block">
                    <div className="relative w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center text-white shadow-lg">
                      <Brain size={40} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                      AI Learning Analysis
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Real-time behavior tracking & insights
                    </p>
                  </div>
                  <div className="pt-4 space-y-3">
                    <div className="flex items-center gap-3 text-left">
                      <CheckCircle size={18} className="text-primary flex-shrink-0" />
                      <span className="text-sm text-slate-700 dark:text-slate-300">
                        Personalized pathways
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-left">
                      <CheckCircle size={18} className="text-primary flex-shrink-0" />
                      <span className="text-sm text-slate-700 dark:text-slate-300">
                        Expert mentorship
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-left">
                      <CheckCircle size={18} className="text-primary flex-shrink-0" />
                      <span className="text-sm text-slate-700 dark:text-slate-300">
                        Gamified rewards
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Powerful Features for Modern Learning
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Everything you need to transform your educational experience with
              artificial intelligence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  className="p-8 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-primary/30 hover:shadow-lg transition-all duration-300 group animate-slide-up"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${feature.gradient} to-primary/50 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How MindPath Works</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              A seamless journey from signup to personalized learning
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: 1,
                title: "Sign Up",
                description: "Create your account securely with JWT authentication",
              },
              {
                step: 2,
                title: "Take Assessment",
                description: "Complete learning style and skill assessments",
              },
              {
                step: 3,
                title: "AI Analyzes",
                description: "Our ML models analyze your learning patterns",
              },
              {
                step: 4,
                title: "Learn & Grow",
                description: "Get personalized pathways and earn rewards",
              },
            ].map((item, idx) => (
              <div key={idx} className="relative animate-slide-up" style={{ animationDelay: `${idx * 0.15}s` }}>
                <div className="p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary text-white rounded-full flex items-center justify-center font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
                {idx < 3 && (
                  <div className="hidden lg:flex absolute top-12 -right-6 items-center justify-center w-12 h-12 text-primary">
                    <ArrowRight size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What Our Learners Say</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Join thousands of students who have transformed their learning
              journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="p-8 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-primary/30 transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-slate-700 dark:text-slate-300 italic">
                  "{testimonial.quote}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary/10 to-secondary/10 dark:from-primary/5 dark:to-secondary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Learning?</h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-8">
            Join thousands of students using MindPath to accelerate their education with AI-powered personalization.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all flex items-center justify-center gap-2 group"
            >
              Get Started Free
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-all">
              Schedule Demo
            </button>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-6">
            No credit card required. Free forever starter plan.
          </p>
        </div>
      </section>
    </Layout>
  );
}
