import { getProvider } from '../ai/providers/index.js';

/**
 * 统一足部报告服务
 * 页面层调用此方法获取分析结果
 */
export async function generateFootReport(imagePath) {
  const provider = getProvider();
  
  try {
    // 调用选定的 Provider 进行分析
    const result = await provider.analyze(imagePath);
    
    // 确保返回的数据结构完整，进行必要的兜底处理
    return {
      title: result.title || "神秘足迹行者",
      memeDebunk: result.memeDebunk || "暂无相关辟谣信息。",
      personalityTraits: result.personalityTraits || ["性格难以捉摸", "脚踏实地"],
      goldenQuote: result.goldenQuote || "走自己的路，让 AI 说去吧。",
      compatibilityScore: result.compatibilityScore || 99,
      disclaimer: result.disclaimer || "本报告纯属娱乐。",
      status: result.status || 'success'
    };
  } catch (error) {
    console.error('[FootReportService] Error:', error);
    // 统一处理并重新抛出幽默错误
    throw error;
  }
}

export default { generateFootReport };