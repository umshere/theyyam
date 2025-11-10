import { GoogleGenAI } from "@google/genai";
import { GeoCoordinates } from "../types";

const MODEL_NAME = 'gemini-2.5-flash';

export const generateCustomItinerary = async (prompt: string, location?: GeoCoordinates) => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const toolConfig = location ? {
      retrievalConfig: {
        latLng: {
          latitude: location.lat,
          longitude: location.lng
        }
      }
  } : undefined;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `You are an expert on Theyyam in Kerala. A user wants a custom travel plan. Their request is: "${prompt}". 
      Please provide a suggested itinerary. Be specific about temples, times, and travel advice. 
      Use your knowledge and the available tools to suggest real places and routes. Format the response in Markdown.`,
      config: {
        tools: [{ googleMaps: {}, googleSearch: {} }],
        toolConfig: toolConfig,
      },
    });

    const text = response.text;
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    return { text, groundingChunks };
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate itinerary. Please try again.");
  }
};
