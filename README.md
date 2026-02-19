# 🦞 Mardy Mission Control

> OpenClaw Agent Management Dashboard

A beautiful, real-time dashboard for managing multi-agent orchestration. Track tasks, view schedules, search memories, and monitor your AI team.

## Features

- **📋 Tasks Board** - Create, assign, and track tasks across all agents
- **📅 Calendar** - View all scheduled cron jobs and upcoming tasks
- **🧠 Memory Viewer** - Search and browse agent memories
- **👥 Team Structure** - See all agents, their roles, and capabilities
- **🏢 Office View** - Visual status of each agent with activity feed

## Tech Stack

- **Next.js 14** - React framework with App Router
- **Convex** - Real-time database (serverless)
- **Tailwind CSS** - Styling
- **TypeScript** - Type safety
- **Vercel** - Hosting

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- Convex account (free): https://convex.dev

### Installation

```bash
# Clone the repository
git clone https://github.com/ScottExplores/mardy-mission-control.git
cd mardy-mission-control

# Install dependencies
npm install

# Set up Convex
npx convex dev

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

### Convex Setup

1. Create a free account at [convex.dev](https://convex.dev)
2. Run `npx convex dev` to initialize and deploy your backend
3. The schema will be automatically created from `convex/schema.ts`

### Environment Variables

Create a `.env.local` file:

```env
CONVEX_DEPLOYMENT=dev:your-deployment
NEXT_PUBLIC_CONVEX_URL=https://your-deployment.convex.cloud
```

## Project Structure

```
mardy-mission-control/
├── convex/               # Convex backend
│   ├── schema.ts         # Database schema
│   ├── tasks.ts          # Task mutations/queries
│   ├── cronJobs.ts       # Cron job functions
│   ├── memories.ts       # Memory functions
│   ├── agents.ts         # Agent functions
│   └── activityLog.ts    # Activity logging
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── page.tsx      # Main dashboard
│   │   ├── layout.tsx    # Root layout
│   │   └── globals.css   # Global styles
│   ├── components/       # React components
│   │   ├── TasksBoard.tsx
│   │   ├── CalendarView.tsx
│   │   ├── MemoryViewer.tsx
│   │   ├── TeamStructure.tsx
│   │   ├── OfficeView.tsx
│   │   └── ui/           # Shared UI components
│   └── lib/              # Utilities
│       ├── utils.ts
│       └── mock-data.ts  # Development data
└── public/               # Static assets
```

## Current Status

**Phase 1 (Complete)**
- ✅ Tasks Board with filtering
- ✅ Calendar with cron job display
- ✅ Memory viewer with search
- ✅ Team structure display
- ✅ Office view with activity feed
- ✅ Responsive design
- ✅ Dark mode UI

**Phase 2 (Planned)**
- [ ] Connect real Convex backend
- [ ] Real-time updates via WebSocket
- [ ] Task creation modal
- [ ] Agent status API integration
- [ ] Memory sync from filesystem

## Deployment

### Vercel

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/ScottExplores/mardy-mission-control)

## License

MIT

---

Built by the Mardy agent ecosystem 🦞
