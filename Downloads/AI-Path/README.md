# MindPath - AI-Powered Learning Platform

A comprehensive full-stack learning platform with 9 AI-powered features for personalized education and skill development.

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- pnpm (recommended) or npm

### Installation
```bash
# Clone the repository
git clone <your-repo-url>
cd mindpath

# Install dependencies
pnpm install
```

### Development
```bash
# Start both frontend and backend servers
pnpm dev

# Or run them separately:
pnpm run dev:server  # API server on http://localhost:8080
pnpm run dev:client  # Frontend on http://localhost:8082
```

### Access the Application
- **Frontend**: http://localhost:8082
- **API**: http://localhost:8080/api
- **WebSocket**: ws://localhost:8080/socket.io

## 🎯 Features

### 9 AI-Powered Learning Features
1. **Skill Gap Detection** - Identify gaps between current skills and market demands
2. **Adaptive Learning Pace** - Personalized learning speed based on user patterns
3. **Mentor Matching** - AI-powered mentor-student compatibility matching
4. **Social Learning Intelligence** - Community insights and peer learning analytics
5. **Career Path Forecasting** - Data-driven career trajectory predictions
6. **Skill-Based Ranking** - Gamified skill progression and leaderboards
7. **Trending Topics & Content** - Real-time tech trends and market insights
8. **Burnout Prevention** - Learning wellness monitoring and intervention
9. **Learning Cohorts** - Group learning with shared goals and accountability

### Core Features
- **Social Feed** - Share learning progress and connect with peers
- **Real-time Messaging** - Chat with mentors and fellow learners
- **Profile Management** - Editable user profiles with skills and expertise
- **Gamification** - Points, levels, badges, and leaderboards
- **Responsive Design** - Works on desktop and mobile devices
- **Dark Mode** - Full dark/light theme support

## 🏗️ Architecture

### Tech Stack
- **Frontend**: React 18 + TypeScript + Vite + TailwindCSS + Radix UI
- **Backend**: Express.js + Socket.io + TypeScript
- **Build Tools**: Vite with SWC, PNPM package manager
- **UI Components**: Comprehensive shadcn/ui component library

### Project Structure
```
├── client/                 # React frontend
│   ├── pages/             # Route components
│   ├── components/ui/     # UI component library
│   ├── lib/              # Utilities and API functions
│   └── hooks/            # Custom React hooks
├── server/                # Express backend
│   ├── routes/           # API route handlers
│   └── socket.ts         # WebSocket handling
├── shared/               # Shared types and mock data
└── netlify/              # Deployment configuration
```

## 🔧 Development Scripts

```bash
# Development
pnpm dev                 # Start both servers
pnpm run dev:client      # Frontend only (port 8082)
pnpm run dev:server      # Backend only (port 8080)

# Building
pnpm build              # Build both client and server
pnpm run build:client   # Build frontend only
pnpm run build:server   # Build backend only

# Testing & Quality
pnpm test              # Run tests
pnpm typecheck         # TypeScript validation
pnpm format.fix        # Format code with Prettier

# Production
pnpm start             # Start production server
```

## 🌐 API Endpoints

### Core APIs
- `GET /api/ping` - Health check
- `POST /api/auth/login` - User authentication
- `POST /api/auth/signup` - User registration

### Feature APIs
- `GET /api/skillgap/gaps` - Skill gap analysis
- `GET /api/adaptive/pace` - Adaptive learning data
- `GET /api/mentors/matches` - Mentor recommendations
- `GET /api/social/intelligence` - Community insights
- `GET /api/skills/rankings` - Skill rankings
- `GET /api/trending/topics` - Trending content
- `GET /api/wellness/assessment` - Burnout assessment
- `GET /api/cohorts` - Learning cohorts

## 🎨 UI Components

Built with shadcn/ui and Radix UI primitives:
- Buttons, Forms, Dialogs, Dropdowns
- Navigation, Tabs, Tooltips
- Charts, Progress bars, Badges
- Dark/Light theme support
- Fully accessible components

## 🚀 Deployment

### Netlify (Recommended)
```bash
# Build for production
pnpm build

# Deploy to Netlify
# The netlify.toml configuration is already set up
```

### Manual Deployment
```bash
# Build the application
pnpm build

# Start production server
pnpm start
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:
```env
VITE_PUBLIC_BUILDER_KEY=your_builder_key
PING_MESSAGE="ping pong"
PORT=8080
```

### Customization
- **Theme**: Edit `client/global.css` and `tailwind.config.ts`
- **API Routes**: Add new routes in `server/routes/`
- **Components**: Extend UI components in `client/components/ui/`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Troubleshooting

### Common Issues

**API calls failing:**
- Ensure both servers are running (`pnpm dev`)
- Check that backend is on port 8080 and frontend on 8082
- Verify proxy configuration in `vite.config.ts`

**Port conflicts:**
- Backend uses port 8080
- Frontend uses port 8082
- Change ports in `vite.config.ts` and `start-server.js` if needed

**Build errors:**
- Run `pnpm install` to ensure all dependencies are installed
- Check TypeScript errors with `pnpm typecheck`
- Clear node_modules and reinstall if needed

### Getting Help
- Check the console for detailed error messages
- Ensure all environment variables are set correctly
- Verify that all required ports are available

---

Built with ❤️ using React, TypeScript, and modern web technologies.