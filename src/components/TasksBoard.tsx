"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Badge, PriorityBadge } from "./ui/badge";
import { Button } from "./ui/button";
import { mockTasks } from "@/lib/mock-data";
import { timeAgo, formatDate } from "@/lib/utils";
import {
  CheckCircle2,
  Circle,
  Clock,
  AlertCircle,
  Plus,
  MoreHorizontal,
} from "lucide-react";

type TaskStatus = "pending" | "in_progress" | "completed" | "blocked";

const statusIcons: Record<TaskStatus, React.ReactNode> = {
  pending: <Circle className="w-4 h-4 text-yellow-400" />,
  in_progress: <Clock className="w-4 h-4 text-blue-400" />,
  completed: <CheckCircle2 className="w-4 h-4 text-green-400" />,
  blocked: <AlertCircle className="w-4 h-4 text-red-400" />,
};

interface Task {
  _id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: "low" | "medium" | "high" | "critical";
  assignedTo: string;
  createdBy: string;
  tags?: string[];
  dueDate?: number;
  completedAt?: number;
  _creationTime: number;
}

export function TasksBoard() {
  const [filter, setFilter] = useState<TaskStatus | "all">("all");
  const [tasks] = useState<Task[]>(mockTasks as Task[]);

  const filteredTasks = filter === "all" 
    ? tasks 
    : tasks.filter(t => t.status === filter);

  const statusCounts = {
    all: tasks.length,
    pending: tasks.filter(t => t.status === "pending").length,
    in_progress: tasks.filter(t => t.status === "in_progress").length,
    completed: tasks.filter(t => t.status === "completed").length,
    blocked: tasks.filter(t => t.status === "blocked").length,
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="flex-shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-blue-400" />
            Tasks
          </CardTitle>
          <Button size="sm">
            <Plus className="w-4 h-4 mr-1" />
            Add Task
          </Button>
        </div>
        
        {/* Filters */}
        <div className="flex gap-2 mt-4 flex-wrap">
          {(["all", "pending", "in_progress", "completed", "blocked"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${
                filter === status
                  ? "bg-blue-600 text-white"
                  : "bg-gray-800 text-gray-400 hover:bg-gray-700"
              }`}
            >
              {status === "all" ? "All" : status.replace("_", " ")}
              <span className="ml-1.5 opacity-70">({statusCounts[status]})</span>
            </button>
          ))}
        </div>
      </CardHeader>

      <CardContent className="flex-1 overflow-auto">
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <div
              key={task._id}
              className="p-4 bg-gray-800/50 rounded-lg border border-gray-700/50 hover:border-gray-600 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  {statusIcons[task.status]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-medium text-white truncate">
                      {task.title}
                    </h4>
                    <button className="p-1 hover:bg-gray-700 rounded">
                      <MoreHorizontal className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                  
                  {task.description && (
                    <p className="text-sm text-gray-400 mt-1 line-clamp-2">
                      {task.description}
                    </p>
                  )}
                  
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <PriorityBadge priority={task.priority} />
                    <Badge variant="default">{task.assignedTo}</Badge>
                    {task.tags?.map((tag) => (
                      <Badge key={tag} variant="purple">{tag}</Badge>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                    <span>Created {timeAgo(task._creationTime)}</span>
                    {task.dueDate && (
                      <span className="text-yellow-400">
                        Due {formatDate(task.dueDate)}
                      </span>
                    )}
                    {task.completedAt && (
                      <span className="text-green-400">
                        Completed {timeAgo(task.completedAt)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {filteredTasks.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <CheckCircle2 className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>No tasks found</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
