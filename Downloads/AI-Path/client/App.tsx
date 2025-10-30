import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Landing & Auth Pages
import Landing from "./pages/Landing";
import LoginNew from "./pages/LoginNew";
import SignupNew from "./pages/SignupNew";

// Main App Pages
import Home from "./pages/Home";
import DashboardPage from "./pages/DashboardPage";
import PathGenerator from "./pages/PathGenerator";
import Messages from "./pages/Messages";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

// Feature Pages - 9 New Features
import SkillGap from "./pages/SkillGap";
import AdaptiveLearning from "./pages/AdaptiveLearning";
import MentorMatching from "./pages/MentorMatching";
import SocialIntelligence from "./pages/SocialIntelligence";
import CareerForecast from "./pages/CareerForecast";
import SkillRanking from "./pages/SkillRanking";
import TrendingContent from "./pages/TrendingContent";
import BurnoutPrevention from "./pages/BurnoutPrevention";
import LearningCohorts from "./pages/LearningCohorts";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <Routes>
            {/* Landing Page */}
            <Route path="/" element={<Landing />} />

            {/* Authentication Pages */}
            <Route path="/login" element={<LoginNew />} />
            <Route path="/signup" element={<SignupNew />} />

            {/* Main App Pages */}
            <Route path="/home" element={<Home />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/path-generator" element={<PathGenerator />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/profile" element={<Profile />} />

            {/* Feature 1: Skill Gap Detection */}
            <Route path="/skill-gap" element={<SkillGap />} />

            {/* Feature 2: Adaptive Learning Pace */}
            <Route path="/adaptive-learning" element={<AdaptiveLearning />} />

            {/* Feature 3: Mentor Matching */}
            <Route path="/mentor-matching" element={<MentorMatching />} />

            {/* Feature 4: Social Learning Intelligence */}
            <Route path="/social-learning" element={<SocialIntelligence />} />

            {/* Feature 5: Career Path Forecasting */}
            <Route path="/career-forecast" element={<CareerForecast />} />

            {/* Feature 6: Skill-Based Ranking */}
            <Route path="/skill-ranking" element={<SkillRanking />} />

            {/* Feature 7: Trending Topics & Content */}
            <Route path="/trending-content" element={<TrendingContent />} />

            {/* Feature 8: Burnout Prevention & Wellness */}
            <Route path="/burnout-prevention" element={<BurnoutPrevention />} />

            {/* Feature 9: Learning Cohorts */}
            <Route path="/learning-cohorts" element={<LearningCohorts />} />

            {/* Catch All */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
