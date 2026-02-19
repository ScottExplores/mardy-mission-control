"use client";

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { mockAgents, mockActivityLog } from "@/lib/mock-data";
import { timeAgo } from "@/lib/utils";
import {
  Building2,
  Monitor,
  Coffee,
  Moon,
  Zap,
  MessageSquare,
} from "lucide-react";

interface Agent {
  _id: string;
  name: string;
  role: string;
  avatar: string;
  color: string;
  status: "active" | "idle" | "offline" | "working";
  currentTask?: string;
  lastActive: number;
}

interface ActivityLog {
  _id: string;
  agentId: string;
  action: string;
  details?: string;
  timestamp: number;
  type: "task" | "message" | "cron" | "system";
}

const statusDisplay: Record<string, { icon: React.ReactNode; label: string; animation?: string }> = {
  active: { 
    icon: <Monitor className="w-4 h-4" />, 
    label: "At Computer",
    animation: "animate-pulse"
  },
  working: { 
    icon: <Zap className="w-4 h-4" />, 
    label: "Deep Work",
    animation: "animate-bounce"
  },
  idle: { 
    icon: <Coffee className="w-4 h-4" />, 
    label: "Available" 
  },
  offline: { 
    icon: <Moon className="w-4 h-4" />, 
    label: "Offline" 
  },
};

export function OfficeView() {
  const [agents] = useState<Agent[]>(mockAgents as Agent[]);
  const [activityLog] = useState<ActivityLog[]>(mockActivityLog as ActivityLog[]);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="flex-shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-orange-400" />
            Office
          </CardTitle>
          <span className="text-sm text-gray-400 font-mono">
            {time.toLocaleTimeString()}
          </span>
        </div>
      </CardHeader>

      <CardContent className="flex-1 overflow-auto">
        {/* Office Grid */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {agents.map((agent) => (
            <AgentDesk key={agent._id} agent={agent} />
          ))}
        </div>

        {/* Activity Feed */}
        <div className="border-t border-gray-800 pt-4">
          <h4 className="text-sm font-medium text-gray-400 mb-3 flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Recent Activity
          </h4>
          <div className="space-y-2">
            {activityLog.slice(0, 5).map((log) => (
              <ActivityItem key={log._id} log={log} agents={agents} />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function AgentDesk({ agent }: { agent: Agent }) {
  const status = statusDisplay[agent.status];
  
  return (
    <div className="relative">
      {/* Desk */}
      <div
        className={`p-4 rounded-xl border-2 transition-all ${
          agent.status === "working"
            ? "border-blue-500/50 bg-blue-500/10"
            : agent.status === "active"
            ? "border-green-500/50 bg-green-500/10"
            : "border-gray-700 bg-gray-800/50"
        }`}
      >
        {/* Avatar */}
        <div className="relative mx-auto w-fit mb-2">
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${
              status.animation || ""
            }`}
            style={{ backgroundColor: `${agent.color}30` }}
          >
            {agent.avatar}
          </div>
          {(agent.status === "active" || agent.status === "working") && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-900" />
          )}
        </div>

        {/* Name */}
        <p className="text-center text-sm font-medium text-white truncate">
          {agent.name}
        </p>

        {/* Status */}
        <div className="flex items-center justify-center gap-1 mt-1">
          <span className={`${agent.status === "working" ? "text-blue-400" : agent.status === "active" ? "text-green-400" : "text-gray-500"}`}>
            {status.icon}
          </span>
          <span className="text-xs text-gray-400">{status.label}</span>
        </div>

        {/* Current Task (if working) */}
        {agent.currentTask && agent.status === "working" && (
          <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs text-center text-gray-400 truncate">
            {agent.currentTask}
          </div>
        )}
      </div>
    </div>
  );
}

function ActivityItem({ log, agents }: { log: ActivityLog; agents: Agent[] }) {
  const agent = agents.find((a) => a.name === log.agentId);
  
  const typeColors: Record<string, string> = {
    task: "text-blue-400",
    message: "text-green-400",
    cron: "text-purple-400",
    system: "text-gray-400",
  };

  return (
    <div className="flex items-start gap-3 text-sm">
      <span className="text-lg">{agent?.avatar || "🤖"}</span>
      <div className="flex-1 min-w-0">
        <p className="text-gray-300">
          <span className="font-medium" style={{ color: agent?.color }}>
            {log.agentId}
          </span>{" "}
          <span className={typeColors[log.type]}>{log.action}</span>
        </p>
        {log.details && (
          <p className="text-xs text-gray-500 truncate">{log.details}</p>
        )}
      </div>
      <span className="text-xs text-gray-600 flex-shrink-0">
        {timeAgo(log.timestamp)}
      </span>
    </div>
  );
}
