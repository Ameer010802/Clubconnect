import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {},
  handler: async (ctx) => {
    const clubs = await ctx.db
      .query("clubs")
      .withIndex("by_createdAt")
      .order("desc")
      .collect();
    return clubs;
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    description: v.string(),
    imageUrl: v.string(),
    vibe: v.string(),
    location: v.string(),
    distance: v.string(),
  },
  handler: async (ctx, args) => {
    const clubId = await ctx.db.insert("clubs", {
      name: args.name,
      description: args.description,
      imageUrl: args.imageUrl,
      vibe: args.vibe,
      location: args.location,
      distance: args.distance,
      createdAt: Date.now(),
    });
    return clubId;
  },
});
