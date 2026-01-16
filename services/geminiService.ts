import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getSortingAdvice = async (query: string): Promise<string> => {
  if (!apiKey) return "AI service is currently unavailable. Please check your API key.";
  
  try {
    const model = 'gemini-2.5-flash-latest';
    const systemInstruction = `You are EcoBot, a helpful and knowledgeable recycling assistant for the EcoCollect app. 
    Your goal is to help users correctly sort their waste, understand recycling symbols, and motivate them to be more eco-friendly.
    Keep answers concise, friendly, and practical. 
    If a user asks about a specific item, tell them which category it belongs to (Organic, Recyclable, E-Waste, Hazardous, Bulk, or General) and how to prepare it (e.g., rinse it, remove batteries).`;

    const response = await ai.models.generateContent({
      model,
      contents: query,
      config: {
        systemInstruction,
      }
    });

    return response.text || "I'm sorry, I couldn't process that request right now.";
  } catch (error) {
    console.error("Error fetching sorting advice:", error);
    return "Sorry, I'm having trouble connecting to the recycling database. Please try again later.";
  }
};

export const analyzeImpact = async (wasteItems: string[]): Promise<string> => {
    if (!apiKey) return "AI analysis unavailable.";

    try {
        const model = 'gemini-2.5-flash-latest';
        const prompt = `Analyze the environmental impact of recycling the following items: ${wasteItems.join(', ')}. 
        Provide a brief, encouraging summary of the CO2 saved and potential resources recovered. Limit to 3 sentences.`;

        const response = await ai.models.generateContent({
            model,
            contents: prompt,
        });

        return response.text || "Great job recycling these items!";
    } catch (error) {
        console.error("Error analyzing impact:", error);
        return "Great job keeping these items out of the landfill!";
    }
}