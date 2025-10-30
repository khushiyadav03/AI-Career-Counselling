// Mock data for the entire MindPath platform

export interface User {
  id: string;
  fullName: string;
  email: string;
  avatar: string;
  role: "student" | "mentor" | "both";
  bio: string;
  skills: string[];
  expertise: string[];
  points: number;
  level: number;
  followers: number;
  following: number;
  badges: string[];
  joinedDate: string;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  image?: string;
  type: "text" | "resource" | "achievement" | "question";
  tags: string[];
  likes: number;
  comments: number;
  shares: number;
  liked: boolean;
  createdAt: string;
  comments_data?: Comment[];
}

export interface Comment {
  id: string;
  author: User;
  content: string;
  createdAt: string;
  likes: number;
}

export interface LearningPath {
  id: string;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  milestones: Milestone[];
  progress: number;
  skills: string[];
  resources: Resource[];
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  tasks: Task[];
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  dueDate?: string;
}

export interface Resource {
  id: string;
  title: string;
  type: "article" | "video" | "course" | "book";
  url: string;
  duration?: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participantId: string;
  participant: User;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: Message[];
}

// Sample Users
export const SAMPLE_USERS: Record<string, User> = {
  current_user: {
    id: "user_current",
    fullName: "Alex Johnson",
    email: "alex@mindpath.com",
    avatar: "AJ",
    role: "both",
    bio: "Learning full-stack development and AI. Passionate about tech education.",
    skills: ["JavaScript", "React", "Python", "Node.js"],
    expertise: ["Web Development", "Frontend"],
    points: 4250,
    level: 8,
    followers: 245,
    following: 128,
    badges: ["Streak Master", "Code Warrior", "Community Helper"],
    joinedDate: "2023-01-15",
  },
  mentor_sarah: {
    id: "user_mentor_1",
    fullName: "Dr. Sarah Chen",
    email: "sarah@mindpath.com",
    avatar: "SC",
    role: "mentor",
    bio: "ML Engineer with 8+ years experience. Mentoring aspiring data scientists.",
    skills: ["Machine Learning", "Python", "Data Science", "TensorFlow"],
    expertise: ["AI/ML", "Data Science", "Python"],
    points: 12500,
    level: 15,
    followers: 1250,
    following: 45,
    badges: ["Top Mentor", "Expert", "Community Leader"],
    joinedDate: "2022-03-10",
  },
  mentor_mike: {
    id: "user_mentor_2",
    fullName: "Mike Rodriguez",
    email: "mike@mindpath.com",
    avatar: "MR",
    role: "mentor",
    bio: "Full-stack developer. Teaching web development fundamentals.",
    skills: ["JavaScript", "React", "Node.js", "MongoDB"],
    expertise: ["Full-Stack", "Web Development"],
    points: 9800,
    level: 13,
    followers: 890,
    following: 67,
    badges: ["Top Mentor", "Patient Teacher"],
    joinedDate: "2022-06-20",
  },
  student_emma: {
    id: "user_student_1",
    fullName: "Emma Wilson",
    email: "emma@mindpath.com",
    avatar: "EW",
    role: "student",
    bio: "Learning data science. Coffee enthusiast ☕",
    skills: ["Python", "SQL", "Statistics"],
    expertise: [],
    points: 2150,
    level: 5,
    followers: 120,
    following: 98,
    badges: ["Consistent Learner"],
    joinedDate: "2023-08-05",
  },
  student_james: {
    id: "user_student_2",
    fullName: "James Park",
    email: "james@mindpath.com",
    avatar: "JP",
    role: "student",
    bio: "Frontend developer in progress. Design lover.",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    expertise: [],
    points: 1890,
    level: 4,
    followers: 95,
    following: 112,
    badges: [],
    joinedDate: "2023-09-12",
  },
};

// Sample Posts for Feed
export const SAMPLE_POSTS: Post[] = [
  {
    id: "post_1",
    author: SAMPLE_USERS.mentor_sarah,
    content:
      "Just published a comprehensive guide on K-Means clustering! 🎯 The algorithm breaks down complex data into meaningful groups, making it perfect for personalized learning recommendations. Check it out and let me know your thoughts!",
    type: "resource",
    tags: ["ML", "AI", "MachineLearning", "DataScience"],
    likes: 342,
    comments: 28,
    shares: 45,
    liked: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "post_2",
    author: SAMPLE_USERS.student_emma,
    content:
      "Completed my first machine learning course! 🚀 Feeling so proud of myself. The journey from 'What is ML?' to building actual models was challenging but incredibly rewarding. Big thanks to my mentor for the guidance!",
    type: "achievement",
    tags: ["Achievement", "MachineLearning"],
    likes: 156,
    comments: 12,
    shares: 8,
    liked: true,
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "post_3",
    author: SAMPLE_USERS.mentor_mike,
    content:
      "Hot take: Every developer should understand the fundamentals of system design. It's not just for senior roles anymore. What are your thoughts? 💭",
    type: "question",
    tags: ["WebDevelopment", "SystemDesign", "Discussion"],
    likes: 234,
    comments: 45,
    shares: 32,
    liked: false,
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "post_4",
    author: SAMPLE_USERS.student_james,
    content:
      "Started learning React today! 😄 The component-based architecture is fascinating. Already built my first counter app. Here's to the beginning of my frontend journey! 🎨",
    type: "achievement",
    tags: ["React", "WebDevelopment", "Learning"],
    likes: 89,
    comments: 7,
    shares: 3,
    liked: true,
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
  },
];

// Sample Learning Paths
export const SAMPLE_PATHS: LearningPath[] = [
  {
    id: "path_1",
    title: "Web Development Bootcamp",
    description:
      "Master modern web development with React, Node.js, and MongoDB",
    difficulty: "Beginner",
    duration: "12 weeks",
    progress: 65,
    skills: ["JavaScript", "React", "Node.js", "MongoDB", "REST APIs"],
    milestones: [
      {
        id: "m1",
        title: "HTML & CSS Fundamentals",
        description: "Learn the basics of web structure and styling",
        completed: true,
        tasks: [
          { id: "t1", title: "Learn HTML5 semantics", completed: true },
          { id: "t2", title: "Master CSS Flexbox", completed: true },
          { id: "t3", title: "Build a responsive website", completed: true },
        ],
      },
      {
        id: "m2",
        title: "JavaScript Deep Dive",
        description: "Understand JavaScript fundamentals and advanced concepts",
        completed: true,
        tasks: [
          { id: "t4", title: "Learn ES6+ features", completed: true },
          { id: "t5", title: "Master async/await", completed: true },
          { id: "t6", title: "Build a Vanilla JS project", completed: true },
        ],
      },
      {
        id: "m3",
        title: "React Fundamentals",
        description: "Build interactive UIs with React",
        completed: false,
        tasks: [
          { id: "t7", title: "Learn React hooks", completed: false },
          { id: "t8", title: "State management basics", completed: false },
          { id: "t9", title: "Build a todo app with React", completed: false },
        ],
      },
      {
        id: "m4",
        title: "Backend with Node.js & Express",
        description: "Build scalable backend services",
        completed: false,
        tasks: [
          { id: "t10", title: "Learn Express.js", completed: false },
          { id: "t11", title: "Build REST APIs", completed: false },
          { id: "t12", title: "Connect to databases", completed: false },
        ],
      },
    ],
    resources: [
      {
        id: "r1",
        title: "MDN Web Docs",
        type: "article",
        url: "https://mdn.org",
        duration: "Self-paced",
      },
      {
        id: "r2",
        title: "React Official Docs",
        type: "article",
        url: "https://react.dev",
        duration: "Self-paced",
      },
      {
        id: "r3",
        title: "Node.js Tutorial",
        type: "video",
        url: "https://nodejs.org",
        duration: "8 hours",
      },
    ],
  },
  {
    id: "path_2",
    title: "Data Science Masterclass",
    description:
      "Learn data science with Python, statistics, and machine learning",
    difficulty: "Intermediate",
    duration: "16 weeks",
    progress: 30,
    skills: ["Python", "Pandas", "NumPy", "Machine Learning", "Statistics"],
    milestones: [
      {
        id: "m5",
        title: "Python for Data Science",
        description: "Master Python basics for data manipulation",
        completed: true,
        tasks: [
          { id: "t13", title: "Python fundamentals", completed: true },
          { id: "t14", title: "Pandas mastery", completed: true },
          { id: "t15", title: "NumPy arrays", completed: true },
        ],
      },
      {
        id: "m6",
        title: "Statistics & Probability",
        description: "Understand statistical concepts",
        completed: false,
        tasks: [
          { id: "t16", title: "Descriptive statistics", completed: false },
          { id: "t17", title: "Probability theory", completed: false },
          { id: "t18", title: "Hypothesis testing", completed: false },
        ],
      },
    ],
    resources: [
      {
        id: "r4",
        title: "Scikit-learn Guide",
        type: "article",
        url: "https://scikit-learn.org",
        duration: "Self-paced",
      },
    ],
  },
];

// Sample Conversations
export const SAMPLE_CONVERSATIONS: Conversation[] = [
  {
    id: "conv_1",
    participantId: SAMPLE_USERS.mentor_sarah.id,
    participant: SAMPLE_USERS.mentor_sarah,
    lastMessage:
      "That's great! Keep practicing the clustering algorithms. Let's review your project next week.",
    lastMessageTime: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    unreadCount: 0,
    messages: [
      {
        id: "msg_1",
        senderId: SAMPLE_USERS.current_user.id,
        receiverId: SAMPLE_USERS.mentor_sarah.id,
        content:
          "Hi Dr. Chen! I was working on the K-Means implementation and hit a wall with the centroid calculation. Can we discuss?",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        read: true,
      },
      {
        id: "msg_2",
        senderId: SAMPLE_USERS.mentor_sarah.id,
        receiverId: SAMPLE_USERS.current_user.id,
        content:
          "Of course! The centroid calculation is a common sticking point. Let me send you a resource that explains it clearly.",
        timestamp: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
        read: true,
      },
      {
        id: "msg_3",
        senderId: SAMPLE_USERS.mentor_sarah.id,
        receiverId: SAMPLE_USERS.current_user.id,
        content:
          "That's great! Keep practicing the clustering algorithms. Let's review your project next week.",
        timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        read: true,
      },
    ],
  },
  {
    id: "conv_2",
    participantId: SAMPLE_USERS.student_emma.id,
    participant: SAMPLE_USERS.student_emma,
    lastMessage: "You're doing amazing! Keep it up 💪",
    lastMessageTime: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    unreadCount: 1,
    messages: [
      {
        id: "msg_4",
        senderId: SAMPLE_USERS.student_emma.id,
        receiverId: SAMPLE_USERS.current_user.id,
        content:
          "Hey! Just finished the first milestone of the web dev path. Feeling confident!",
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
        read: true,
      },
      {
        id: "msg_5",
        senderId: SAMPLE_USERS.current_user.id,
        receiverId: SAMPLE_USERS.student_emma.id,
        content: "You're doing amazing! Keep it up 💪",
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        read: false,
      },
    ],
  },
];

// Sample Leaderboard
export const SAMPLE_LEADERBOARD = [
  {
    rank: 1,
    userId: "user_leaderboard_1",
    name: "Alex Kim",
    points: 8750,
    level: 14,
    completedCourses: 18,
  },
  {
    rank: 2,
    userId: "user_leaderboard_2",
    name: "Jordan Smith",
    points: 7890,
    level: 13,
    completedCourses: 15,
  },
  {
    rank: 3,
    userId: "user_leaderboard_3",
    name: "Casey Taylor",
    points: 7120,
    level: 12,
    completedCourses: 14,
  },
  {
    rank: 4,
    userId: SAMPLE_USERS.mentor_sarah.id,
    name: SAMPLE_USERS.mentor_sarah.fullName,
    points: 12500,
    level: 15,
    completedCourses: 28,
  },
  {
    rank: 5,
    userId: SAMPLE_USERS.current_user.id,
    name: SAMPLE_USERS.current_user.fullName,
    points: 4250,
    level: 8,
    completedCourses: 5,
  },
  {
    rank: 6,
    userId: "user_leaderboard_6",
    name: "Morgan Lee",
    points: 3890,
    level: 7,
    completedCourses: 4,
  },
  {
    rank: 7,
    userId: SAMPLE_USERS.student_emma.id,
    name: SAMPLE_USERS.student_emma.fullName,
    points: 2150,
    level: 5,
    completedCourses: 2,
  },
];

// Sample Analytics Data
export const SAMPLE_ANALYTICS = {
  weeklyProgress: [
    { day: "Mon", hours: 2, posts: 1, messages: 5 },
    { day: "Tue", hours: 3, posts: 0, messages: 8 },
    { day: "Wed", hours: 1.5, posts: 2, messages: 3 },
    { day: "Thu", hours: 4, posts: 1, messages: 12 },
    { day: "Fri", hours: 2.5, posts: 0, messages: 6 },
    { day: "Sat", hours: 5, posts: 3, messages: 15 },
    { day: "Sun", hours: 2, posts: 1, messages: 4 },
  ],
  skillProgress: [
    { skill: "JavaScript", progress: 85, target: 100 },
    { skill: "React", progress: 65, target: 100 },
    { skill: "Node.js", progress: 45, target: 100 },
    { skill: "Python", progress: 70, target: 100 },
    { skill: "Data Science", progress: 30, target: 100 },
  ],
  achievements: [
    {
      icon: "🔥",
      label: "Streak Master",
      description: "7-day learning streak",
      achieved: true,
    },
    {
      icon: "🎯",
      label: "Path Starter",
      description: "Started a learning path",
      achieved: true,
    },
    {
      icon: "👥",
      label: "Connector",
      description: "Connected with a mentor",
      achieved: true,
    },
    {
      icon: "⭐",
      label: "Expert",
      description: "Reached level 10",
      achieved: false,
    },
  ],
};

// Sample Suggested Mentors
export const SAMPLE_SUGGESTED_MENTORS = [
  SAMPLE_USERS.mentor_sarah,
  SAMPLE_USERS.mentor_mike,
  {
    id: "user_mentor_3",
    fullName: "Lisa Wong",
    email: "lisa@mindpath.com",
    avatar: "LW",
    role: "mentor",
    bio: "DevOps Engineer. Teaching cloud architecture and deployment.",
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD"],
    expertise: ["DevOps", "Cloud"],
    points: 8500,
    level: 12,
    followers: 650,
    following: 40,
    badges: ["Top Mentor"],
    joinedDate: "2022-09-15",
  },
];

// Sample AI Generated Path
export const SAMPLE_AI_GENERATED_PATH: LearningPath = {
  id: "path_ai_generated",
  title: "Your Personalized Full-Stack Developer Roadmap",
  description:
    "Based on your learning patterns, interests, and pace, we've created a customized path to become a full-stack developer in 14 weeks.",
  difficulty: "Intermediate",
  duration: "14 weeks",
  progress: 0,
  skills: [
    "JavaScript",
    "React",
    "Node.js",
    "MongoDB",
    "Docker",
    "System Design",
  ],
  milestones: [
    {
      id: "ai_m1",
      title: "Foundation: Advanced JavaScript",
      description:
        "Deepen your JavaScript knowledge with async patterns and advanced concepts.",
      completed: false,
      tasks: [
        {
          id: "ai_t1",
          title: "Master async/await and Promises",
          completed: false,
          dueDate: "2024-01-25",
        },
        {
          id: "ai_t2",
          title: "Learn closure and scope deeply",
          completed: false,
          dueDate: "2024-01-28",
        },
        {
          id: "ai_t3",
          title: "Advanced array methods and functional programming",
          completed: false,
          dueDate: "2024-02-01",
        },
      ],
    },
    {
      id: "ai_m2",
      title: "Frontend: React Advanced Patterns",
      description:
        "Build complex React applications with hooks, context, and performance optimization.",
      completed: false,
      tasks: [
        {
          id: "ai_t4",
          title: "Custom hooks and reusable patterns",
          completed: false,
          dueDate: "2024-02-08",
        },
        {
          id: "ai_t5",
          title: "State management with Context API",
          completed: false,
          dueDate: "2024-02-15",
        },
        {
          id: "ai_t6",
          title: "Performance optimization techniques",
          completed: false,
          dueDate: "2024-02-22",
        },
      ],
    },
    {
      id: "ai_m3",
      title: "Backend: Express & API Design",
      description:
        "Build scalable REST APIs with Express and proper API design patterns.",
      completed: false,
      tasks: [
        {
          id: "ai_t7",
          title: "Express middleware and routing",
          completed: false,
          dueDate: "2024-03-01",
        },
        {
          id: "ai_t8",
          title: "Authentication and authorization",
          completed: false,
          dueDate: "2024-03-08",
        },
        {
          id: "ai_t9",
          title: "API design best practices",
          completed: false,
          dueDate: "2024-03-15",
        },
      ],
    },
    {
      id: "ai_m4",
      title: "Database: MongoDB & Data Modeling",
      description: "Master MongoDB and design efficient data models.",
      completed: false,
      tasks: [
        {
          id: "ai_t10",
          title: "MongoDB fundamentals and CRUD operations",
          completed: false,
          dueDate: "2024-03-22",
        },
        {
          id: "ai_t11",
          title: "Indexing and query optimization",
          completed: false,
          dueDate: "2024-03-29",
        },
        {
          id: "ai_t12",
          title: "Data modeling for scalability",
          completed: false,
          dueDate: "2024-04-05",
        },
      ],
    },
  ],
  resources: [
    {
      id: "ai_r1",
      title: "JavaScript.info - Advanced Topics",
      type: "article",
      url: "https://javascript.info",
    },
    {
      id: "ai_r2",
      title: "React Advanced Patterns Course",
      type: "course",
      url: "https://egghead.io",
    },
    {
      id: "ai_r3",
      title: "Express.js Official Documentation",
      type: "article",
      url: "https://expressjs.com",
    },
    {
      id: "ai_r4",
      title: "MongoDB University",
      type: "course",
      url: "https://mongodb.com/university",
    },
  ],
};

// ============================================
// Feature 1: Skill Gap Detection
// ============================================
export interface SkillGap {
  skillName: string;
  currentLevel: number;
  marketDemand: number;
  jobsRequiring: number;
  averageSalary: number;
  priority: "high" | "medium" | "low";
  recommendedCourses: Resource[];
  estimatedTimeToMastery: string;
}

export const SAMPLE_SKILL_GAPS: SkillGap[] = [
  {
    skillName: "TypeScript",
    currentLevel: 30,
    marketDemand: 92,
    jobsRequiring: 4560,
    averageSalary: 135000,
    priority: "high",
    recommendedCourses: [
      {
        id: "ts1",
        title: "TypeScript Handbook",
        type: "article",
        url: "https://typescriptlang.org",
      },
      {
        id: "ts2",
        title: "Advanced TypeScript Course",
        type: "course",
        url: "https://egghead.io",
      },
    ],
    estimatedTimeToMastery: "6-8 weeks",
  },
  {
    skillName: "System Design",
    currentLevel: 25,
    marketDemand: 88,
    jobsRequiring: 3890,
    averageSalary: 145000,
    priority: "high",
    recommendedCourses: [
      {
        id: "sd1",
        title: "System Design Interview",
        type: "course",
        url: "https://educative.io",
      },
    ],
    estimatedTimeToMastery: "8-12 weeks",
  },
  {
    skillName: "Docker & Kubernetes",
    currentLevel: 20,
    marketDemand: 85,
    jobsRequiring: 3200,
    averageSalary: 150000,
    priority: "medium",
    recommendedCourses: [
      {
        id: "dk1",
        title: "Docker Deep Dive",
        type: "course",
        url: "https://acloud.guru",
      },
    ],
    estimatedTimeToMastery: "10-14 weeks",
  },
  {
    skillName: "AWS Cloud",
    currentLevel: 15,
    marketDemand: 90,
    jobsRequiring: 5600,
    averageSalary: 160000,
    priority: "high",
    recommendedCourses: [
      {
        id: "aws1",
        title: "AWS Solutions Architect",
        type: "course",
        url: "https://acloud.guru",
      },
    ],
    estimatedTimeToMastery: "12-16 weeks",
  },
  {
    skillName: "GraphQL",
    currentLevel: 40,
    marketDemand: 78,
    jobsRequiring: 2100,
    averageSalary: 128000,
    priority: "medium",
    recommendedCourses: [
      {
        id: "gql1",
        title: "GraphQL Complete Course",
        type: "course",
        url: "https://udemy.com",
      },
    ],
    estimatedTimeToMastery: "4-6 weeks",
  },
];

// ============================================
// Feature 2: Adaptive Learning Pace
// ============================================
export interface AdaptiveSession {
  date: string;
  timeSpent: number;
  topicsLearned: string[];
  comprehensionScore: number;
  engagementLevel: "low" | "medium" | "high";
  recommendedNextPace: "slower" | "same" | "faster";
}

export interface LearningPaceProfile {
  userId: string;
  currentPace: "slow" | "moderate" | "fast";
  averageTimePerSession: number;
  averageComprehension: number;
  consistencyStreak: number;
  adaptiveScore: number;
  sessions: AdaptiveSession[];
  paceHistory: Array<{ date: string; pace: string; reason: string }>;
}

export const SAMPLE_ADAPTIVE_PACE: LearningPaceProfile = {
  userId: "user_current",
  currentPace: "moderate",
  averageTimePerSession: 45,
  averageComprehension: 78,
  consistencyStreak: 12,
  adaptiveScore: 82,
  sessions: [
    {
      date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      timeSpent: 52,
      topicsLearned: ["React Hooks", "Custom Hooks"],
      comprehensionScore: 85,
      engagementLevel: "high",
      recommendedNextPace: "same",
    },
    {
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      timeSpent: 38,
      topicsLearned: ["State Management"],
      comprehensionScore: 72,
      engagementLevel: "medium",
      recommendedNextPace: "slower",
    },
    {
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      timeSpent: 61,
      topicsLearned: ["Advanced React Patterns", "Performance Optimization"],
      comprehensionScore: 88,
      engagementLevel: "high",
      recommendedNextPace: "faster",
    },
  ],
  paceHistory: [
    {
      date: "2024-01-01",
      pace: "moderate",
      reason: "Started with balanced pace",
    },
    {
      date: "2024-01-15",
      pace: "fast",
      reason: "High comprehension scores triggered increase",
    },
    {
      date: "2024-02-01",
      pace: "moderate",
      reason: "Comprehension dipped, adjusted back",
    },
  ],
};

// ============================================
// Feature 3: Mentor Matching
// ============================================
export interface MentorMatch {
  mentor: User;
  compatibilityScore: number;
  matchReason: string;
  learningStyleMatch: number;
  expertiseMatch: number;
  availabilityMatch: number;
  personalityMatch: number;
  successRate: number;
}

export const SAMPLE_MENTOR_MATCHES: MentorMatch[] = [
  {
    mentor: SAMPLE_USERS.mentor_sarah,
    compatibilityScore: 94,
    matchReason: "Expert in ML, shares your learning pace",
    learningStyleMatch: 92,
    expertiseMatch: 96,
    availabilityMatch: 90,
    personalityMatch: 93,
    successRate: 89,
  },
  {
    mentor: SAMPLE_USERS.mentor_mike,
    compatibilityScore: 88,
    matchReason: "Great at hands-on teaching, proven track record",
    learningStyleMatch: 85,
    expertiseMatch: 90,
    availabilityMatch: 92,
    personalityMatch: 86,
    successRate: 85,
  },
  {
    mentor: {
      id: "user_mentor_3",
      fullName: "Lisa Wong",
      email: "lisa@mindpath.com",
      avatar: "LW",
      role: "mentor",
      bio: "DevOps Engineer. Teaching cloud architecture.",
      skills: ["AWS", "Docker", "Kubernetes"],
      expertise: ["DevOps", "Cloud"],
      points: 8500,
      level: 12,
      followers: 650,
      following: 40,
      badges: ["Top Mentor"],
      joinedDate: "2022-09-15",
    },
    compatibilityScore: 81,
    matchReason: "Your goal includes DevOps, Lisa specializes in it",
    learningStyleMatch: 78,
    expertiseMatch: 94,
    availabilityMatch: 75,
    personalityMatch: 80,
    successRate: 82,
  },
];

// ============================================
// Feature 4: Social Learning Intelligence
// ============================================
export interface PostInsight {
  postId: string;
  sentiment: "positive" | "neutral" | "negative";
  sentimentScore: number;
  mainTopics: string[];
  learningValue: number;
  engagementScore: number;
  recommendedAudience: string[];
}

export const SAMPLE_POST_INSIGHTS: PostInsight[] = [
  {
    postId: "post_1",
    sentiment: "positive",
    sentimentScore: 0.89,
    mainTopics: ["Machine Learning", "K-Means", "Clustering"],
    learningValue: 92,
    engagementScore: 94,
    recommendedAudience: ["data_scientists", "ml_enthusiasts", "beginners"],
  },
  {
    postId: "post_2",
    sentiment: "positive",
    sentimentScore: 0.92,
    mainTopics: ["Achievement", "Learning", "Growth"],
    learningValue: 65,
    engagementScore: 88,
    recommendedAudience: ["all_learners", "motivation_seekers"],
  },
];

export interface CommunityInsight {
  metric: string;
  value: number;
  trend: "up" | "down" | "stable";
  insight: string;
}

export const SAMPLE_COMMUNITY_INSIGHTS: CommunityInsight[] = [
  {
    metric: "Positive Sentiment",
    value: 87,
    trend: "up",
    insight:
      "Community morale is high! More users are celebrating achievements.",
  },
  {
    metric: "Peer Help Rate",
    value: 76,
    trend: "up",
    insight: "Peers are helping each other more. Strong community health!",
  },
  {
    metric: "Question Resolution Time",
    value: 3.2,
    trend: "down",
    insight: "Questions are being answered faster. Mentors are very active!",
  },
];

// ============================================
// Feature 5: Career Path Forecasting
// ============================================
export interface CareerForecast {
  currentRole: string;
  targetRole: string;
  timeline: number;
  successProbability: number;
  salaryProgression: Array<{ year: number; salary: number }>;
  skillsNeeded: Array<{
    skill: string;
    importance: number;
    difficulty: number;
  }>;
  marketTrend: "growing" | "stable" | "declining";
  alternativePaths: Array<{
    role: string;
    probability: number;
    timeline: number;
  }>;
}

export const SAMPLE_CAREER_FORECASTS: Record<string, CareerForecast> = {
  frontend_to_fullstack: {
    currentRole: "Frontend Developer",
    targetRole: "Full-Stack Developer",
    timeline: 12,
    successProbability: 94,
    salaryProgression: [
      { year: 0, salary: 95000 },
      { year: 1, salary: 115000 },
      { year: 2, salary: 135000 },
      { year: 3, salary: 155000 },
    ],
    skillsNeeded: [
      { skill: "Backend/Node.js", importance: 100, difficulty: 75 },
      { skill: "Database Design", importance: 95, difficulty: 70 },
      { skill: "System Design", importance: 90, difficulty: 85 },
      { skill: "DevOps Basics", importance: 70, difficulty: 65 },
    ],
    marketTrend: "growing",
    alternativePaths: [
      { role: "Backend Developer", probability: 92, timeline: 10 },
      { role: "Tech Lead", probability: 78, timeline: 18 },
      { role: "Solutions Architect", probability: 65, timeline: 24 },
    ],
  },
};

// ============================================
// Feature 6: Skill-Based Ranking
// ============================================
export interface SkillMastery {
  skillName: string;
  masteryLevel: "beginner" | "intermediate" | "advanced" | "expert";
  progress: number;
  certificationsEarned: string[];
  projectsCompleted: number;
  peersAtLevel: number;
}

export interface SkillBasedRanking {
  userId: string;
  userName: string;
  skills: SkillMastery[];
  overallRank: number;
  overallPoints: number;
  skillSpecificRanks: Record<string, number>;
  badges: Array<{ skill: string; badge: string; awardedDate: string }>;
}

export const SAMPLE_SKILL_RANKINGS: SkillBasedRanking = {
  userId: "user_current",
  userName: "Alex Johnson",
  skills: [
    {
      skillName: "JavaScript",
      masteryLevel: "advanced",
      progress: 82,
      certificationsEarned: ["JavaScript Expert Certificate"],
      projectsCompleted: 12,
      peersAtLevel: 234,
    },
    {
      skillName: "React",
      masteryLevel: "advanced",
      progress: 78,
      certificationsEarned: ["React Mastery"],
      projectsCompleted: 8,
      peersAtLevel: 156,
    },
    {
      skillName: "Node.js",
      masteryLevel: "intermediate",
      progress: 65,
      certificationsEarned: [],
      projectsCompleted: 5,
      peersAtLevel: 423,
    },
    {
      skillName: "Python",
      masteryLevel: "intermediate",
      progress: 58,
      certificationsEarned: [],
      projectsCompleted: 3,
      peersAtLevel: 512,
    },
  ],
  overallRank: 127,
  overallPoints: 4250,
  skillSpecificRanks: {
    JavaScript: 89,
    React: 76,
    "Node.js": 234,
    Python: 456,
  },
  badges: [
    {
      skill: "JavaScript",
      badge: "🔥 JavaScript Master",
      awardedDate: "2024-01-10",
    },
    { skill: "React", badge: "⚛️ React Expert", awardedDate: "2024-01-20" },
  ],
};

// ============================================
// Feature 7: Trending Content & Topics
// ============================================
export interface TrendingTopic {
  topic: string;
  momentum: number;
  relatedSkills: string[];
  resources: Resource[];
  jobsPosted: number;
  salaryImpact: number;
  communityPosts: number;
  engagementRate: number;
  trendingUntil: string;
}

export const SAMPLE_TRENDING_TOPICS: TrendingTopic[] = [
  {
    topic: "AI/LLM Integration",
    momentum: 96,
    relatedSkills: ["Python", "Machine Learning", "APIs", "Prompt Engineering"],
    resources: [
      {
        id: "llm1",
        title: "Building with LLMs",
        type: "course",
        url: "https://deeplearning.ai",
      },
      {
        id: "llm2",
        title: "OpenAI API Guide",
        type: "article",
        url: "https://platform.openai.com",
      },
    ],
    jobsPosted: 5420,
    salaryImpact: 25000,
    communityPosts: 2340,
    engagementRate: 94,
    trendingUntil: "2024-12-31",
  },
  {
    topic: "TypeScript & Type Safety",
    momentum: 88,
    relatedSkills: ["JavaScript", "React", "Node.js"],
    resources: [
      {
        id: "ts3",
        title: "TypeScript Handbook",
        type: "article",
        url: "https://typescriptlang.org",
      },
    ],
    jobsPosted: 3890,
    salaryImpact: 15000,
    communityPosts: 1890,
    engagementRate: 85,
    trendingUntil: "2024-12-31",
  },
  {
    topic: "Cloud Architecture (AWS/Azure/GCP)",
    momentum: 85,
    relatedSkills: ["AWS", "Docker", "Kubernetes", "DevOps"],
    resources: [
      {
        id: "cloud1",
        title: "Cloud Architecture Patterns",
        type: "course",
        url: "https://acloud.guru",
      },
    ],
    jobsPosted: 4120,
    salaryImpact: 20000,
    communityPosts: 1560,
    engagementRate: 82,
    trendingUntil: "2024-12-31",
  },
];

// ============================================
// Feature 8: Burnout Prevention System
// ============================================
export interface BurnoutSignal {
  signalType: string;
  severity: "low" | "medium" | "high";
  detectionDate: string;
  description: string;
}

export interface BurnoutRiskAssessment {
  userId: string;
  riskLevel: "low" | "medium" | "high";
  riskScore: number;
  signals: BurnoutSignal[];
  recommendations: string[];
  suggestedBreakDuration: string;
  interventionActions: string[];
}

export const SAMPLE_BURNOUT_ASSESSMENTS: BurnoutRiskAssessment[] = [
  {
    userId: "user_student_1",
    riskLevel: "high",
    riskScore: 78,
    signals: [
      {
        signalType: "Declining Engagement",
        severity: "high",
        detectionDate: new Date(
          Date.now() - 7 * 24 * 60 * 60 * 1000,
        ).toISOString(),
        description: "Login frequency down 45% over the past 2 weeks",
      },
      {
        signalType: "Increased Task Abandonment",
        severity: "high",
        detectionDate: new Date(
          Date.now() - 5 * 24 * 60 * 60 * 1000,
        ).toISOString(),
        description: "Started 5 courses but completed 0 in the last 14 days",
      },
      {
        signalType: "Negative Sentiment",
        severity: "medium",
        detectionDate: new Date(
          Date.now() - 3 * 24 * 60 * 60 * 1000,
        ).toISOString(),
        description: "Recent posts show frustration with learning pace",
      },
    ],
    recommendations: [
      "Take a 1-week break from structured learning",
      "Switch to a slower learning pace",
      "Join a peer study group for accountability",
      "Schedule a mentor check-in call",
    ],
    suggestedBreakDuration: "7 days",
    interventionActions: [
      "Send personalized encouragement message",
      "Suggest lower-pressure learning activities",
      "Connect with a peer for co-learning",
    ],
  },
  {
    userId: "user_current",
    riskLevel: "low",
    riskScore: 22,
    signals: [],
    recommendations: [
      "Continue with your current pace",
      "Consider taking on mentor role to deepen knowledge",
      "Explore advanced topics in your area of expertise",
    ],
    suggestedBreakDuration: "Not needed",
    interventionActions: [],
  },
];

// ============================================
// Feature 9: Learning Cohorts
// ============================================
export interface LearningCohort {
  id: string;
  name: string;
  topic: string;
  instructor: User;
  members: User[];
  startDate: string;
  endDate: string;
  currentProgress: number;
  groupGoal: string;
  sharedMilestones: Milestone[];
  communityPosts: number;
  memberEngagement: number;
  successRate: number;
}

export const SAMPLE_LEARNING_COHORTS: LearningCohort[] = [
  {
    id: "cohort_1",
    name: "React Mastery Circle - Batch 5",
    topic: "Advanced React Patterns",
    instructor: SAMPLE_USERS.mentor_mike,
    members: [
      SAMPLE_USERS.current_user,
      SAMPLE_USERS.student_james,
      SAMPLE_USERS.student_emma,
    ],
    startDate: "2024-01-01",
    endDate: "2024-03-31",
    currentProgress: 45,
    groupGoal:
      "Master React hooks, context, and performance optimization as a group",
    sharedMilestones: [
      {
        id: "cm1",
        title: "Hooks Fundamentals",
        description: "Learn and practice all React hooks",
        completed: true,
        tasks: [
          { id: "ct1", title: "useState deep dive", completed: true },
          { id: "ct2", title: "useEffect mastery", completed: true },
          { id: "ct3", title: "Custom hooks workshop", completed: true },
        ],
      },
      {
        id: "cm2",
        title: "State Management",
        description: "Context API and advanced patterns",
        completed: false,
        tasks: [
          { id: "ct4", title: "Context API workshop", completed: false },
          { id: "ct5", title: "Build a state manager", completed: false },
        ],
      },
    ],
    communityPosts: 234,
    memberEngagement: 87,
    successRate: 92,
  },
  {
    id: "cohort_2",
    name: "Data Science Bootcamp - January 2024",
    topic: "Machine Learning Fundamentals",
    instructor: SAMPLE_USERS.mentor_sarah,
    members: [SAMPLE_USERS.current_user, SAMPLE_USERS.student_emma],
    startDate: "2024-01-15",
    endDate: "2024-04-15",
    currentProgress: 25,
    groupGoal: "Build and deploy a real machine learning model",
    sharedMilestones: [
      {
        id: "cm3",
        title: "Python Fundamentals",
        description: "Python for data science",
        completed: true,
        tasks: [
          { id: "ct6", title: "Python basics review", completed: true },
          { id: "ct7", title: "Pandas and NumPy", completed: true },
        ],
      },
      {
        id: "cm4",
        title: "ML Algorithms",
        description: "Implement ML algorithms from scratch",
        completed: false,
        tasks: [
          { id: "ct8", title: "K-Means implementation", completed: false },
          { id: "ct9", title: "Linear regression project", completed: false },
        ],
      },
    ],
    communityPosts: 156,
    memberEngagement: 94,
    successRate: 88,
  },
];
