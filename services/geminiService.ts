
import { GoogleGenAI, Type } from "@google/genai";
import { SocialPlatform, PostTone, PostGoal, BrandVoice } from "../types";

const API_KEY = process.env.API_KEY || "";

export const generateSocialPosts = async (params: {
  topic: string;
  platform: SocialPlatform;
  tone: PostTone;
  goal: PostGoal;
  count: number;
  useEmoji: boolean;
  brandVoice?: BrandVoice | null;
}) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const brandContext = params.brandVoice 
    ? `Brand Name: ${params.brandVoice.name}. Description: ${params.brandVoice.description}. Keywords: ${params.brandVoice.keywords.join(", ")}.`
    : "";

  const systemInstruction = `You are an expert social media manager. Generate ${params.count} unique post variations for ${params.platform}.
  Topic: ${params.topic}
  Tone: ${params.tone}
  Goal: ${params.goal}
  Emojis: ${params.useEmoji ? "Enabled" : "Disabled"}
  ${brandContext}

  Rules:
  - Instagram: Visual focus, short punchy lines, emoji-heavy (if enabled), up to 30 relevant hashtags.
  - Twitter/X: Concise, under 280 characters, strong hook, max 3 hashtags.
  - LinkedIn: Professional, storytelling-driven, bullet points for readability, insightful.
  - Facebook: Conversational, community-focused, calls to action.
  - Format the response strictly as a JSON array of objects with 'content' and 'hashtags' fields.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: "Create the posts now.",
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            content: { type: Type.STRING },
            hashtags: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            }
          },
          required: ["content", "hashtags"]
        }
      }
    }
  });

  return JSON.parse(response.text);
};

export const generateImageCaptions = async (imageData: string, platform: SocialPlatform) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const imagePart = {
    inlineData: {
      mimeType: 'image/jpeg',
      data: imageData.split(',')[1],
    },
  };

  const prompt = `Analyze this image and write 3 engaging social media captions for ${platform}. 
  Each caption should have a different vibe (one storytelling, one punchy, one promotional).
  Include relevant hashtags for each.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: { parts: [imagePart, { text: prompt }] },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            caption: { type: Type.STRING },
            hashtags: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["caption", "hashtags"]
        }
      }
    }
  });

  return JSON.parse(response.text);
};
