
import { GoogleGenAI, Type } from "@google/genai";
import { FootAnalysis } from "./types";

/**
 * AI 实验室服务中心
 * 预留接口设计：未来可轻松替换为独立的后端微服务
 */
export async function analyzeFootImage(base64Image: string): Promise<FootAnalysis> {
  
  // ==========================================================
  // [预留位置 1]：后端图像预识别接口 (如：检测是否为脚、脚部关键点提取)
  // const visionResult = await fetch('/api/v1/vision/detect-foot', { ... });
  // ==========================================================
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    // ==========================================================
    // [预留位置 2]：未来可替换为自研大模型文案生成接口
    // ==========================================================
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image.split(',')[1] || base64Image,
            },
          },
          {
            text: `你现在是“足相研究所”的首席专家 AI。请根据这张脚的照片生成一份幽默的“足部性格研究报告”。
            
            严格约束：
            1. 身份：足部社会学与拖鞋工程学专家。
            2. 风格：假装正经的胡说八道。
            3. 禁止：严禁提及迷信、算命、医疗、财富。
            4. 输出格式：JSON。`,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: '幽默的实验室头衔' },
            memeDebunk: { type: Type.STRING, description: '针对该脚型的网络老梗辟谣' },
            personalityTraits: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: '3-4条基于足部特征的趣味性格分析'
            },
            goldenQuote: { type: Type.STRING, description: '一句富有哲理的脚丫金句' },
            compatibilityScore: { type: Type.NUMBER, description: '与地球表面的契合指数' },
          },
          required: ["title", "memeDebunk", "personalityTraits", "goldenQuote", "compatibilityScore"],
        },
      },
    });

    const result = JSON.parse(response.text || '{}');
    return { 
      ...result, 
      disclaimer: "本报告纯属虚构，仅供娱乐，不代表任何科学或医学建议。",
      status: 'success' 
    };
  } catch (error) {
    console.error("AI Analysis Error:", error);
    // 幽默兜底逻辑：即使 API 失败也让用户开心
    return getMockReport();
  }
}

function getMockReport(): FootAnalysis {
  const mocks: FootAnalysis[] = [
    {
      title: "大地领航员",
      memeDebunk: "网络老梗：大脚趾长是皇族命。真相：这只是说明你更适合穿圆头鞋，买尖头鞋会很痛苦。",
      personalityTraits: [
        "【情绪缓冲大师】：宽厚的脚掌是你生活的减震器。",
        "【地表沟通专家】：你对路况的感知力超过 99% 的导航仪。",
        "【隐形执行者】：走起路来带风，虽然经常不知道风往哪吹。"
      ],
      goldenQuote: "路再远，脚最清楚；生活再累，鞋要合脚。",
      compatibilityScore: 98,
      disclaimer: "AI 刚才打了个盹，这是我们的备用实验室报告。",
      status: 'funny_error'
    }
  ];
  return mocks[0];
}
