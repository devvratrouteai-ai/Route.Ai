import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const createRoute = mutation({
  args: {
    busId: v.id("buses"),
    studentIds: v.array(v.id("students")),
    waypoints: v.array(v.object({
      studentId: v.id("students"),
      latitude: v.number(),
      longitude: v.number(),
      order: v.number(),
      estimatedTime: v.string(),
    })),
    totalDistance: v.number(),
    totalDuration: v.number(),
    optimized: v.boolean(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("routes", {
      busId: args.busId,
      studentIds: args.studentIds,
      waypoints: args.waypoints,
      totalDistance: args.totalDistance,
      totalDuration: args.totalDuration,
      optimized: args.optimized,
    });
  },
});

export const getRoute = query({
  args: { id: v.id("routes") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const getRoutesByBus = query({
  args: { busId: v.id("buses") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("routes")
      .withIndex("by_bus", (q) => q.eq("busId", args.busId))
      .collect();
  },
});

export const getAllRoutes = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("routes").collect();
  },
});

export const updateRoute = mutation({
  args: {
    id: v.id("routes"),
    waypoints: v.optional(v.array(v.object({
      studentId: v.id("students"),
      latitude: v.number(),
      longitude: v.number(),
      order: v.number(),
      estimatedTime: v.string(),
    }))),
    totalDistance: v.optional(v.number()),
    totalDuration: v.optional(v.number()),
    optimized: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    return await ctx.db.patch(id, updates);
  },
});

export const deleteRoute = mutation({
  args: { id: v.id("routes") },
  handler: async (ctx, args) => {
    return await ctx.db.delete(args.id);
  },
});
