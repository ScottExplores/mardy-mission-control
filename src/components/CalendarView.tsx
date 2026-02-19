"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { mockCronJobs } from "@/lib/mock-data";
import { timeUntil, formatDateTime, timeAgo } from "@/lib/utils";
import {
  Calendar,
  Clock,
  RefreshCw,
  Timer,
  Zap,
} from "lucide-react";

interface CronJob {
  _id: string;
  name: string;
  description?: string;
  schedule: string;
  nextRun: number;
  lastRun?: number;
  agentId: string;
  enabled: boolean;
  type: "cron" | "scheduled" | "recurring";
  action: string;
}

const typeIcons: Record<string, React.ReactNode> = {
  cron: <Clock className="w-4 h-4" />,
  scheduled: <Timer className="w-4 h-4" />,
  recurring: <RefreshCw className="w-4 h-4" />,
};

const agentColors: Record<string, string> = {
  Mardy: "bg-red-500/20 text-red-400 border-red-500/30",
  "DeFi Agent": "bg-green-500/20 text-green-400 border-green-500/30",
  "Vibe Agent": "bg-blue-500/20 text-blue-400 border-blue-500/30",
};

export function CalendarView() {
  const [jobs] = useState<CronJob[]>(mockCronJobs as CronJob[]);

  // Group jobs by upcoming vs later
  const now = Date.now();
  const upcoming = jobs.filter(j => j.nextRun - now < 86400000); // Within 24h
  const later = jobs.filter(j => j.nextRun - now >= 86400000);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="flex-shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-purple-400" />
            Scheduled Jobs
          </CardTitle>
          <Badge variant="info">{jobs.length} active</Badge>
        </div>
      </CardHeader>

      <CardContent className="flex-1 overflow-auto">
        {/* Upcoming Section */}
        {upcoming.length > 0 && (
          <div className="mb-6">
            <h4 className="text-sm font-medium text-gray-400 mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-400" />
              Next 24 Hours
            </h4>
            <div className="space-y-3">
              {upcoming.map((job) => (
                <JobCard key={job._id} job={job} highlight />
              ))}
            </div>
          </div>
        )}

        {/* Later Section */}
        {later.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-gray-400 mb-3">
              Upcoming
            </h4>
            <div className="space-y-3">
              {later.map((job) => (
                <JobCard key={job._id} job={job} />
              ))}
            </div>
          </div>
        )}

        {jobs.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Calendar className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No scheduled jobs</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function JobCard({ job, highlight = false }: { job: CronJob; highlight?: boolean }) {
  const isOverdue = job.nextRun < Date.now();
  
  return (
    <div
      className={`p-4 rounded-lg border transition-colors ${
        highlight
          ? "bg-purple-500/10 border-purple-500/30"
          : "bg-gray-800/50 border-gray-700/50"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className={`p-2 rounded-lg ${highlight ? "bg-purple-500/20" : "bg-gray-700"}`}>
            {typeIcons[job.type]}
          </div>
          <div>
            <h4 className="font-medium text-white">{job.name}</h4>
            {job.description && (
              <p className="text-sm text-gray-400 mt-0.5">{job.description}</p>
            )}
            <div className="flex items-center gap-2 mt-2">
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs border ${agentColors[job.agentId] || "bg-gray-700 text-gray-300"}`}>
                {job.agentId}
              </span>
              <span className="text-xs text-gray-500 font-mono">
                {job.schedule}
              </span>
            </div>
          </div>
        </div>
        
        <div className="text-right">
          <div className={`text-sm font-medium ${isOverdue ? "text-red-400" : "text-green-400"}`}>
            {timeUntil(job.nextRun)}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {formatDateTime(job.nextRun)}
          </div>
          {job.lastRun && (
            <div className="text-xs text-gray-600 mt-1">
              Last: {timeAgo(job.lastRun)}
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-3 pt-3 border-t border-gray-700/50">
        <p className="text-xs text-gray-400">
          <span className="text-gray-500">Action:</span> {job.action}
        </p>
      </div>
    </div>
  );
}
