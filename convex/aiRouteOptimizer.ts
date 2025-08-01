import { action, internalAction } from "./_generated/server";
import { v } from "convex/values";
import { internal, api } from "./_generated/api";
import OpenAI from "openai";

const openai = new OpenAI({
  baseURL: process.env.CONVEX_OPENAI_BASE_URL,
  apiKey: process.env.CONVEX_OPENAI_API_KEY,
});

export const optimizeRouteWithAI = action({
  args: {
    busId: v.id("buses"),
    studentIds: v.array(v.id("students")),
    schoolLocation: v.object({
      latitude: v.number(),
      longitude: v.number(),
    }),
  },
  handler: async (ctx, args): Promise<any> => {
    // Get student locations
    const students = await Promise.all(
      args.studentIds.map(async (studentId) => {
        const student = await ctx.runQuery(api.students.getStudent, { id: studentId });
        if (!student) throw new Error(`Student ${studentId} not found`);
        
        // If student doesn't have coordinates, geocode their address
        if (!student.latitude || !student.longitude) {
          const geocoded = await ctx.runAction(api.geocoding.geocodeAddress, {
            address: student.address,
            city: student.city,
            state: student.state,
            pincode: student.pincode,
          });
          
          // Update student with coordinates
          await ctx.runMutation(api.students.updateStudent, {
            id: studentId,
            latitude: geocoded.latitude,
            longitude: geocoded.longitude,
          });
          
          return {
            ...student,
            latitude: geocoded.latitude,
            longitude: geocoded.longitude,
          };
        }
        
        return student;
      })
    );

    // Use AI to optimize the route
    const optimizedRoute = await ctx.runAction(internal.aiRouteOptimizer.generateOptimalRoute, {
      students: students as any,
      schoolLocation: args.schoolLocation,
    });

    // Calculate route using Google Maps Directions API
    const routeDetails = await ctx.runAction(internal.aiRouteOptimizer.calculateRouteDetails, {
      waypoints: optimizedRoute.waypoints,
      schoolLocation: args.schoolLocation,
    });

    // Save the optimized route
    const routeId: any = await ctx.runMutation(api.routes.createRoute, {
      busId: args.busId,
      studentIds: args.studentIds,
      waypoints: optimizedRoute.waypoints,
      totalDistance: routeDetails.totalDistance,
      totalDuration: routeDetails.totalDuration,
      optimized: true,
    });

    // Update students with pickup order and estimated times
    await Promise.all(
      optimizedRoute.waypoints.map(async (waypoint: any, index: number) => {
        await ctx.runMutation(api.students.updateStudent, {
          id: waypoint.studentId,
          pickupOrder: waypoint.order,
          estimatedPickupTime: waypoint.estimatedTime,
        });
      })
    );

    return {
      routeId,
      optimizedRoute: optimizedRoute.waypoints,
      totalDistance: routeDetails.totalDistance,
      totalDuration: routeDetails.totalDuration,
    };
  },
});

export const generateOptimalRoute = internalAction({
  args: {
    students: v.array(v.object({
      _id: v.id("students"),
      name: v.string(),
      address: v.string(),
      latitude: v.number(),
      longitude: v.number(),
    })),
    schoolLocation: v.object({
      latitude: v.number(),
      longitude: v.number(),
    }),
  },
  handler: async (ctx, args) => {
    const prompt = `
You are an AI route optimization expert for school bus routes. Given the following student locations and school location, optimize the pickup route to minimize total travel time and distance.

School Location: ${args.schoolLocation.latitude}, ${args.schoolLocation.longitude}

Students to pick up:
${args.students.map((student, index) => 
  `${index + 1}. ${student.name} at ${student.latitude}, ${student.longitude} (Address: ${student.address})`
).join('\n')}

Please provide an optimal pickup order considering:
1. Minimize total travel distance
2. Avoid backtracking
3. Create a logical flow from residential areas to school
4. Consider traffic patterns (residential areas first, then main roads)

Respond with a JSON object containing:
{
  "waypoints": [
    {
      "studentId": "student_id",
      "latitude": number,
      "longitude": number,
      "order": number,
      "estimatedTime": "HH:MM" (estimated pickup time, starting from 7:00 AM)
    }
  ],
  "reasoning": "Brief explanation of the optimization strategy used"
}
`;

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.3,
      });

      const content = response.choices[0].message.content;
      if (!content) throw new Error("No response from AI");

      const result = JSON.parse(content);
      
      // Validate and format the response
      const waypoints = result.waypoints.map((wp: any, index: number) => ({
        studentId: wp.studentId,
        latitude: wp.latitude,
        longitude: wp.longitude,
        order: index + 1,
        estimatedTime: wp.estimatedTime,
      }));

      return {
        waypoints,
        reasoning: result.reasoning,
      };
    } catch (error) {
      console.error("AI route optimization error:", error);
      
      // Fallback: simple distance-based optimization
      const waypoints = args.students
        .map((student, index) => ({
          studentId: student._id,
          latitude: student.latitude,
          longitude: student.longitude,
          order: index + 1,
          estimatedTime: `${7 + Math.floor(index * 5 / 60)}:${String((index * 5) % 60).padStart(2, '0')}`,
        }))
        .sort((a, b) => {
          const distA = Math.sqrt(
            Math.pow(a.latitude - args.schoolLocation.latitude, 2) +
            Math.pow(a.longitude - args.schoolLocation.longitude, 2)
          );
          const distB = Math.sqrt(
            Math.pow(b.latitude - args.schoolLocation.latitude, 2) +
            Math.pow(b.longitude - args.schoolLocation.longitude, 2)
          );
          return distB - distA; // Farthest first
        })
        .map((wp, index) => ({ ...wp, order: index + 1 }));

      return {
        waypoints,
        reasoning: "Fallback optimization: sorted by distance from school (farthest first)",
      };
    }
  },
});

export const calculateRouteDetails = internalAction({
  args: {
    waypoints: v.array(v.object({
      studentId: v.id("students"),
      latitude: v.number(),
      longitude: v.number(),
      order: v.number(),
      estimatedTime: v.string(),
    })),
    schoolLocation: v.object({
      latitude: v.number(),
      longitude: v.number(),
    }),
  },
  handler: async (ctx, args) => {
    try {
      // Sort waypoints by order
      const sortedWaypoints = args.waypoints.sort((a, b) => a.order - b.order);
      
      // Create waypoints string for Google Directions API
      const waypointsStr = sortedWaypoints
        .map(wp => `${wp.latitude},${wp.longitude}`)
        .join('|');

      const origin = `${sortedWaypoints[0].latitude},${sortedWaypoints[0].longitude}`;
      const destination = `${args.schoolLocation.latitude},${args.schoolLocation.longitude}`;

      const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${origin}&destination=${destination}&waypoints=${waypointsStr}&optimize=false&key=${process.env.GOOGLE_MAPS_API_KEY}`;

      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`Directions API error: ${response.status}`);
      }

      const data = await response.json();

      if (data.status === "OK" && data.routes.length > 0) {
        const route = data.routes[0];
        const leg = route.legs[0];

        return {
          totalDistance: Math.round(leg.distance.value / 1000 * 100) / 100, // km
          totalDuration: Math.round(leg.duration.value / 60), // minutes
          polyline: route.overview_polyline.points,
        };
      } else {
        throw new Error(`Directions API failed: ${data.status}`);
      }
    } catch (error) {
      console.error("Route calculation error:", error);
      
      // Fallback calculation
      let totalDistance = 0;
      const sortedWaypoints = args.waypoints.sort((a, b) => a.order - b.order);
      
      for (let i = 0; i < sortedWaypoints.length; i++) {
        const current = sortedWaypoints[i];
        const next = i === sortedWaypoints.length - 1 
          ? args.schoolLocation 
          : sortedWaypoints[i + 1];
        
        // Haversine distance calculation
        const R = 6371; // Earth's radius in km
        const dLat = (next.latitude - current.latitude) * Math.PI / 180;
        const dLon = (next.longitude - current.longitude) * Math.PI / 180;
        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
          Math.cos(current.latitude * Math.PI / 180) * Math.cos(next.latitude * Math.PI / 180) *
          Math.sin(dLon/2) * Math.sin(dLon/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        totalDistance += R * c;
      }

      return {
        totalDistance: Math.round(totalDistance * 100) / 100,
        totalDuration: Math.round(totalDistance * 2), // Rough estimate: 2 minutes per km
        polyline: "",
      };
    }
  },
});

export const generateRouteInsights = action({
  args: {
    routeId: v.id("routes"),
  },
  handler: async (ctx, args): Promise<any> => {
    const route: any = await ctx.runQuery(api.routes.getRoute, { id: args.routeId });
    if (!route) throw new Error("Route not found");

    const bus: any = await ctx.runQuery(api.buses.getBus, { id: route.busId });
    if (!bus) throw new Error("Bus not found");

    const students = await Promise.all(
      route.studentIds.map((id: any) => ctx.runQuery(api.students.getStudent, { id }))
    );

    const prompt: string = `
Analyze this school bus route and provide insights and recommendations:

Bus Details:
- Bus Number: ${bus.busNumber}
- Driver: ${bus.driverName}
- Capacity: ${bus.capacity}
- Current Students: ${students.length}

Route Details:
- Total Distance: ${route.totalDistance} km
- Total Duration: ${route.totalDuration} minutes
- Number of Stops: ${route.waypoints.length}

Students on Route:
${students.map((student: any, index: number) => 
  student ? `${index + 1}. ${student.name} - ${student.address}, ${student.city}` : `${index + 1}. Unknown student`
).join('\n')}

Waypoints:
${route.waypoints.map((wp: any) => 
  `Stop ${wp.order}: ${wp.estimatedTime} at ${wp.latitude}, ${wp.longitude}`
).join('\n')}

Please provide:
1. Route efficiency analysis
2. Potential optimization suggestions
3. Safety considerations
4. Time management recommendations
5. Capacity utilization assessment

Respond in a structured format with clear sections.
`;

    try {
      const response: any = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.5,
      });

      return {
        insights: response.choices[0].message.content || "No insights generated",
        routeEfficiency: Math.round((bus.capacity / students.length) * 100),
        averageStopTime: Math.round(route.totalDuration / route.waypoints.length),
      };
    } catch (error) {
      console.error("AI insights generation error:", error);
      return {
        insights: "Unable to generate AI insights at this time.",
        routeEfficiency: Math.round((bus.capacity / students.length) * 100),
        averageStopTime: Math.round(route.totalDuration / route.waypoints.length),
      };
    }
  },
});
