import Layout from "@/components/Layout";
import { Users, Target, Zap, Heart } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Student-Centric",
      description: "Every feature is designed with the learner's success in mind",
    },
    {
      icon: Zap,
      title: "AI-Powered",
      description: "Advanced machine learning for truly personalized education",
    },
    {
      icon: Users,
      title: "Community",
      description: "Connect, collaborate, and grow together with peers and mentors",
    },
    {
      icon: Heart,
      title: "Accessible",
      description: "Education should be inclusive and available to everyone",
    },
  ];

  const team = [
    {
      name: "Dr. Sarah Chen",
      role: "Founder & CEO",
      expertise: "ML & Education",
    },
    {
      name: "Marcus Johnson",
      role: "CTO",
      expertise: "Full-Stack Engineering",
    },
    {
      name: "Elena Rodriguez",
      role: "Head of Product",
      expertise: "EdTech & UX",
    },
    {
      name: "Alex Kim",
      role: "ML Research Lead",
      expertise: "Data Science",
    },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-4">
              About <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">MindPath</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              We're building the future of education through artificial intelligence and human connection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-4">
                MindPath was founded with a simple belief: every student deserves a personalized education experience tailored to their unique learning style, pace, and goals.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-4">
                We leverage cutting-edge machine learning and data science to analyze learning patterns, identify knowledge gaps, and recommend personalized learning pathways that help students learn faster and retain more.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-400">
                But technology alone isn't enough. That's why we've built a thriving community of mentors, peers, and educators who support each other every step of the way.
              </p>
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 dark:from-primary/5 dark:to-secondary/5 rounded-2xl p-12 border border-primary/20">
              <div className="space-y-6">
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">10K+</div>
                  <p className="text-slate-600 dark:text-slate-400">Active Learners</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">500+</div>
                  <p className="text-slate-600 dark:text-slate-400">Expert Mentors</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">50M+</div>
                  <p className="text-slate-600 dark:text-slate-400">Learning Data Points Analyzed</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-white dark:bg-slate-900 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-16">Our Values</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, idx) => {
                const Icon = value.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-center"
                  >
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg mb-4">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-semibold mb-2 text-lg">{value.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="text-4xl font-bold text-center mb-16">Our Team</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="text-center p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-primary/30 transition-all"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                <p className="text-primary font-medium text-sm mb-2">{member.role}</p>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  {member.expertise}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-primary/10 to-secondary/10 dark:from-primary/5 dark:to-secondary/5 py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-4">Join Our Mission</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
              Be part of a community transforming education through AI and human connection.
            </p>
            <button className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all">
              Get Started Today
            </button>
          </div>
        </section>
      </div>
    </Layout>
  );
}
