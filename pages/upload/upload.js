// pages/upload/upload.js
Page({
  data: {
    tempFilePath: ''
  },

  /**
   * 1. 模拟足部检测逻辑 (70% 成功率)
   */
  checkIsFoot(imagePath) {
    const funnyMessages = [
      "我看了半天，还是没找到脚趾 😭",
      "这可能是艺术照，但脚还没入镜",
      "AI 承认失败了，再给我看看真脚吧 😂",
      "识别结果：疑似外星生物，请拍地球人的脚",
      "采样失败：您这拍的是脚吗？还是某种未被发现的矿石？",
      "警告：检测到非人类足迹，本实验室暂不支持奇行种识别"
    ];

    const random = Math.random();
    const isFoot = random > 0.3; 
    return {
      isFoot,
      message: isFoot ? "" : funnyMessages[Math.floor(Math.random() * funnyMessages.length)]
    };
  },

  /**
   * 2. 模拟足部特征提取
   */
  mockFootAnalysis() {
    const footTypes = ["埃及脚 (大趾最长)", "希腊脚 (二趾最长)", "罗马脚 (前三趾持平)"];
    const secondToes = ["领先于第一准线", "深藏不露型", "绝对持平型"];
    const palms = ["富贵厚实型", "轻盈偏薄型"];
    const spacings = ["社交距离紧密型", "自由奔放分散型"];

    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    return {
      footType: pick(footTypes),
      secondToe: pick(secondToes),
      palm: pick(palms),
      spacing: pick(spacings)
    };
  },

  /**
   * 3. 生成娱乐报告
   */
  generateFootReport(features) {
    const { footType, secondToe, palm, spacing } = features;
    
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

    const typeInfo = typeMapping[footType] || typeMapping["埃及脚 (大趾最长)"];
    const traits = [];
    
    if (palm === "富贵厚实型") traits.push("【情绪缓冲大师】：生活波折对你来说都是减震路段。");
    else traits.push("【轻盈执行者】：行动敏捷，是个效率极高的隐形超人。");

    if (spacing === "社交距离紧密型") traits.push("【团队凝聚力】：性格温润，是朋友圈里的定海神针。");
    else traits.push("【灵魂自由人】：边界感极强，讨厌被过度干涉。");

    const goldenQuotes = ["路再远，脚最清楚；生活再累，鞋要合脚。", "灵魂的高度取决于你脚丫的舒适度。"];

    return {
      title: typeInfo.name,
      memeDebunk: typeInfo.meme,
      personalityTraits: traits,
      goldenQuote: goldenQuotes[Math.floor(Math.random() * goldenQuotes.length)],
      disclaimer: "本报告纯属虚构，不代表任何医学或科学依据。如有巧合，纯属脚型相似！"
    };
  },

  handleChooseImage() {
    wx.vibrateShort({ type: 'light' });
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        this.setData({ tempFilePath: res.tempFiles[0].tempFilePath });
      }
    });
  },

  goToAnalysis() {
    if (!this.data.tempFilePath) {
      wx.showToast({ title: '请先进行采样', icon: 'none' });
      return;
    }

    wx.vibrateMedium();
    const checkResult = this.checkIsFoot(this.data.tempFilePath);

    if (!checkResult.isFoot) {
      wx.showModal({
        title: '实验室会诊失败',
        content: checkResult.message,
        showCancel: false,
        confirmText: '重新拍摄',
        success: () => this.setData({ tempFilePath: '' })
      });
      return;
    }

    const mockFeatures = this.mockFootAnalysis();
    const fullReport = this.generateFootReport(mockFeatures);

    wx.showLoading({ title: 'AI 深度解析中...' });
    
    setTimeout(() => {
      wx.hideLoading();
      const query = `imagePath=${encodeURIComponent(this.data.tempFilePath)}&report=${encodeURIComponent(JSON.stringify(fullReport))}`;
      wx.navigateTo({ url: `/pages/result/result?${query}` });
    }, 1500);
  }
});