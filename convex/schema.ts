import { defineSchema, defineTable } from "convex/server";
import { authTables } from "@convex-dev/auth/server";
import { v } from "convex/values";

export default defineSchema({
  ...authTables,
  messages: defineTable({
    text: v.string(),
    authorId: v.id("users"),
    groupId: v.string(),
    createdAt: v.number(),
  }).index("by_groupId", ["groupId"]),
  clubs: defineTable({
    name: v.string(),
    description: v.string(),
    imageUrl: v.string(),
    vibe: v.string(),
    location: v.string(),
    distance: v.string(),
    createdAt: v.number(),
  }).index("by_createdAt", ["createdAt"]),
});
