import { GoogleGenAI, Type } from "@google/genai";
import { FOOT_PROMPTS } from '../prompts/footReportPrompt.js';

/**
 * 真实 AI Provider
 * 对接 Google Gemini API
 */
export async function analyze(imagePath) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    // 兼容处理：Base64 格式
    const base64Data = imagePath.includes(',') ? imagePath.split(',')[1] : imagePath;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Data,
            },
          },
          {
            text: `${FOOT_PROMPTS.SYSTEM_INSTRUCTION}\n\n约束：\n${FOOT_PROMPTS.CONSTRAINTS.join('\n')}`,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            memeDebunk: { type: Type.STRING },
            personalityTraits: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            goldenQuote: { type: Type.STRING },
            compatibilityScore: { type: Type.NUMBER },
          },
          required: ["title", "memeDebunk", "personalityTraits", "goldenQuote", "compatibilityScore"],
        },
      },
    });

    const result = JSON.parse(response.text || '{}');
    return {
      ...result,
      status: 'success'
    };
  } catch (error) {
    console.error("Real AI Provider Error:", error);
    // 如果是 API Key 或网络问题，抛出特定的幽默提示
    if (error.message?.includes('API_KEY')) {
      throw new Error("实验室的电费没交（API Key 缺失），专家们正摸黑分析，请切换到 Mock 模式。");
    }
    throw new Error("AI 刚才盯着这张脚丫看太久，系统过热罢工了，请稍后再试！");
  }
}

export default { analyze };