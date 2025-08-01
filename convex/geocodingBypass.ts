import { action } from "./_generated/server";
import { v } from "convex/values";
import { api } from "./_generated/api";

// Rajasthan cities with approximate coordinates for prototype
const rajasthanCities: Record<string, { lat: number; lng: number }> = {
  'jaipur': { lat: 26.9124, lng: 75.7873 },
  'jodhpur': { lat: 26.2389, lng: 73.0243 },
  'udaipur': { lat: 24.5854, lng: 73.7125 },
  'kota': { lat: 25.2138, lng: 75.8648 },
  'bikaner': { lat: 28.0229, lng: 73.3119 },
  'ajmer': { lat: 26.4499, lng: 74.6399 },
  'sikar': { lat: 27.6094, lng: 75.1394 },
  'alwar': { lat: 27.5530, lng: 76.6346 },
  'bharatpur': { lat: 27.2152, lng: 77.4909 },
  'pali': { lat: 25.7711, lng: 73.3234 },
  'tonk': { lat: 26.1684, lng: 75.7886 },
  'churu': { lat: 28.2969, lng: 74.9647 },
  'sri ganganagar': { lat: 29.9157, lng: 73.8772 },
  'hanumangarh': { lat: 29.5819, lng: 74.3089 },
  'jhunjhunu': { lat: 28.1267, lng: 75.3980 },
  'dausa': { lat: 26.8947, lng: 76.3308 },
  'sawai madhopur': { lat: 26.0173, lng: 76.3440 },
  'nagaur': { lat: 27.2038, lng: 73.7340 },
  'bundi': { lat: 25.4305, lng: 75.6499 },
  'jhalawar': { lat: 24.5965, lng: 76.1608 },
};

// Generate random coordinates within a city area (±0.05 degrees for variety)
function generateRandomCoordinates(baseCoords: { lat: number; lng: number }) {
  return {
    lat: baseCoords.lat + (Math.random() - 0.5) * 0.1, // ±0.05 degrees
    lng: baseCoords.lng + (Math.random() - 0.5) * 0.1,
  };
}

export const geocodeAddressBypass = action({
  args: {
    address: v.string(),
    city: v.string(),
    state: v.string(),
    pincode: v.string(),
  },
  handler: async (ctx, args): Promise<{
    latitude: number | null;
    longitude: number | null;
    success: boolean;
    error?: string;
  }> => {
    try {
      const cityKey = args.city.toLowerCase().trim();
      const baseCoords = rajasthanCities[cityKey];
      
      if (baseCoords) {
        const coords = generateRandomCoordinates(baseCoords);
        return {
          latitude: coords.lat,
          longitude: coords.lng,
          success: true,
        };
      } else {
        // Default to Sikar if city not found
        const coords = generateRandomCoordinates(rajasthanCities['sikar']);
        return {
          latitude: coords.lat,
          longitude: coords.lng,
          success: true,
        };
      }
    } catch (error) {
      console.error("Geocoding bypass error:", error);
      return {
        latitude: null,
        longitude: null,
        success: false,
        error: error instanceof Error ? error.message : "Unknown geocoding error",
      };
    }
  },
});

export const geocodeAllStudentsBypass = action({
  args: {},
  handler: async (ctx): Promise<any> => {
    const students: any = await ctx.runQuery(api.students.getAllStudents);
    const ungeocodedStudents: any = students.filter((s: any) => !s.latitude || !s.longitude);
    
    let successCount = 0;
    let errorCount = 0;
    
    for (const student of ungeocodedStudents) {
      try {
        const result = await ctx.runAction(api.geocodingBypass.geocodeAddressBypass, {
          address: student.address,
          city: student.city,
          state: student.state,
          pincode: student.pincode,
        });
        
        if (result.success && result.latitude && result.longitude) {
          await ctx.runMutation(api.students.updateStudent, {
            id: student._id,
            latitude: result.latitude,
            longitude: result.longitude,
          });
          successCount++;
        } else {
          errorCount++;
        }
        
        // Small delay to simulate processing
        await new Promise(resolve => setTimeout(resolve, 100));
      } catch (error) {
        errorCount++;
      }
    }
    
    return { successCount, errorCount, total: ungeocodedStudents.length };
  },
});
