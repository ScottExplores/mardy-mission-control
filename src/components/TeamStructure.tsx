"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Badge, StatusBadge } from "./ui/badge";
import { mockAgents } from "@/lib/mock-data";
import { timeAgo } from "@/lib/utils";
import {
  Users,
  Cpu,
  Activity,
} from "lucide-react";

interface Agent {
  _id: string;
  name: string;
  role: string;
  description: string;
  model: string;
  avatar: string;
  color: string;
  capabilities: string[];
  status: "active" | "idle" | "offline" | "working";
  currentTask?: string;
  lastActive: number;
}

export function TeamStructure() {
  const [agents] = useState<Agent[]>(mockAgents as Agent[]);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="flex-shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-cyan-400" />
            Team
          </CardTitle>
          <Badge variant="success">{agents.filter(a => a.status !== "offline").length} online</Badge>
        </div>
      </CardHeader>

      <CardContent className="flex-1 overflow-auto">
        <div className="space-y-4">
          {agents.map((agent) => (
            <AgentCard key={agent._id} agent={agent} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function AgentCard({ agent }: { agent: Agent }) {
  const statusColors: Record<string, string> = {
    active: "bg-green-500",
    idle: "bg-yellow-500",
    offline: "bg-gray-500",
    working: "bg-blue-500",
  };

  return (
    <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700/50">
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="relative">
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl"
            style={{ backgroundColor: `${agent.color}20` }}
          >
            {agent.avatar}
          </div>
          <div
            className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-gray-900 ${statusColors[agent.status]}`}
          />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="font-semibold text-white">{agent.name}</h4>
            <StatusBadge status={agent.status} />
          </div>
          <p className="text-sm text-gray-400">{agent.role}</p>
          
          {agent.currentTask && (
            <div className="mt-2 p-2 bg-gray-900/50 rounded-lg">
              <p className="text-xs text-gray-500 mb-0.5">Current Task</p>
              <p className="text-sm text-white">{agent.currentTask}</p>
            </div>
          )}

          <div className="flex items-center gap-3 mt-3 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Cpu className="w-3 h-3" />
              {agent.model}
            </span>
            <span className="flex items-center gap-1">
              <Activity className="w-3 h-3" />
              {timeAgo(agent.lastActive)}
            </span>
          </div>

          {/* Capabilities */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {agent.capabilities.slice(0, 4).map((cap) => (
              <span
                key={cap}
                className="px-2 py-0.5 bg-gray-700/50 rounded text-xs text-gray-400"
              >
                {cap}
              </span>
            ))}
            {agent.capabilities.length > 4 && (
              <span className="px-2 py-0.5 text-xs text-gray-500">
                +{agent.capabilities.length - 4} more
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
