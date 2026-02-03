
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

export class GeminiService {
  private ai: any;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async sendMessageStream(
    message: string, 
    history: { role: string; parts: any[] }[],
    image?: string
  ) {
    const parts: any[] = [{ text: message }];
    
    if (image) {
      // image is expected to be a base64 string with prefix
      const base64Data = image.split(',')[1];
      const mimeType = image.split(';')[0].split(':')[1];
      parts.push({
        inlineData: {
          data: base64Data,
          mimeType: mimeType
        }
      });
    }

    // We don't use chat.sendMessageStream here to allow mixed media and system instructions easily
    const response = await this.ai.models.generateContentStream({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history,
        { role: 'user', parts: parts }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return response;
  }
}

export const geminiService = new GeminiService();
