import { TasksBoard } from "@/components/TasksBoard";
import { CalendarView } from "@/components/CalendarView";
import { MemoryViewer } from "@/components/MemoryViewer";
import { TeamStructure } from "@/components/TeamStructure";
import { OfficeView } from "@/components/OfficeView";
import { 
  Settings, 
  Bell, 
  RefreshCw,
  ExternalLink,
} from "lucide-react";

export default function Dashboard() {
  return (
    <div className="min-h-screen grid-bg">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">🦞</span>
                <div>
                  <h1 className="text-xl font-bold gradient-text">Mardy Mission Control</h1>
                  <p className="text-xs text-gray-500">OpenClaw Agent Management</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors relative">
                <Bell className="w-5 h-5 text-gray-400" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
                <RefreshCw className="w-5 h-5 text-gray-400" />
              </button>
              <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
                <Settings className="w-5 h-5 text-gray-400" />
              </button>
              <a 
                href="https://github.com/ScottExplores" 
                target="_blank"
                className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
              >
                <ExternalLink className="w-5 h-5 text-gray-400" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1800px] mx-auto p-6">
        {/* Status Bar */}
        <div className="flex items-center gap-4 mb-6 p-4 bg-gray-900/50 rounded-xl border border-gray-800">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm text-gray-400">All Systems Operational</span>
          </div>
          <div className="h-4 w-px bg-gray-700" />
          <div className="text-sm text-gray-500">
            Last sync: <span className="text-gray-400">Just now</span>
          </div>
          <div className="h-4 w-px bg-gray-700" />
          <div className="text-sm text-gray-500">
            Agents: <span className="text-green-400">3 online</span>
          </div>
          <div className="flex-1" />
          <div className="text-sm text-gray-500">
            {new Date().toLocaleDateString("en-US", { 
              weekday: "long", 
              year: "numeric", 
              month: "long", 
              day: "numeric" 
            })}
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-12 gap-6">
          {/* Left Column - Tasks */}
          <div className="col-span-12 lg:col-span-5 xl:col-span-4">
            <div className="h-[calc(100vh-220px)]">
              <TasksBoard />
            </div>
          </div>

          {/* Middle Column - Calendar + Memory */}
          <div className="col-span-12 lg:col-span-4 xl:col-span-5 space-y-6">
            <div className="h-[calc(50vh-130px)]">
              <CalendarView />
            </div>
            <div className="h-[calc(50vh-130px)]">
              <MemoryViewer />
            </div>
          </div>

          {/* Right Column - Team + Office */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            <div className="h-[calc(50vh-130px)]">
              <TeamStructure />
            </div>
            <div className="h-[calc(50vh-130px)]">
              <OfficeView />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-8">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <span>🦞</span>
              <span>Mardy Mission Control v1.0</span>
            </div>
            <div className="flex items-center gap-4">
              <span>Powered by OpenClaw</span>
              <span>•</span>
              <span>Convex Database</span>
              <span>•</span>
              <span>Vercel</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
