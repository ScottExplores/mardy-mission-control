import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Tasks table
  tasks: defineTable({
    title: v.string(),
    description: v.optional(v.string()),
    status: v.union(v.literal("pending"), v.literal("in_progress"), v.literal("completed"), v.literal("blocked")),
    priority: v.union(v.literal("low"), v.literal("medium"), v.literal("high"), v.literal("critical")),
    assignedTo: v.string(), // "mardy", "defi", "vibe", or other agent names
    createdBy: v.string(),
    dueDate: v.optional(v.number()), // timestamp
    completedAt: v.optional(v.number()),
    tags: v.optional(v.array(v.string())),
    notes: v.optional(v.string()),
  }).index("by_status", ["status"])
    .index("by_assignee", ["assignedTo"])
    .index("by_priority", ["priority"]),

  // Cron/Calendar events
  cronJobs: defineTable({
    name: v.string(),
    description: v.optional(v.string()),
    schedule: v.string(), // cron expression or human readable
    nextRun: v.number(), // timestamp
    lastRun: v.optional(v.number()),
    agentId: v.string(),
    enabled: v.boolean(),
    type: v.union(v.literal("cron"), v.literal("scheduled"), v.literal("recurring")),
    action: v.string(), // what the job does
  }).index("by_agent", ["agentId"])
    .index("by_next_run", ["nextRun"]),

  // Memory documents
  memories: defineTable({
    title: v.string(),
    content: v.string(),
    type: v.union(v.literal("daily"), v.literal("longterm"), v.literal("conversation"), v.literal("learning")),
    agentId: v.string(),
    tags: v.optional(v.array(v.string())),
    relatedMemories: v.optional(v.array(v.id("memories"))),
    timestamp: v.number(),
    source: v.optional(v.string()), // file path or conversation id
  }).index("by_agent", ["agentId"])
    .index("by_type", ["type"])
    .index("by_timestamp", ["timestamp"])
    .searchIndex("search_content", {
      searchField: "content",
      filterFields: ["agentId", "type"],
    }),

  // Agents/Team members
  agents: defineTable({
    name: v.string(),
    role: v.string(),
    description: v.string(),
    model: v.string(), // e.g., "claude-sonnet-4-5", "claude-opus-4-5"
    status: v.union(v.literal("active"), v.literal("idle"), v.literal("offline"), v.literal("working")),
    currentTask: v.optional(v.string()),
    avatar: v.string(), // emoji or image url
    color: v.string(), // theme color
    capabilities: v.array(v.string()),
    lastActive: v.number(),
  }).index("by_status", ["status"]),

  // Activity log
  activityLog: defineTable({
    agentId: v.string(),
    action: v.string(),
    details: v.optional(v.string()),
    timestamp: v.number(),
    type: v.union(v.literal("task"), v.literal("message"), v.literal("cron"), v.literal("system")),
  }).index("by_agent", ["agentId"])
    .index("by_timestamp", ["timestamp"]),
});
