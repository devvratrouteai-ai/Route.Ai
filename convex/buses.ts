import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const createBus = mutation({
  args: {
    busNumber: v.string(),
    driverName: v.string(),
    capacity: v.number(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("buses", {
      busNumber: args.busNumber,
      driverName: args.driverName,
      capacity: args.capacity,
      currentStudents: 0,
    });
  },
});

export const getBus = query({
  args: { id: v.id("buses") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const getAllBuses = query({
  args: {},
  handler: async (ctx) => {
    const buses = await ctx.db.query("buses").collect();
    
    // Update current student count for each bus
    const busesWithStudentCount = await Promise.all(
      buses.map(async (bus) => {
        const students = await ctx.db
          .query("students")
          .withIndex("by_bus", (q) => q.eq("busId", bus._id))
          .collect();
        
        return {
          ...bus,
          currentStudents: students.length,
        };
      })
    );
    
    return busesWithStudentCount;
  },
});

export const updateBus = mutation({
  args: {
    id: v.id("buses"),
    busNumber: v.optional(v.string()),
    driverName: v.optional(v.string()),
    capacity: v.optional(v.number()),
    currentStudents: v.optional(v.number()),
    routeDistance: v.optional(v.number()),
    routeDuration: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    return await ctx.db.patch(id, updates);
  },
});

export const deleteBus = mutation({
  args: { id: v.id("buses") },
  handler: async (ctx, args) => {
    // First, unassign all students from this bus
    const students = await ctx.db
      .query("students")
      .withIndex("by_bus", (q) => q.eq("busId", args.id))
      .collect();
    
    for (const student of students) {
      await ctx.db.patch(student._id, {
        busId: undefined,
        pickupOrder: undefined,
        estimatedPickupTime: undefined,
      });
    }
    
    // Delete associated routes
    const routes = await ctx.db
      .query("routes")
      .withIndex("by_bus", (q) => q.eq("busId", args.id))
      .collect();
    
    for (const route of routes) {
      await ctx.db.delete(route._id);
    }
    
    // Finally, delete the bus
    return await ctx.db.delete(args.id);
  },
});

export const getBusCapacityInfo = query({
  args: { id: v.id("buses") },
  handler: async (ctx, args) => {
    const bus = await ctx.db.get(args.id);
    if (!bus) return null;
    
    const students = await ctx.db
      .query("students")
      .withIndex("by_bus", (q) => q.eq("busId", args.id))
      .collect();
    
    return {
      ...bus,
      currentStudents: students.length,
      availableSeats: bus.capacity - students.length,
      utilizationPercentage: Math.round((students.length / bus.capacity) * 100),
    };
  },
});
