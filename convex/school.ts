import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const createOrUpdateSchool = mutation({
  args: {
    name: v.string(),
    address: v.string(),
    city: v.string(),
    state: v.string(),
    pincode: v.string(),
    latitude: v.optional(v.number()),
    longitude: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    // Check if school already exists
    const existingSchool = await ctx.db.query("school").first();
    
    if (existingSchool) {
      // Update existing school
      return await ctx.db.patch(existingSchool._id, args);
    } else {
      // Create new school
      return await ctx.db.insert("school", args);
    }
  },
});

export const getSchool = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("school").first();
  },
});

export const updateSchoolLocation = mutation({
  args: {
    latitude: v.number(),
    longitude: v.number(),
  },
  handler: async (ctx, args) => {
    const school = await ctx.db.query("school").first();
    if (!school) {
      throw new Error("School not found. Please create school first.");
    }
    
    return await ctx.db.patch(school._id, {
      latitude: args.latitude,
      longitude: args.longitude,
    });
  },
});
