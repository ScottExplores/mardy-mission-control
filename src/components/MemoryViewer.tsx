"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { mockMemories } from "@/lib/mock-data";
import { timeAgo, formatDateTime } from "@/lib/utils";
import {
  Brain,
  Search,
  FileText,
  Clock,
  Tag,
  ExternalLink,
} from "lucide-react";

interface Memory {
  _id: string;
  title: string;
  content: string;
  type: "daily" | "longterm" | "conversation" | "learning";
  agentId: string;
  tags?: string[];
  timestamp: number;
  source?: string;
}

const typeConfig: Record<string, { color: string; label: string }> = {
  daily: { color: "bg-blue-500/20 text-blue-400 border-blue-500/30", label: "Daily" },
  longterm: { color: "bg-purple-500/20 text-purple-400 border-purple-500/30", label: "Long-term" },
  conversation: { color: "bg-green-500/20 text-green-400 border-green-500/30", label: "Conversation" },
  learning: { color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30", label: "Learning" },
};

export function MemoryViewer() {
  const [memories] = useState<Memory[]>(mockMemories as Memory[]);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string | null>(null);
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);

  const filteredMemories = memories.filter((m) => {
    const matchesSearch = searchQuery === "" || 
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = !typeFilter || m.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="flex-shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-pink-400" />
            Memory
          </CardTitle>
          <Badge variant="purple">{memories.length} entries</Badge>
        </div>

        {/* Search */}
        <div className="mt-4 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search memories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        {/* Type Filters */}
        <div className="flex gap-2 mt-3 flex-wrap">
          <button
            onClick={() => setTypeFilter(null)}
            className={`px-3 py-1 text-xs rounded-lg transition-colors ${
              !typeFilter
                ? "bg-purple-600 text-white"
                : "bg-gray-800 text-gray-400 hover:bg-gray-700"
            }`}
          >
            All
          </button>
          {Object.entries(typeConfig).map(([type, config]) => (
            <button
              key={type}
              onClick={() => setTypeFilter(type)}
              className={`px-3 py-1 text-xs rounded-lg transition-colors ${
                typeFilter === type
                  ? "bg-purple-600 text-white"
                  : "bg-gray-800 text-gray-400 hover:bg-gray-700"
              }`}
            >
              {config.label}
            </button>
          ))}
        </div>
      </CardHeader>

      <CardContent className="flex-1 overflow-auto">
        {selectedMemory ? (
          // Detail View
          <div>
            <button
              onClick={() => setSelectedMemory(null)}
              className="text-sm text-gray-400 hover:text-white mb-4 flex items-center gap-1"
            >
              ← Back to list
            </button>
            
            <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-white">{selectedMemory.title}</h3>
                <span className={`px-2 py-0.5 rounded-full text-xs border ${typeConfig[selectedMemory.type].color}`}>
                  {typeConfig[selectedMemory.type].label}
                </span>
              </div>
              
              <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {formatDateTime(selectedMemory.timestamp)}
                </span>
                <span>{selectedMemory.agentId}</span>
                {selectedMemory.source && (
                  <span className="flex items-center gap-1">
                    <FileText className="w-3 h-3" />
                    {selectedMemory.source}
                  </span>
                )}
              </div>
              
              <div className="prose prose-invert prose-sm max-w-none">
                <p className="text-gray-300 whitespace-pre-wrap">{selectedMemory.content}</p>
              </div>
              
              {selectedMemory.tags && selectedMemory.tags.length > 0 && (
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-700">
                  <Tag className="w-3 h-3 text-gray-500" />
                  {selectedMemory.tags.map((tag) => (
                    <Badge key={tag} variant="default">{tag}</Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          // List View
          <div className="space-y-3">
            {filteredMemories.map((memory) => (
              <div
                key={memory._id}
                onClick={() => setSelectedMemory(memory)}
                className="p-4 bg-gray-800/50 rounded-lg border border-gray-700/50 hover:border-gray-600 transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-0.5 rounded-full text-xs border ${typeConfig[memory.type].color}`}>
                        {typeConfig[memory.type].label}
                      </span>
                      <span className="text-xs text-gray-500">{memory.agentId}</span>
                    </div>
                    <h4 className="font-medium text-white truncate">{memory.title}</h4>
                    <p className="text-sm text-gray-400 mt-1 line-clamp-2">
                      {memory.content}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs text-gray-500">
                        {timeAgo(memory.timestamp)}
                      </span>
                      {memory.tags?.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="default" className="text-xs">{tag}</Badge>
                      ))}
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-600 flex-shrink-0" />
                </div>
              </div>
            ))}

            {filteredMemories.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <Brain className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No memories found</p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
