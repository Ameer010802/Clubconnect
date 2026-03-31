import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const list = query({
  args: { groupId: v.string() },
  handler: async (ctx, args) => {
    const messages = await ctx.db
      .query("messages")
      .withIndex("by_groupId", (q) => q.eq("groupId", args.groupId))
      .order("asc")
      .collect();

    const messagesWithAuthors = await Promise.all(
      messages.map(async (message) => {
        const author = await ctx.db.get(message.authorId);
        return {
          ...message,
          author: author
            ? { name: author.name, email: author.email }
            : { name: "Unknown", email: null },
        };
      })
    );

    return messagesWithAuthors;
  },
});

export const send = mutation({
  args: {
    text: v.string(),
    groupId: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Please sign in to send messages");
    }

    await ctx.db.insert("messages", {
      text: args.text,
      authorId: userId,
      groupId: args.groupId,
      createdAt: Date.now(),
    });
  },
});
