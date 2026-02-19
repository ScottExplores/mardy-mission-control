import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("agents").collect();
  },
});

export const get = query({
  args: { name: v.string() },
  handler: async (ctx, args) => {
    const agents = await ctx.db.query("agents").collect();
    return agents.find(a => a.name.toLowerCase() === args.name.toLowerCase());
  },
});

export const updateStatus = mutation({
  args: {
    id: v.id("agents"),
    status: v.union(v.literal("active"), v.literal("idle"), v.literal("offline"), v.literal("working")),
    currentTask: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    await ctx.db.patch(id, {
      ...updates,
      lastActive: Date.now(),
    });
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    role: v.string(),
    description: v.string(),
    model: v.string(),
    avatar: v.string(),
    color: v.string(),
    capabilities: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("agents", {
      ...args,
      status: "idle",
      lastActive: Date.now(),
    });
  },
});

// Seed initial agents
export const seedAgents = mutation({
  args: {},
  handler: async (ctx) => {
    const existing = await ctx.db.query("agents").collect();
    if (existing.length > 0) return;

    const agents = [
      {
        name: "Mardy",
        role: "Main Coordinator",
        description: "Primary AI assistant, orchestrates all agents and handles direct communication with Scott",
        model: "claude-sonnet-4-5",
        avatar: "🦞",
        color: "#ef4444",
        capabilities: ["coordination", "planning", "communication", "memory", "delegation"],
        status: "active" as const,
        lastActive: Date.now(),
      },
      {
        name: "DeFi Agent",
        role: "DeFi Specialist",
        description: "Handles DeFi operations, wallet management, and blockchain interactions",
        model: "claude-sonnet-4-5",
        avatar: "💰",
        color: "#22c55e",
        capabilities: ["defi", "wallet", "trading", "yield", "blockchain"],
        status: "idle" as const,
        lastActive: Date.now(),
      },
      {
        name: "Vibe Agent",
        role: "Developer",
        description: "Builds apps, deploys projects, handles coding tasks",
        model: "claude-opus-4-5",
        avatar: "🛠️",
        color: "#3b82f6",
        capabilities: ["coding", "deployment", "frontend", "backend", "devops"],
        status: "working" as const,
        currentTask: "Building Mission Control Dashboard",
        lastActive: Date.now(),
      },
    ];

    for (const agent of agents) {
      await ctx.db.insert("agents", agent);
    }
  },
});
