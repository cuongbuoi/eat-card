import { GoogleGenAI, Type } from "@google/genai";
import { GeminiFoodInfo } from '../types';

export const getDishInsights = async (dishName: string): Promise<GeminiFoodInfo> => {
  if (!process.env.API_KEY) {
    console.error("API Key is missing");
    return {
      description: "Thưởng thức món ăn tuyệt vời này nhé!",
      suggestion: "Chúc bạn ngon miệng."
    };
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `Bạn là một chuyên gia ẩm thực Việt Nam vui tính. Người dùng vừa bốc thăm trúng món: "${dishName}".
    Hãy viết một mô tả ngắn hấp dẫn về món này (dưới 30 từ) và một câu gợi ý vui vẻ hoặc 'fun fact' về cách ăn món này.
    Trả về định dạng JSON.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            description: { type: Type.STRING },
            suggestion: { type: Type.STRING }
          },
          required: ["description", "suggestion"]
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No response text");

    return JSON.parse(jsonText) as GeminiFoodInfo;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      description: `Một lựa chọn tuyệt vời! ${dishName} luôn là món ăn được yêu thích.`,
      suggestion: "Hãy tìm một quán thật ngon để thưởng thức nhé!"
    };
  }
};
