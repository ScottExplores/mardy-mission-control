import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const list = query({
  args: {
    agentId: v.optional(v.string()),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    let logs = await ctx.db
      .query("activityLog")
      .order("desc")
      .collect();
    
    if (args.agentId) {
      logs = logs.filter(l => l.agentId === args.agentId);
    }
    
    return logs.slice(0, args.limit || 50);
  },
});

export const create = mutation({
  args: {
    agentId: v.string(),
    action: v.string(),
    details: v.optional(v.string()),
    type: v.union(v.literal("task"), v.literal("message"), v.literal("cron"), v.literal("system")),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("activityLog", {
      ...args,
      timestamp: Date.now(),
    });
  },
});
