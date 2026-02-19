import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const list = query({
  args: {
    agentId: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let jobs = await ctx.db.query("cronJobs").order("asc").collect();
    
    if (args.agentId) {
      jobs = jobs.filter(j => j.agentId === args.agentId);
    }
    
    // Sort by next run time
    return jobs.sort((a, b) => a.nextRun - b.nextRun);
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    description: v.optional(v.string()),
    schedule: v.string(),
    nextRun: v.number(),
    agentId: v.string(),
    type: v.union(v.literal("cron"), v.literal("scheduled"), v.literal("recurring")),
    action: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("cronJobs", {
      ...args,
      enabled: true,
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("cronJobs"),
    name: v.optional(v.string()),
    description: v.optional(v.string()),
    schedule: v.optional(v.string()),
    nextRun: v.optional(v.number()),
    enabled: v.optional(v.boolean()),
    lastRun: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    await ctx.db.patch(id, updates);
  },
});

export const remove = mutation({
  args: { id: v.id("cronJobs") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
