import { action } from "./_generated/server";
import { v } from "convex/values";
import { api } from "./_generated/api";

export const importStudentsFromCSV = action({
  args: {
    csvData: v.string(),
  },
  handler: async (ctx, args) => {
    try {
      const lines = args.csvData.trim().split('\n');
      const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
      
      // Expected headers: name, grade, class, address, city, state, pincode, parentName, parentPhone, parentEmail
      const requiredHeaders = ['name', 'address', 'city', 'state', 'pincode'];
      const missingHeaders = requiredHeaders.filter(h => !headers.includes(h));
      
      if (missingHeaders.length > 0) {
        throw new Error(`Missing required columns: ${missingHeaders.join(', ')}`);
      }

      const results = {
        success: 0,
        errors: [] as string[],
        total: lines.length - 1,
      };

      for (let i = 1; i < lines.length; i++) {
        try {
          const values = lines[i].split(',').map(v => v.trim());
          const studentData: any = {};

          headers.forEach((header, index) => {
            const value = values[index] || '';
            switch (header) {
              case 'name':
                studentData.name = value;
                break;
              case 'grade':
                studentData.grade = value;
                break;
              case 'class':
                studentData.class = value;
                break;
              case 'address':
                studentData.address = value;
                break;
              case 'city':
                studentData.city = value;
                break;
              case 'state':
                studentData.state = value;
                break;
              case 'pincode':
                studentData.pincode = value;
                break;
              case 'parentname':
              case 'parent_name':
                studentData.parentName = value;
                break;
              case 'parentphone':
              case 'parent_phone':
                studentData.parentPhone = value;
                break;
              case 'parentemail':
              case 'parent_email':
                studentData.parentEmail = value;
                break;
            }
          });

          // Validate required fields
          if (!studentData.name || !studentData.address || !studentData.city || !studentData.state || !studentData.pincode) {
            results.errors.push(`Row ${i + 1}: Missing required fields`);
            continue;
          }

          // Geocode the address
          try {
            const geocoded = await ctx.runAction(api.geocoding.geocodeAddress, {
              address: studentData.address,
              city: studentData.city,
              state: studentData.state,
              pincode: studentData.pincode,
            });

            studentData.latitude = geocoded.latitude;
            studentData.longitude = geocoded.longitude;
          } catch (geocodeError) {
            console.warn(`Geocoding failed for row ${i + 1}:`, geocodeError);
            // Continue without coordinates
          }

          // Create student
          await ctx.runMutation(api.students.createStudent, studentData);
          results.success++;
        } catch (error) {
          results.errors.push(`Row ${i + 1}: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
      }

      return results;
    } catch (error) {
      throw new Error(`CSV import failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  },
});
