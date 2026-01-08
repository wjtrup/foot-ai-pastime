/**
 * 本地模拟 Provider
 * 逻辑完全复用自原有的娱乐逻辑
 */
const footData = {
  types: ["埃及脚 (大趾最长)", "希腊脚 (二趾最长)", "罗马脚 (前三趾持平)"],
  traits: {
    palm: {
      "富贵厚实型": "【情绪缓冲大师】：生活波折对你来说都是减震路段。",
      "轻盈偏薄型": "【轻盈执行者】：行动敏捷，是个效率极高的隐形超人。"
    },
    spacing: {
      "社交距离紧密型": "【团队凝聚力】：性格温润，是朋友圈里的定海神针。",
      "自由奔放分散型": "【灵魂自由人】：边界感极强，讨厌被过度干涉。"
    }
  },
  quotes: ["路再远，脚最清楚；生活再累，鞋要合脚。", "灵魂的高度取决于你脚丫的舒适度。"]
};

const typeMapping = {
  "埃及脚 (大趾最长)": {
    name: "大地领航员",
    meme: "网络老梗：传说埃及脚是天生皇族。真相：这只是代表你买圆头鞋时比别人更省心。"
  },
  "希腊脚 (二趾最长)": {
    name: "灵感漫步者",
    meme: "网络老梗：二趾长过大趾会‘克’家人。真相：这叫莫顿趾，除了买尖头鞋有点顶脚，没啥副作用。"
  },
  "罗马脚 (前三趾持平)": {
    name: "秩序平衡官",
    meme: "网络老梗：罗马脚注定劳碌。真相：这种脚型其实最适合跳芭蕾，你的劳碌通常是去吃火锅的路上。"
  }
};

export async function analyze(imagePath) {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 1500));

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  
  const footType = pick(footData.types);
  const typeInfo = typeMapping[footType];
  
  const traits = [
    pick(Object.values(footData.traits.palm)),
    pick(Object.values(footData.traits.spacing))
  ];

  return {
    title: typeInfo.name,
    memeDebunk: typeInfo.meme,
    personalityTraits: traits,
    goldenQuote: pick(footData.quotes),
    compatibilityScore: Math.floor(Math.random() * 20) + 80,
    disclaimer: "本报告纯属虚构，不代表任何医学或科学依据。",
    status: 'success'
  };
}

export default { analyze };