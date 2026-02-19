import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const list = query({
  args: {
    agentId: v.optional(v.string()),
    type: v.optional(v.union(v.literal("daily"), v.literal("longterm"), v.literal("conversation"), v.literal("learning"))),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    let memories = await ctx.db
      .query("memories")
      .order("desc")
      .collect();
    
    if (args.agentId) {
      memories = memories.filter(m => m.agentId === args.agentId);
    }
    if (args.type) {
      memories = memories.filter(m => m.type === args.type);
    }
    
    if (args.limit) {
      memories = memories.slice(0, args.limit);
    }
    
    return memories;
  },
});

export const search = query({
  args: {
    query: v.string(),
    agentId: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let results = await ctx.db
      .query("memories")
      .withSearchIndex("search_content", q => {
        let search = q.search("content", args.query);
        if (args.agentId) {
          search = search.eq("agentId", args.agentId);
        }
        return search;
      })
      .take(20);
    
    return results;
  },
});

export const create = mutation({
  args: {
    title: v.string(),
    content: v.string(),
    type: v.union(v.literal("daily"), v.literal("longterm"), v.literal("conversation"), v.literal("learning")),
    agentId: v.string(),
    tags: v.optional(v.array(v.string())),
    source: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("memories", {
      ...args,
      timestamp: Date.now(),
    });
  },
});

export const remove = mutation({
  args: { id: v.id("memories") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
