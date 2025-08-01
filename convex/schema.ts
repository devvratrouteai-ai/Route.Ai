import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  students: defineTable({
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
    busId: v.optional(v.id("buses")),
    pickupOrder: v.optional(v.number()),
    estimatedPickupTime: v.optional(v.string()),
  })
    .index("by_bus", ["busId"])
    .index("by_city", ["city"])
    .index("by_pincode", ["pincode"]),

  buses: defineTable({
    busNumber: v.string(),
    driverName: v.string(),
    capacity: v.number(),
    currentStudents: v.number(),
    routeDistance: v.optional(v.number()),
    routeDuration: v.optional(v.number()),
  }),

  school: defineTable({
    name: v.string(),
    address: v.string(),
    city: v.string(),
    state: v.string(),
    pincode: v.string(),
    latitude: v.optional(v.number()),
    longitude: v.optional(v.number()),
  }),

  routes: defineTable({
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
  }).index("by_bus", ["busId"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
