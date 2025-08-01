import { mutation, action } from "./_generated/server";
import { v } from "convex/values";
import { api } from "./_generated/api";

export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

export const processStudentFile = action({
  args: {
    storageId: v.id("_storage"),
  },
  handler: async (ctx, args) => {
    // Get the file from storage
    const file = await ctx.storage.get(args.storageId);
    if (!file) {
      throw new Error("File not found");
    }

    // Convert blob to text
    const text = await file.text();
    const lines = text.split('\n').filter(line => line.trim());
    
    if (lines.length === 0) {
      throw new Error("File is empty");
    }

    // Parse CSV/TSV format
    const students = [];
    const headers = lines[0].split(/[,\t]/).map(h => h.trim().toLowerCase());
    
    // Expected headers: name, rollnumber, class, parentname, parentphone, parentemail, address, city, state, pincode
    const requiredFields = ['name', 'rollnumber', 'class', 'parentname', 'parentphone', 'address', 'city', 'state', 'pincode'];
    
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(/[,\t]/).map(v => v.trim());
      if (values.length < headers.length) continue;
      
      const student: any = {};
      headers.forEach((header, index) => {
        student[header] = values[index] || '';
      });
      
      // Validate required fields
      const hasAllRequired = requiredFields.every(field => student[field]);
      if (hasAllRequired) {
        students.push({
          name: student.name,
          rollNumber: student.rollnumber,
          class: student.class,
          parentName: student.parentname,
          parentPhone: student.parentphone,
          parentEmail: student.parentemail || '',
          address: student.address,
          city: student.city,
          state: student.state,
          pincode: student.pincode,
        });
      }
    }

    // Create students in database
    let successCount = 0;
    let errorCount = 0;
    
    for (const studentData of students) {
      try {
        await ctx.runMutation(api.students.createStudent, studentData);
        successCount++;
      } catch (error) {
        errorCount++;
        console.error('Error creating student:', error);
      }
    }

    return {
      totalProcessed: students.length,
      successCount,
      errorCount,
      sampleFormat: "name,rollnumber,class,parentname,parentphone,parentemail,address,city,state,pincode"
    };
  },
});
