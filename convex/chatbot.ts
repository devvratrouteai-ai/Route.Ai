import { action } from "./_generated/server";
import { v } from "convex/values";
import { api } from "./_generated/api";
import OpenAI from "openai";

const openai = new OpenAI({
  baseURL: process.env.CONVEX_OPENAI_BASE_URL,
  apiKey: process.env.CONVEX_OPENAI_API_KEY,
});

export const chatWithBot = action({
  args: {
    message: v.string(),
    context: v.optional(v.string()),
  },
  handler: async (ctx, args): Promise<any> => {
    try {
      // Get system context
      const students: any = await ctx.runQuery(api.students.getAllStudents);
      const buses: any = await ctx.runQuery(api.buses.getAllBuses);
      const routes: any = await ctx.runQuery(api.routes.getAllRoutes);
      const school: any = await ctx.runQuery(api.school.getSchool);

      const systemPrompt: string = `You are a helpful assistant for a School Bus Management System. You can help with:

1. Student Management: Adding, editing, viewing student information
2. Bus Management: Managing bus fleet, drivers, capacity
3. Route Optimization: AI-powered route planning and optimization
4. School Setup: Configuring school location and details
5. General questions about the system

Current System Status:
- Total Students: ${students?.length || 0}
- Total Buses: ${buses?.length || 0}
- Total Routes: ${routes?.length || 0}
- School Setup: ${school ? 'Complete' : 'Pending'}

Be helpful, concise, and provide actionable guidance. If users ask about specific features, guide them to the appropriate section of the application.`;

      const response: any = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: args.message }
        ],
        temperature: 0.7,
        max_tokens: 500,
      });

      return {
        message: response.choices[0].message.content || "I'm sorry, I couldn't process your request.",
        timestamp: Date.now(),
      };
    } catch (error) {
      console.error("Chatbot error:", error);
      return {
        message: "I'm experiencing some technical difficulties. Please try again later.",
        timestamp: Date.now(),
      };
    }
  },
});
