import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const createStudent = mutation({
  args: {
    name: v.string(),
    grade: v.optional(v.string()),
    class: v.optional(v.string()),
    address: v.string(),
    city: v.string(),
    state: v.string(),
    pincode: v.string(),
    parentName: v.optional(v.string()),
    parentPhone: v.optional(v.string()),
    parentEmail: v.optional(v.string()),
    latitude: v.optional(v.number()),
    longitude: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("students", {
      ...args,
      busId: undefined,
      pickupOrder: undefined,
      estimatedPickupTime: undefined,
    });
  },
});

export const getStudent = query({
  args: { id: v.id("students") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const getAllStudents = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("students").collect();
  },
});

export const getStudentsByBus = query({
  args: { busId: v.id("buses") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("students")
      .withIndex("by_bus", (q) => q.eq("busId", args.busId))
      .collect();
  },
});

export const getStudentsByCity = query({
  args: { city: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("students")
      .withIndex("by_city", (q) => q.eq("city", args.city))
      .collect();
  },
});

export const getStudentsByPincode = query({
  args: { pincode: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("students")
      .withIndex("by_pincode", (q) => q.eq("pincode", args.pincode))
      .collect();
  },
});

export const updateStudent = mutation({
  args: {
    id: v.id("students"),
    name: v.optional(v.string()),
    grade: v.optional(v.string()),
    class: v.optional(v.string()),
    address: v.optional(v.string()),
    city: v.optional(v.string()),
    state: v.optional(v.string()),
    pincode: v.optional(v.string()),
    parentName: v.optional(v.string()),
    parentPhone: v.optional(v.string()),
    parentEmail: v.optional(v.string()),
    latitude: v.optional(v.number()),
    longitude: v.optional(v.number()),
    busId: v.optional(v.id("buses")),
    pickupOrder: v.optional(v.number()),
    estimatedPickupTime: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    return await ctx.db.patch(id, updates);
  },
});

export const deleteStudent = mutation({
  args: { id: v.id("students") },
  handler: async (ctx, args) => {
    return await ctx.db.delete(args.id);
  },
});

export const assignStudentToBus = mutation({
  args: {
    studentId: v.id("students"),
    busId: v.id("buses"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.patch(args.studentId, {
      busId: args.busId,
    });
  },
});

export const unassignStudentFromBus = mutation({
  args: { studentId: v.id("students") },
  handler: async (ctx, args) => {
    return await ctx.db.patch(args.studentId, {
      busId: undefined,
      pickupOrder: undefined,
      estimatedPickupTime: undefined,
    });
  },
});
