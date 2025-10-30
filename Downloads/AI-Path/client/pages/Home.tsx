import { useState } from "react";
import {
  Heart,
  MessageCircle,
  Share2,
  Image as ImageIcon,
  Link as LinkIcon,
  Search,
  Bell,
  Mail,
  Settings,
  LogOut,
} from "lucide-react";
import {
  SAMPLE_POSTS,
  SAMPLE_USERS,
  SAMPLE_SUGGESTED_MENTORS,
  SAMPLE_LEADERBOARD,
} from "../../shared/mockData";
import { Link } from "react-router-dom";

export default function Home() {
  const currentUser = SAMPLE_USERS.current_user;
  const [posts, setPosts] = useState(SAMPLE_POSTS);
  const [newPostContent, setNewPostContent] = useState("");
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  const handleLikePost = (postId: string) => {
    const newLiked = new Set(likedPosts);
    if (newLiked.has(postId)) {
      newLiked.delete(postId);
    } else {
      newLiked.add(postId);
    }
    setLikedPosts(newLiked);
  };

  const handleCreatePost = () => {
    if (newPostContent.trim()) {
      const newPost = {
        id: `post_${Date.now()}`,
        author: currentUser,
        content: newPostContent,
        type: "text" as const,
        tags: [],
        likes: 0,
        comments: 0,
        shares: 0,
        liked: false,
        createdAt: new Date().toISOString(),
      };
      setPosts([newPost, ...posts]);
      setNewPostContent("");
    }
  };

  return (
    <div className="flex bg-slate-50 dark:bg-slate-950 min-h-screen">
      {/* Left Sidebar - User Profile */}
      <div className="hidden lg:block w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 sticky top-0 h-screen overflow-y-auto p-6">
        <div className="mb-6">
          <div className="w-full h-24 bg-gradient-to-r from-primary to-secondary rounded-lg mb-4"></div>
          <div className="flex items-end gap-3 -mt-10 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-xl border-4 border-white dark:border-slate-900">
              {currentUser.avatar}
            </div>
          </div>
          <h3 className="font-semibold text-lg">{currentUser.fullName}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {currentUser.role}
          </p>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 pt-4 mb-4">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-2xl font-bold text-primary">
                {currentUser.points}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Points
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">
                Lvl {currentUser.level}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Level
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-lg font-bold">{currentUser.followers}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Followers
              </p>
            </div>
            <div>
              <p className="text-lg font-bold">{currentUser.following}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Following
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-3">
            BADGES
          </p>
          <div className="flex flex-wrap gap-2">
            {currentUser.badges.map((badge) => (
              <span
                key={badge}
                className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 max-w-2xl border-r border-slate-200 dark:border-slate-800">
        {/* Header Navigation */}
        <div className="sticky top-0 z-40 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 backdrop-blur-md">
          <div className="px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/" className="font-bold text-xl text-primary">
                MindPath
              </Link>
              <nav className="hidden md:flex items-center gap-6">
                <Link to="/home" className="text-slate-700 dark:text-slate-300 hover:text-primary transition">
                  Feed
                </Link>
                <Link to="/dashboard" className="text-slate-700 dark:text-slate-300 hover:text-primary transition">
                  Dashboard
                </Link>
                <Link to="/messages" className="text-slate-700 dark:text-slate-300 hover:text-primary transition">
                  Messages
                </Link>
                <Link to="/profile" className="text-slate-700 dark:text-slate-300 hover:text-primary transition">
                  Profile
                </Link>
              </nav>
            </div>
            <div className="flex items-center gap-2">
              <Link to="/dashboard" className="px-4 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition">
                Dashboard
              </Link>
              <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
                <Bell
                  size={20}
                  className="text-slate-700 dark:text-slate-300"
                />
              </button>
              <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
                <Mail
                  size={20}
                  className="text-slate-700 dark:text-slate-300"
                />
              </button>
              <Link to="/profile" className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
                <Settings
                  size={20}
                  className="text-slate-700 dark:text-slate-300"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Post Creation */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-4">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold">
                {currentUser.avatar}
              </div>
              <textarea
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                placeholder="Share your learning journey..."
                className="flex-1 bg-slate-100 dark:bg-slate-700 rounded-full px-4 py-3 outline-none focus:ring-2 focus:ring-primary text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 resize-none"
                rows={1}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition">
                  <ImageIcon
                    size={20}
                    className="text-slate-600 dark:text-slate-400"
                  />
                </button>
                <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition">
                  <LinkIcon
                    size={20}
                    className="text-slate-600 dark:text-slate-400"
                  />
                </button>
              </div>
              <button
                onClick={handleCreatePost}
                disabled={!newPostContent.trim()}
                className="px-6 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-primary/50 transition-all"
              >
                Post
              </button>
            </div>
          </div>
        </div>

        {/* Feed Posts */}
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {posts.map((post) => (
            <div
              key={post.id}
              className="p-4 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
            >
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  {post.author.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold">{post.author.fullName}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {post.author.role === "mentor" ? "Mentor • " : ""}
                        {post.author.expertise.join(", ")}
                      </p>
                    </div>
                    <span className="text-xs text-slate-500">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="mt-3 text-slate-900 dark:text-white">
                    {post.content}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-primary hover:underline cursor-pointer text-sm"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-8 mt-4 text-slate-600 dark:text-slate-400 text-sm">
                    <button
                      onClick={() => handleLikePost(post.id)}
                      className={`flex items-center gap-2 hover:text-primary transition ${
                        likedPosts.has(post.id) ? "text-primary" : ""
                      }`}
                    >
                      <Heart
                        size={18}
                        className={
                          likedPosts.has(post.id) ? "fill-primary" : ""
                        }
                      />
                      {post.likes + (likedPosts.has(post.id) ? 1 : 0)}
                    </button>
                    <button className="flex items-center gap-2 hover:text-primary transition">
                      <MessageCircle size={18} />
                      {post.comments}
                    </button>
                    <button className="flex items-center gap-2 hover:text-primary transition">
                      <Share2 size={18} />
                      {post.shares}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Sidebar - Suggestions & Leaderboard */}
      <div className="hidden xl:block w-80 p-6 sticky top-0 h-screen overflow-y-auto space-y-6">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search MindPath..."
            className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-full border-0 focus:ring-2 focus:ring-primary outline-none"
          />
        </div>

        {/* Suggested Mentors */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800">
          <h3 className="font-semibold mb-4">Suggested Mentors</h3>
          <div className="space-y-4">
            {SAMPLE_SUGGESTED_MENTORS.map((mentor) => (
              <div
                key={mentor.id}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold">
                    {mentor.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{mentor.fullName}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {mentor.expertise[0]}
                    </p>
                  </div>
                </div>
                <button className="px-3 py-1 bg-primary text-white rounded-full text-xs font-semibold hover:shadow-lg hover:shadow-primary/50 transition">
                  Follow
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800">
          <h3 className="font-semibold mb-4">🏆 Top Learners</h3>
          <div className="space-y-3">
            {SAMPLE_LEADERBOARD.slice(0, 5).map((entry) => (
              <div
                key={entry.userId}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-primary w-6">
                    {entry.rank}
                  </span>
                  <div>
                    <p className="font-semibold text-sm">{entry.name}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Lvl {entry.level}
                    </p>
                  </div>
                </div>
                <p className="font-bold text-primary">{entry.points}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Trending Topics */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800">
          <h3 className="font-semibold mb-4">Trending Topics</h3>
          <div className="space-y-3">
            {[
              "#MachineLearning",
              "#ReactJS",
              "#Mentorship",
              "#WebDevelopment",
            ].map((topic) => (
              <button
                key={topic}
                className="block w-full text-left p-3 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition"
              >
                <p className="font-semibold text-sm text-primary">{topic}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Trending
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
