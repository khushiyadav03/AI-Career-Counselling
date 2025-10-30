import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  MapPin,
  Briefcase,
  Award,
  BookOpen,
  Users,
  MessageSquare,
  Share2,
  MoreVertical,
  Edit3,
  Save,
  X,
  ArrowLeft,
} from "lucide-react";
import { SAMPLE_USERS, SAMPLE_PATHS } from "../../shared/mockData";

export default function Profile() {
  const [user, setUser] = useState(SAMPLE_USERS.current_user);
  const [activeTab, setActiveTab] = useState("about");
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    fullName: user.fullName,
    bio: user.bio,
    skills: user.skills.join(", "),
    expertise: user.expertise.join(", "),
  });

  const handleSave = () => {
    setUser({
      ...user,
      fullName: editForm.fullName,
      bio: editForm.bio,
      skills: editForm.skills.split(",").map(s => s.trim()).filter(s => s),
      expertise: editForm.expertise.split(",").map(s => s.trim()).filter(s => s),
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditForm({
      fullName: user.fullName,
      bio: user.bio,
      skills: user.skills.join(", "),
      expertise: user.expertise.join(", "),
    });
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition font-semibold"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>
        {/* Profile Header */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden mb-8">
          {/* Cover Image */}
          <div className="h-32 bg-gradient-to-r from-primary to-secondary"></div>

          {/* Profile Info */}
          <div className="px-8 pb-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between -mt-16 mb-6 gap-4">
              <div className="flex items-end gap-4">
                <div className="w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center text-white font-bold text-4xl border-4 border-white dark:border-slate-900">
                  {user.avatar}
                </div>
                <div className="pb-2">
                  <h1 className="text-3xl font-bold">{user.fullName}</h1>
                  <p className="text-slate-600 dark:text-slate-400">
                    {user.role}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                {isEditing ? (
                  <>
                    <button
                      onClick={handleSave}
                      className="px-6 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition flex items-center gap-2"
                    >
                      <Save size={18} />
                      Save
                    </button>
                    <button
                      onClick={handleCancel}
                      className="px-6 py-2 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center gap-2"
                    >
                      <X size={18} />
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => setIsEditing(true)}
                      className="px-6 py-2 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition flex items-center gap-2"
                    >
                      <Edit3 size={18} />
                      Edit Profile
                    </button>
                    <Link to="/messages" className="px-6 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition">
                      Messages
                    </Link>
                  </>
                )}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 p-6 bg-slate-50 dark:bg-slate-800 rounded-xl">
              <div>
                <p className="text-2xl font-bold text-primary">{user.points}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Points
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">{user.level}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Level
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">
                  {user.followers}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Followers
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">
                  {user.following}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Following
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bio and Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Tabs */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div className="flex border-b border-slate-200 dark:border-slate-800">
                {["about", "courses", "posts"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 px-6 py-4 font-medium capitalize transition-all ${activeTab === tab
                      ? "border-b-2 border-b-primary text-primary"
                      : "text-slate-600 dark:text-slate-400"
                      }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="p-8">
                {activeTab === "about" && (
                  <div className="space-y-6">
                    {isEditing ? (
                      <>
                        <div>
                          <label className="block font-semibold mb-2">Full Name</label>
                          <input
                            type="text"
                            value={editForm.fullName}
                            onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </div>
                        <div>
                          <label className="block font-semibold mb-2">Bio</label>
                          <textarea
                            value={editForm.bio}
                            onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                            rows={4}
                            className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                          />
                        </div>
                        <div>
                          <label className="block font-semibold mb-2">Skills (comma-separated)</label>
                          <input
                            type="text"
                            value={editForm.skills}
                            onChange={(e) => setEditForm({ ...editForm, skills: e.target.value })}
                            placeholder="JavaScript, React, Python, Node.js"
                            className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </div>
                        <div>
                          <label className="block font-semibold mb-2">Expertise (comma-separated)</label>
                          <input
                            type="text"
                            value={editForm.expertise}
                            onChange={(e) => setEditForm({ ...editForm, expertise: e.target.value })}
                            placeholder="Web Development, Frontend, Backend"
                            className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <h3 className="font-semibold mb-2">Bio</h3>
                          <p className="text-slate-700 dark:text-slate-300">
                            {user.bio}
                          </p>
                        </div>

                        <div>
                          <h3 className="font-semibold mb-3">Skills</h3>
                          <div className="flex flex-wrap gap-2">
                            {user.skills.map((skill) => (
                              <span
                                key={skill}
                                className="px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-full text-sm font-medium"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {user.expertise.length > 0 && (
                          <div>
                            <h3 className="font-semibold mb-3">Expertise</h3>
                            <div className="flex flex-wrap gap-2">
                              {user.expertise.map((exp) => (
                                <span
                                  key={exp}
                                  className="px-4 py-2 bg-secondary/10 text-secondary border border-secondary/20 rounded-full text-sm font-medium"
                                >
                                  {exp}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            Joined{" "}
                            {new Date(user.joinedDate).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {activeTab === "courses" && (
                  <div className="space-y-4">
                    {SAMPLE_PATHS.slice(0, 2).map((path) => (
                      <div
                        key={path.id}
                        className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:border-primary/30 transition"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-semibold flex items-center gap-2">
                            <BookOpen size={18} className="text-primary" />
                            {path.title}
                          </h4>
                          <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
                            {path.difficulty}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                          {path.description}
                        </p>
                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                            style={{ width: `${path.progress}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-slate-500 mt-2">
                          {path.progress}% Complete
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "posts" && (
                  <div className="text-center py-8">
                    <p className="text-slate-600 dark:text-slate-400">
                      No posts yet. Start sharing your learning journey!
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Badges */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Award size={20} className="text-primary" />
                Badges
              </h3>
              <div className="space-y-2">
                {user.badges.map((badge) => (
                  <div
                    key={badge}
                    className="flex items-center gap-3 p-3 bg-primary/10 rounded-lg"
                  >
                    <span className="text-2xl">⭐</span>
                    <p className="text-sm font-semibold">{badge}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button className="w-full px-4 py-3 flex items-center justify-center gap-2 bg-primary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition">
                <MessageSquare size={18} />
                Message
              </button>
              <button className="w-full px-4 py-3 flex items-center justify-center gap-2 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition">
                <Share2 size={18} />
                Share Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
