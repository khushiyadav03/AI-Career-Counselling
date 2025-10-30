import { useState } from "react";
import {
  Zap,
  Brain,
  Target,
  CheckCircle,
  ArrowRight,
  BookOpen,
  Clock,
  BarChart3,
} from "lucide-react";
import { SAMPLE_AI_GENERATED_PATH } from "../../shared/mockData";
import { Link } from "react-router-dom";

export default function PathGenerator() {
  const [step, setStep] = useState<"form" | "loading" | "result">("form");
  const [formData, setFormData] = useState({
    currentSkills: "",
    targetRole: "",
    pace: "moderate",
    hoursPerWeek: "10",
  });
  const [generatedPath, setGeneratedPath] = useState(SAMPLE_AI_GENERATED_PATH);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleGeneratePath = async () => {
    setStep("loading");
    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setStep("result");
  };

  if (step === "form") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 p-6">
        <div className="max-w-2xl mx-auto py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl mb-4">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold mb-4">
              Generate Your AI Learning Path
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Let our AI analyze your goals and create a personalized roadmap
              for success
            </p>
          </div>

          {/* Form */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 space-y-6">
            {/* Current Skills */}
            <div>
              <label className="block text-sm font-semibold mb-3">
                What skills do you have now?
              </label>
              <input
                type="text"
                name="currentSkills"
                value={formData.currentSkills}
                onChange={handleInputChange}
                placeholder="e.g., JavaScript, React, HTML/CSS"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Target Role */}
            <div>
              <label className="block text-sm font-semibold mb-3">
                What's your dream role?
              </label>
              <input
                type="text"
                name="targetRole"
                value={formData.targetRole}
                onChange={handleInputChange}
                placeholder="e.g., Full-Stack Developer, Data Scientist, DevOps Engineer"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Learning Pace */}
            <div>
              <label className="block text-sm font-semibold mb-3">
                Your learning pace?
              </label>
              <select
                name="pace"
                value={formData.pace}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="slow">Slow & Steady (5 hours/week)</option>
                <option value="moderate">Moderate (10 hours/week)</option>
                <option value="fast">Fast Track (20+ hours/week)</option>
              </select>
            </div>

            {/* Hours Per Week */}
            <div>
              <label className="block text-sm font-semibold mb-3">
                Hours per week available?
              </label>
              <input
                type="number"
                name="hoursPerWeek"
                value={formData.hoursPerWeek}
                onChange={handleInputChange}
                min="1"
                max="168"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGeneratePath}
              className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all flex items-center justify-center gap-2 group"
            >
              Generate My Path
              <Zap className="w-5 h-5 group-hover:animate-pulse" />
            </button>

            {/* Info */}
            <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
              <p className="text-sm text-slate-700 dark:text-slate-300">
                💡 Our AI analyzes thousands of successful learning paths to
                create your personalized roadmap. This usually takes 1-2
                minutes.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === "loading") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 flex items-center justify-center p-6">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl mb-6 animate-spin">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-3">Analyzing Your Profile...</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-md">
            Our AI is creating your personalized learning path based on your
            goals and preferences
          </p>
        </div>
      </div>
    );
  }

  // Result View
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 p-6">
      <div className="max-w-4xl mx-auto py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            ✨ Your Personalized Learning Path
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            {generatedPath.title}
          </p>
        </div>

        {/* Path Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
            <Clock className="w-6 h-6 text-primary mb-3" />
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              Duration
            </p>
            <p className="text-2xl font-bold">{generatedPath.duration}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
            <Target className="w-6 h-6 text-primary mb-3" />
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              Difficulty
            </p>
            <p className="text-2xl font-bold">{generatedPath.difficulty}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
            <BookOpen className="w-6 h-6 text-primary mb-3" />
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              Skills
            </p>
            <p className="text-2xl font-bold">{generatedPath.skills.length}</p>
          </div>
        </div>

        {/* Path Description */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 mb-8">
          <p className="text-lg text-slate-700 dark:text-slate-300 mb-6">
            {generatedPath.description}
          </p>

          {/* Skills to Learn */}
          <div className="mb-8">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Zap size={20} className="text-primary" />
              Skills You'll Master
            </h3>
            <div className="flex flex-wrap gap-3">
              {generatedPath.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-full text-sm font-semibold"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Milestones */}
        <div className="space-y-6 mb-8">
          <h2 className="text-2xl font-bold">📍 Your Milestones</h2>
          {generatedPath.milestones.map((milestone, idx) => (
            <div
              key={milestone.id}
              className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white ${
                      milestone.completed
                        ? "bg-green-500"
                        : "bg-gradient-to-br from-primary to-secondary"
                    }`}
                  >
                    {idx + 1}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                    {milestone.title}
                    {milestone.completed && (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    )}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    {milestone.description}
                  </p>

                  {/* Tasks */}
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Tasks:
                    </p>
                    {milestone.tasks.map((task) => (
                      <div
                        key={task.id}
                        className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-700 rounded-lg"
                      >
                        <div
                          className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                            task.completed
                              ? "bg-green-500 border-green-500"
                              : "border-slate-300 dark:border-slate-500"
                          }`}
                        >
                          {task.completed && (
                            <CheckCircle className="w-4 h-4 text-white" />
                          )}
                        </div>
                        <span className="text-sm">{task.title}</span>
                        {task.dueDate && (
                          <span className="text-xs text-slate-500 ml-auto">
                            {task.dueDate}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Resources */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 mb-8">
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <BarChart3 size={20} className="text-primary" />
            Recommended Resources
          </h3>
          <div className="space-y-3">
            {generatedPath.resources.map((resource) => (
              <a
                key={resource.id}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 bg-slate-50 dark:bg-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600 transition border border-slate-200 dark:border-slate-600"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {resource.title}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {resource.type}
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-primary flex-shrink-0" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => setStep("form")}
            className="flex-1 px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition"
          >
            Generate Different Path
          </button>
          <button className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition flex items-center justify-center gap-2 group">
            Start Learning
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
