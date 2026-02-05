
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIAssistance = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: `You are a helpful expert on South Korean public transport cards (K-Pass and Climate Card). 
        Rules:
        1. K-Pass: 20% refund for general, 30% for youth (19-34), 53% for low income. Minimum 15 trips/month. Works nationwide.
        2. Climate Card (기후동행카드): 62k KRW (basic) / 65k KRW (incl. bikes). Youth 55k/58k. Seoul only. No GTX/Shinbundang.
        3. Provide concise, friendly advice in Korean.
        4. Focus on cost-effectiveness.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "죄송합니다. AI 조언을 가져오는 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.";
  }
};
